import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BullModule } from '@nestjs/bull';
import * as Bull from 'bull';
import { APP_GUARD } from '@nestjs/core';
import { OcrModule } from './ocr/ocr.module';
import { UscisModule } from './uscis/uscis.module';
import { ResumeModule } from './resume/resume.module';
import { JobBoardModule } from './job-board/job-board.module';
import { SponsorDataModule } from './sponsor-data/sponsor-data.module';
import { DocumentSecurityModule } from './document-security/document-security.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApiKeyGuard } from './common/guards/api-key.guard';

import * as Joi from 'joi';

export const appConfigValidationSchema = Joi.object({
  PORT: Joi.number().default(3000),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test', 'local')
    .default('development'),
  API_SECRET_KEY: Joi.string().min(8).required(),
  CORS_ORIGINS: Joi.string().optional(),
  REDIS_URL: Joi.string().uri().optional(),
  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
  NEXT_PUBLIC_SUPABASE_URL: Joi.string().uri().required(),
  SUPABASE_SERVICE_ROLE_KEY: Joi.string().min(1).required(),
  AWS_REGION: Joi.string().required(),
  AWS_ACCESS_KEY_ID: Joi.string().required(),
  AWS_SECRET_ACCESS_KEY: Joi.string().required(),
  AWS_S3_BUCKET: Joi.string().required(),
  USCIS_CLIENT_ID: Joi.string().optional(),
  USCIS_CLIENT_SECRET: Joi.string().optional(),
  // Legacy config remains accepted; USCIS HTTP now uses the web client.
  USCIS_API_BASE_URL: Joi.string()
    .uri()
    .default('https://api.uscis.gov/case-status'),
  USCIS_TOKEN_URL: Joi.string()
    .uri()
    .default('https://api.uscis.gov/oauth/accesstoken'),
  // Worker callbacks use API_SECRET_KEY; site defaults to the production web app.
  NEXT_PUBLIC_SITE_URL: Joi.string().uri().optional(),
  CRON_SECRET: Joi.string().min(8).optional(),
  MALWARE_SCAN_TOKEN: Joi.string().min(16).optional(),
  LATEX_COMPILER_TOKEN: Joi.string().min(16).optional(),
  // Oracle is the only job store; unset means Oracle. The legacy "supabase"
  // value is rejected at boot rather than silently selecting another store.
  JOB_DATA_STORE: Joi.string()
    .valid('oracle')
    .empty('')
    .default('oracle')
    .messages({
      'any.only':
        'JOB_DATA_STORE must be "oracle" or unset; the Supabase job store has been removed',
    }),
  ORACLE_JOB_DB_CONNECT_STRING: Joi.string().min(1).optional(),
  ORACLE_JOB_DB_USER: Joi.string().min(1).optional(),
  ORACLE_JOB_DB_PASSWORD: Joi.string().min(1).optional(),
  ORACLE_JOB_DB_POOL_MAX: Joi.number().integer().min(1).max(10).default(4),
  // Emergency-only operational guard for draining Bull safely after a
  // restart. Disabled by default and scoped to the two job-board queues.
  JOB_BOARD_QUEUE_CONTROL_ENABLED: Joi.boolean().default(false),
  JOB_BOARD_QUEUE_PAUSE_ON_BOOT: Joi.boolean().default(false),
  // Unattended ingestion. Defaults keep today's behaviour: every API process
  // consumes Bull jobs, a 40-minute pacing window and no per-provider limit.
  JOB_BOARD_WORKER_ENABLED: Joi.boolean().default(true),
  JOB_BOARD_PACING_WINDOW_MS: Joi.number()
    .integer()
    .min(60_000)
    .max(6 * 60 * 60_000)
    .optional(),
  JOB_BOARD_PROVIDER_MIN_GAP_MS: Joi.string().optional(),
  JOB_BOARD_EXCLUDED_SOURCE_IDS: Joi.string().allow('').optional(),
});

/** Longest wait between Redis reconnect attempts. */
export const REDIS_MAX_RECONNECT_DELAY_MS = 10_000;

/**
 * Commands fail fast on bad Redis (connectTimeout, maxRetriesPerRequest) so
 * Render health checks do not hang, but the connection always reconnects.
 * Giving up after a few attempts left both services on "Connection is closed"
 * until a restart whenever Render restarted the Key Value instance
 * (maintenance on 2026-12-09, Blueprint sync on 2026-12-02): TRACKMYOPT-40.
 */
export function bullRedisOptions(opts: {
  url?: string;
  host?: string;
  port?: number;
}): Bull.QueueOptions {
  const shared = {
    connectTimeout: 10_000,
    maxRetriesPerRequest: 3,
    // Keep offline queue on — Bull issues commands during boot before the
    // socket is writable; enableOfflineQueue:false crashes the process.
    retryStrategy(times: number) {
      return Math.min(times * 200, REDIS_MAX_RECONNECT_DELAY_MS);
    },
  };

  if (opts.url) {
    const parsed = new URL(opts.url);
    return {
      redis: {
        ...shared,
        host: parsed.hostname,
        port: Number(parsed.port || 6379),
        username: parsed.username || undefined,
        password: parsed.password
          ? decodeURIComponent(parsed.password)
          : undefined,
        tls: parsed.protocol === 'rediss:' ? {} : undefined,
      },
    };
  }

  return {
    redis: {
      ...shared,
      host: opts.host || 'localhost',
      port: opts.port || 6379,
    },
  };
}

const runtimeImports =
  process.env.NODE_ENV === 'test'
    ? []
    : [
        BullModule.forRootAsync({
          imports: [ConfigModule],
          useFactory: (configService: ConfigService): Bull.QueueOptions =>
            bullRedisOptions({
              url: configService.get<string>('REDIS_URL'),
              host: configService.get<string>('REDIS_HOST'),
              port: configService.get<number>('REDIS_PORT'),
            }),
          inject: [ConfigService],
        }),
        OcrModule,
        UscisModule,
        ResumeModule,
        JobBoardModule,
        SponsorDataModule,
        DocumentSecurityModule,
      ];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: appConfigValidationSchema,
    }),
    ...runtimeImports,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ApiKeyGuard,
    },
  ],
})
export class AppModule {}
