import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class AddScoreDto {
  @IsNumber()
  score: number;

  @IsString()
  @IsNotEmpty()
  game: string;
}
