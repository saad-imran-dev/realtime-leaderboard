import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory(configService: ConfigService) {
        return {
          type: 'postgres',
          host: configService.get('DATABASE_HOST'),
          database: configService.get('DATABASE_DB'),
          username: configService.get('DATABASE_USER'),
          password: configService.get('DATABASE_PASSWORD'),
          port: configService.get('DATABASE_PORT'),
          entities: ['dist/database/models/*entity.{js,ts}'],
          synchronize: false,
          migrationsRun: true,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
