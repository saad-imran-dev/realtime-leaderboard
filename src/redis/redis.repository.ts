import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisRepository implements OnModuleDestroy {
  constructor(private readonly _client: Redis) {}

  onModuleDestroy() {
    this._client.disconnect();
  }

  async zScore(key: string, value: string) {
    return this._client.zscore(key, value);
  }

  async zAdd(key: string, score: number, value: string) {
    return this._client.zadd(key, score, value);
  }

  async zRevRank(key: string, value: string) {
    return this._client.zrevrank(key, value);
  }

  async zRevRange(key: string, start: number, stop: number) {
    return this._client.zrevrange(key, start, stop, 'WITHSCORES');
  }
}
