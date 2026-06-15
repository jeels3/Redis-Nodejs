import Url from '../models/Url.js';
import { getCachedUrl, cacheUrl } from './cache.service.js';
import { logger } from '../utils/logger.js';

/**
 * Retrieves original URL for redirect using the cache-aside pattern.
 */
export const getOriginalUrl = async (
  shortCode: string
): Promise<string | null> => {
  // Check Redis cache first
  const cachedUrl = await getCachedUrl(shortCode);
  if (cachedUrl) {
    logger.debug(`CACHE HIT: shortCode=${shortCode}`);
    return cachedUrl;
  }

  logger.debug(`CACHE MISS: shortCode=${shortCode}`);

  // Query MongoDB with lean() for read-only performance optimization
  const urlDoc = await Url.findOne({ shortCode }).lean();
  if (!urlDoc) {
    return null;
  }

  // Store result in Redis
  await cacheUrl(shortCode, urlDoc.originalUrl);

  return urlDoc.originalUrl;
};
