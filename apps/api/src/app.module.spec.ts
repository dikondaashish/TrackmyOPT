import {
  appConfigValidationSchema,
  bullRedisOptions,
  REDIS_MAX_RECONNECT_DELAY_MS,
} from './app.module';

const completeConfig = {
  NODE_ENV: 'production',
  API_SECRET_KEY: 'production-api-secret',
  NEXT_PUBLIC_SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_SERVICE_ROLE_KEY: 'service-role-key',
  AWS_REGION: 'us-east-1',
  AWS_ACCESS_KEY_ID: 'access-key',
  AWS_SECRET_ACCESS_KEY: 'secret-key',
  AWS_S3_BUCKET: 'bucket',
  USCIS_CLIENT_ID: 'client-id',
  USCIS_CLIENT_SECRET: 'client-secret',
  USCIS_API_BASE_URL: 'https://example.com/case-status',
  USCIS_TOKEN_URL: 'https://example.com/oauth/token',
  NEXT_PUBLIC_SITE_URL: 'https://example.com',
  CRON_SECRET: 'cron-secret',
};

describe('AppModule environment validation', () => {
  it('accepts the complete production service configuration', () => {
    expect(
      appConfigValidationSchema.validate(completeConfig).error,
    ).toBeUndefined();
  });

  it('fills official USCIS URL defaults when omitted', () => {
    const config: Partial<typeof completeConfig> = { ...completeConfig };
    delete config.USCIS_API_BASE_URL;
    delete config.USCIS_TOKEN_URL;

    const result = appConfigValidationSchema.validate(config);
    expect(result.error).toBeUndefined();
    const value = result.value as typeof completeConfig;
    expect(value.USCIS_API_BASE_URL).toBe('https://api.uscis.gov/case-status');
    expect(value.USCIS_TOKEN_URL).toBe(
      'https://api.uscis.gov/oauth/accesstoken',
    );
  });

  it('starts without notification fan-out env (Render-compatible)', () => {
    const config: Partial<typeof completeConfig> = { ...completeConfig };
    delete config.NEXT_PUBLIC_SITE_URL;
    delete config.CRON_SECRET;

    expect(appConfigValidationSchema.validate(config).error).toBeUndefined();
  });

  it.each([undefined, '', 'oracle'])(
    'resolves JOB_DATA_STORE=%p to the Oracle job store',
    (value) => {
      const result = appConfigValidationSchema.validate({
        ...completeConfig,
        JOB_DATA_STORE: value,
      });
      expect(result.error).toBeUndefined();
      expect((result.value as { JOB_DATA_STORE?: string }).JOB_DATA_STORE).toBe(
        'oracle',
      );
    },
  );

  it.each(['supabase', 'postgres'])(
    'fails startup for JOB_DATA_STORE=%s with a clear message',
    (value) => {
      const result = appConfigValidationSchema.validate({
        ...completeConfig,
        JOB_DATA_STORE: value,
      });
      expect(result.error?.message).toContain(
        'JOB_DATA_STORE must be "oracle" or unset; the Supabase job store has been removed',
      );
    },
  );

  it.each([
    'NEXT_PUBLIC_SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'AWS_S3_BUCKET',
  ])('fails startup when %s is missing', (key) => {
    const config: Partial<typeof completeConfig> = { ...completeConfig };
    delete config[key as keyof typeof config];

    expect(appConfigValidationSchema.validate(config).error).toBeDefined();
  });
});

describe('bullRedisOptions', () => {
  it('parses REDIS_URL into host/port and always reconnects', () => {
    const options = bullRedisOptions({
      url: 'redis://:secret%40pw@red-abc:6379',
    });
    const redis = options.redis as {
      host: string;
      port: number;
      password?: string;
      connectTimeout: number;
      retryStrategy: (times: number) => number | null;
    };

    expect(redis.host).toBe('red-abc');
    expect(redis.port).toBe(6379);
    expect(redis.password).toBe('secret@pw');
    expect(redis.connectTimeout).toBe(10_000);
    // Never give up: a Key Value restart must not close the connection for good.
    expect(redis.retryStrategy(1)).toBe(200);
    expect(redis.retryStrategy(6)).toBe(1200);
    expect(redis.retryStrategy(10_000)).toBe(REDIS_MAX_RECONNECT_DELAY_MS);
  });

  it('enables TLS for rediss:// URLs', () => {
    const options = bullRedisOptions({
      url: 'rediss://default:token@upstash.example:6379',
    });
    const redis = options.redis as { tls?: object };

    expect(redis.tls).toEqual({});
  });
});
