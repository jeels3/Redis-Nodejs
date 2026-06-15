import { getOtpTtl } from '../services/otp.service.js';
import { redisClient } from '../config/redis.js';
import { asyncHandler } from '../utils/asyncHandler.js';
/**
 * Controller to handle OTP TTL debugging requests.
 */
export const getTtl = asyncHandler(async (req, res, next) => {
    const { email } = req.params;
    const ttl = await getOtpTtl(email);
    res.status(200).json({ ttl });
});
/**
 * WARNING: DEVELOPMENT ONLY. DO NOT USE IN PRODUCTION.
 * Handler to list all Redis keys using KEYS * command (blocking, unsafe for production).
 */
export const getRedisKeys = asyncHandler(async (req, res, next) => {
    const keys = await redisClient.keys('*');
    res.status(200).json({ keys });
});
/**
 * WARNING: DEVELOPMENT ONLY. DO NOT USE IN PRODUCTION.
 * Handler to get a Redis value for a specific key.
 */
export const getRedisValue = asyncHandler(async (req, res, next) => {
    const { key } = req.params;
    const value = await redisClient.get(key);
    res.status(200).json({ key, value });
});
/**
 * WARNING: DEVELOPMENT ONLY. DO NOT USE IN PRODUCTION.
 * Handler to delete a specific Redis key.
 */
export const deleteRedisKey = asyncHandler(async (req, res, next) => {
    const { key } = req.params;
    const deletedCount = await redisClient.del(key);
    res.status(200).json({
        success: true,
        message: `Deleted key: ${key}`,
        deletedCount
    });
});
