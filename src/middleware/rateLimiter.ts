import { Request, Response, NextFunction } from 'express';
import { redisClient } from '../config/redis.js';
import { REDIS_PREFIXES, RATE_LIMIT } from '../utils/constants.js';
import { logger } from '../utils/logger.js';
import { AppError } from '../utils/appError.js';

/**
 * Redis-based rate limiting middleware.
 */
export const rateLimiter = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const key = `${REDIS_PREFIXES.RATE_LIMIT}${ip}`;

  try {
    const current = await redisClient.incr(key);

    if (current === 1) {
      await redisClient.expire(key, RATE_LIMIT.WINDOW_SECONDS);
    }

    if (current > RATE_LIMIT.MAX_REQUESTS) {
      throw new AppError('Too Many Requests', 429);
    }

    next();
  } catch (error: any) {
    if (error instanceof AppError) {
      next(error);
    } else {
      // Fail-open strategy if Redis fails, but log the issue
      logger.error(`Rate Limiter internal error: ${error.message}`, error);
      next();
    }
  }
};
