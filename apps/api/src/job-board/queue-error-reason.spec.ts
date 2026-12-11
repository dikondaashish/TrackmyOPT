import { queueErrorReason } from './job-board.processor';

describe('queueErrorReason', () => {
  it('names the Redis failure without any data', () => {
    expect(queueErrorReason(new Error('Connection is closed.'))).toBe(
      'Connection is closed.',
    );
    expect(
      queueErrorReason(
        Object.assign(new Error('connect ECONNREFUSED 10.0.0.1:6379'), {
          code: 'ECONNREFUSED',
        }),
      ),
    ).toBe('ECONNREFUSED');
  });

  it('falls back to the error class for messages with data', () => {
    expect(
      queueErrorReason(new Error('Missing key for job 123: user@example.com')),
    ).toBe('Error');
    expect(queueErrorReason(undefined)).toBe('unknown');
  });
});
