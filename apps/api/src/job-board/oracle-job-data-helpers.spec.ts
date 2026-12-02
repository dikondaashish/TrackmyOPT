import {
  JOB_TEXT_COLUMN_CHARS,
  ORACLE_TEXT_MAX_TOKEN_LENGTH,
  clampOracleText,
  jobBindDefinitions,
  oracleDescriptionSourceText,
  oracleDescriptionText,
} from './oracle-job-data-helpers';

describe('oracleDescriptionText', () => {
  const blob =
    'kX7DWIkIMMMnhAzeufIZ+DJakTASRk5ziVbKMOhAmTkEcSIOCWZ8I+crkdC3fbFUIiIkQplUg4pgbQIHE';

  it('drops lexer tokens longer than the Oracle Text token limit', () => {
    const text = oracleDescriptionText(
      `<p>Senior Engineer</p><img src="data:image/png;base64,${blob}/${blob}==">`,
    );
    expect(text).not.toContain(blob.toLowerCase().slice(0, 40));
    expect(text).toContain('senior engineer');
    expect(text).toContain('data:image/png;base64,');
  });

  it('treats normalized punctuation as part of the token it joins', () => {
    const joined = `${'a'.repeat(40)}.${'b'.repeat(40)}`;
    expect(oracleDescriptionText(joined).trim()).toBe('');
  });

  it('keeps tokens at the limit and ordinary job text unchanged', () => {
    const atLimit = 'x'.repeat(ORACLE_TEXT_MAX_TOKEN_LENGTH);
    expect(oracleDescriptionText(`${atLimit} c++ m.s. full-time`)).toBe(
      `${atLimit} c++ m+s+ full+time`,
    );
    expect(oracleDescriptionText(null)).toBe('');
  });

  it('leaves the exact-match source text intact', () => {
    expect(oracleDescriptionSourceText(`A ${blob}`)).toBe(
      `a ${blob.toLowerCase()}`,
    );
  });
});

describe('clampOracleText', () => {
  const offices = Array.from(
    { length: 40 },
    (_, i) => `City ${i}, Some State, United States`,
  ).join('; ');

  it('leaves values within the column limit unchanged', () => {
    expect(clampOracleText('Austin, Texas', 1000)).toBe('Austin, Texas');
    expect(clampOracleText(null, 10)).toBeNull();
    expect(clampOracleText(undefined, 10)).toBeUndefined();
  });

  it('cuts a long office list on a separator within the limit', () => {
    expect(offices.length).toBeGreaterThan(1000);
    const clamped = clampOracleText(offices, JOB_TEXT_COLUMN_CHARS.location);
    expect(clamped.length).toBeLessThanOrEqual(1000);
    expect(offices.startsWith(clamped)).toBe(true);
    expect(clamped.endsWith('United States')).toBe(true);
  });

  it('counts characters, not UTF-16 units, and never splits a pair', () => {
    const clamped = clampOracleText('😀'.repeat(12), 10);
    expect(Array.from(clamped)).toHaveLength(10);
    expect(clamped).toBe('😀'.repeat(10));
  });
});

describe('jobBindDefinitions', () => {
  it('sizes character columns in UTF-8 bytes', () => {
    const defs = jobBindDefinitions({ STRING: 2001, NUMBER: 2010 } as never);
    expect(defs?.location).toEqual({ type: 2001, maxSize: 4000 });
    expect(defs?.title).toEqual({ type: 2001, maxSize: 2000 });
    expect(defs?.external_job_id).toEqual({ type: 2001, maxSize: 255 });
  });
});
