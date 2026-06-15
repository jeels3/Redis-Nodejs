import { redisClient } from '../config/redis.js';
import { REDIS_PREFIXES, CACHE_TTLS } from '../utils/constants.js';
/**
 * Retrieves the cached original URL for a given short code.
 */
export const getCachedUrl = async (shortCode) => {
    const key = `${REDIS_PREFIXES.URL}${shortCode}`;
    return await redisClient.get(key);
};
/**
 * Caches the original URL mapping for a short code.
 */
export const cacheUrl = async (shortCode, originalUrl) => {
    const key = `${REDIS_PREFIXES.URL}${shortCode}`;
    await redisClient.set(key, originalUrl, {
        EX: CACHE_TTLS.URL_CACHE
    });
};
/**
 * Deletes the cached URL mapping for a short code.
 */
export const deleteCachedUrl = async (shortCode) => {
    const key = `${REDIS_PREFIXES.URL}${shortCode}`;
    await redisClient.del(key);
};
