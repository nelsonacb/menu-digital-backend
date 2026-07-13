import dotenv from 'dotenv';
dotenv.config();

export const env = {
  PORT: process.env.PORT || 5000,
  DB_PATH: process.env.DB_PATH || './menu.db',
};
