import { Module } from '@nestjs/common';
import { LeaderboardsService } from './leaderboards.service';
import { RedisModule } from 'src/redis/redis.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Score } from 'src/database/models/score.entity';
import { LeaderboardsController } from './leaderboards.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Score]), RedisModule],
  providers: [LeaderboardsService],
  controllers: [LeaderboardsController],
})
export class LeaderboardsModule {}
