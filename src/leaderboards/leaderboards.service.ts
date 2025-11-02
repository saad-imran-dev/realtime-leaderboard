import { BadRequestException, Injectable } from '@nestjs/common';
import { AddScoreDto } from './dtos/leaderboard.dto';
import { RedisRepository } from 'src/redis/redis.repository';
import { Between, Repository } from 'typeorm';
import { Score } from 'src/database/models/score.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class LeaderboardsService {
  private readonly LEADERBOARD_KEY = 'leaderboard';

  constructor(
    private readonly redisRepository: RedisRepository,
    @InjectRepository(Score)
    private readonly scoreRepository: Repository<Score>,
  ) {}

  getKey(game: string) {
    return `${this.LEADERBOARD_KEY}:${game}`;
  }

  async addScore(input: AddScoreDto, userId: string, userName: string) {
    const { score, game } = input;
    const key = this.getKey(game);
    const prevScore = await this.redisRepository.zScore(key, userName);

    if (!prevScore || parseInt(prevScore) < score) {
      await this.redisRepository.zAdd(key, score, userName);
    }
    const newScore = await this.scoreRepository.create({ score, game, userId });
    return this.scoreRepository.save(newScore);
  }

  async findRank(game: string, user: string) {
    const key = this.getKey(game);
    const rank = await this.redisRepository.zRevRank(key, user);
    if (rank === null) {
      throw new BadRequestException('Player not in leaderboards');
    }
    return rank + 1;
  }

  async findTopRanked(game: string, limit: number = 3) {
    const key = this.getKey(game);
    const users = await this.redisRepository.zRevRange(key, -limit, -1);
    return users;
  }

  async getReport(dateFrom: Date, dateTo: Date) {
    const scores = await this.scoreRepository.find({
      where: { createdAt: Between(dateFrom, dateTo) },
    });
    return scores;
  }
}
