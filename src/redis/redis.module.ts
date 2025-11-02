import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { RedisRepository } from './redis.repository';

@Module({
  providers: [
    {
      provide: Redis,
      inject: [ConfigService],
      useFactory(configService: ConfigService) {
        const redisInstance = new Redis({
          host: configService.get('REDIS_HOST'),
          port: configService.get('REDIS_PORT'),
        });

        redisInstance.on('error', (e) => {
          throw new Error(`Redis connection failed: ${e}`);
        });

        // Log all Redis commands sent from this client
        redisInstance.monitor((err, monitor) => {
          if (err || !monitor) throw err;
          console.log('📡 Redis monitor started. Logging all commands...');
          monitor.on('monitor', (time, args, source, database) => {
            console.log(`[${new Date(time * 1000).toISOString()}]`, args);
          });
        });

        return redisInstance;
      },
    },
    RedisRepository,
  ],
  exports: [Redis, RedisRepository],
})
export class RedisModule {}
