import { createClient } from 'redis';
import { config } from './env.js';
import { logger } from '../utils/logger.js';

const redisClient = createClient({
  url: config.REDIS_URL
});

redisClient.on('connect', () => {
  logger.info('Redis client connecting...');
});

redisClient.on('ready', () => {
  logger.info('Redis Client Connected');
});

redisClient.on('reconnecting', () => {
  logger.warn('Redis Client Reconnecting...');
});

redisClient.on('error', (err: Error) => {
  logger.error('Redis Client Error', err);
});

/**
 * Connects to Redis cache server.
 */
const connectRedis = async (): Promise<void> => {
  try {
    await redisClient.connect();
  } catch (error: any) {
    logger.error('Redis Connection Failure', error);
  }
};

export { redisClient, connectRedis };
