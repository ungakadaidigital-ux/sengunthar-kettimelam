import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import Redis from 'ioredis';

const INCR_WITH_TTL_SCRIPT = `
  local current = redis.call('INCR', KEYS[1])
  if current == 1 then
    redis.call('EXPIRE', KEYS[1], ARGV[1])
  end
  return current
`;

const QUIT_TIMEOUT_MS = 2000;

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client!: Redis;

  onModuleInit(): void {
    const url = process.env.REDIS_URL;

    if (process.env.NODE_ENV === 'production' && !url) {
      throw new Error('REDIS_URL is required in production');
    }

    this.client = new Redis(url ?? 'redis://localhost:6379', {
      lazyConnect: false,
      maxRetriesPerRequest: 3,
    });

    this.client.on('connect', () => this.logger.log('Redis connected'));
    this.client.on('error', (err: Error) =>
      this.logger.error(`Redis error: ${err.message}`),
    );
  }

  async onModuleDestroy(): Promise<void> {
    const client = this.client;
    if (!client) return;
    if (client.status === 'end') return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const quitPromise = client.quit();
    quitPromise.catch(() => {
      /* handled below via Promise.race */
    });

    const timeoutPromise = new Promise((_resolve, reject) => {
      timer = setTimeout(
        () =>
          reject(
            new Error(
              `quit() did not complete within ${QUIT_TIMEOUT_MS}ms`,
            ),
          ),
        QUIT_TIMEOUT_MS,
      );
    });

    try {
      await Promise.race([quitPromise, timeoutPromise]);
      this.logger.log('Redis disconnected gracefully');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(
        `Redis quit() failed or timed out (${message}); forcing disconnect()`,
      );

      try {
        client.disconnect();
        this.logger.log('Redis disconnected (forced)');
      } catch (disconnectErr) {
        const dMsg =
          disconnectErr instanceof Error
            ? disconnectErr.message
            : String(disconnectErr);
        this.logger.error(`Redis disconnect() also failed: ${dMsg}`);
      }
    } finally {
      if (timer) {
        clearTimeout(timer);
        timer = undefined;
      }
    }
  }

  async set(key: string, value: string, ttlSeconds: number): Promise<void> {
    await this.client.set(key, value, 'EX', ttlSeconds);
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  async incr(key: string, ttlSeconds: number): Promise<number> {
    const result = await this.client.eval(
      INCR_WITH_TTL_SCRIPT,
      1,
      key,
      ttlSeconds,
    );
    return Number(result);
  }
}
