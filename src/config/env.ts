import dotenv from 'dotenv';
dotenv.config();

interface Config {
  PORT: number;
  MONGODB_URI: string;
  REDIS_URL: string;
  NODE_ENV: string;
  BASE_URL: string;
}

const getEnvOrThrow = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment validation failed: Missing required variable "${key}"`);
  }
  return value;
};

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
if (isNaN(port)) {
  throw new Error('Environment validation failed: PORT must be a valid number');
}

export const config: Readonly<Config> = Object.freeze({
  PORT: port,
  MONGODB_URI: getEnvOrThrow('MONGODB_URI'),
  REDIS_URL: getEnvOrThrow('REDIS_URL'),
  NODE_ENV: process.env.NODE_ENV || 'development',
  BASE_URL: process.env.BASE_URL || `http://localhost:${port}`
});
