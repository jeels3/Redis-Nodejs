import { redisClient } from '../config/redis.js';
import { REDIS_PREFIXES, CACHE_TTLS } from '../utils/constants.js';

/**
 * Generates a random 4-digit OTP.
 */
export const generateOtp = (): string => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

/**
 * Saves the OTP for an email in Redis with a configured expiration.
 */
export const saveOtp = async (email: string, otp: string): Promise<void> => {
  const key = `${REDIS_PREFIXES.OTP}${email}`;
  await redisClient.set(key, otp, {
    EX: CACHE_TTLS.OTP
  });
};

/**
 * Retrieves the stored OTP for an email from Redis.
 */
export const getOtp = async (email: string): Promise<string | null> => {
  const key = `${REDIS_PREFIXES.OTP}${email}`;
  return await redisClient.get(key);
};

/**
 * Deletes the OTP key for an email from Redis.
 */
export const deleteOtp = async (email: string): Promise<void> => {
  const key = `${REDIS_PREFIXES.OTP}${email}`;
  await redisClient.del(key);
};

/**
 * Reads remaining TTL for otp:{email} from Redis.
 */
export const getOtpTtl = async (email: string): Promise<number> => {
  const key = `${REDIS_PREFIXES.OTP}${email}`;
  return await redisClient.ttl(key);
};
