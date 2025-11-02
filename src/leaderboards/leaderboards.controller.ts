import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AddScoreDto } from './dtos/leaderboard.dto';
import { LeaderboardsService } from './leaderboards.service';
import { UserByRequest } from 'src/auth/decorators/auth.decorator';
import { JwtGuard } from 'src/auth/jwt.guard';

@Controller('leaderboards')
export class LeaderboardsController {
  constructor(private readonly leaderboardsService: LeaderboardsService) {}

  @UseGuards(JwtGuard)
  @Post('score')
  async submitScore(@Body() req: AddScoreDto, @UserByRequest() user: any) {
    const score = await this.leaderboardsService.addScore(
      req,
      user.id,
      user.userName,
    );
    return score;
  }

  @Get('/:game/top-ranked')
  async getTopRanked(@Param('game') game: string) {
    const topRanked = await this.leaderboardsService.findTopRanked(game);
    return topRanked;
  }

  @Get('/:game/rank')
  async getRank(
    @Query('username') username: string,
    @UserByRequest() user: any,
    @Param('game') game: string,
  ) {
    const rank = await this.leaderboardsService.findRank(
      game,
      username ?? user.userName,
    );
    return { username, game, rank };
  }

  async getReport() {}
}
