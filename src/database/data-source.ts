import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env['DATABASE_HOST'],
  database: process.env['DATABASE_DB'],
  username: process.env['DATABASE_USER'],
  password: process.env['DATABASE_PASSWORD'],
  port: parseInt(process.env['DATABASE_PORT'] as string),
  migrations: ['dist/database/migrations/*{js,ts}'],
});

export default AppDataSource;
