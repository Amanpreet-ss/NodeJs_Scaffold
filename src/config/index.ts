import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

export const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  dbUri: process.env.MONGO_URI || '',
};

export const {
  NODE_ENV,
  PORT,
} = config;

export default config;
