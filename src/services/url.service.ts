import { nanoid } from 'nanoid';
import Url from '../models/Url.js';
import { isValidUrl } from '../utils/validators.js';
import { AppError } from '../utils/appError.js';
import { config } from '../config/env.js';

/**
 * Core business logic to shorten a URL.
 */
export const shortenUrl = async (
  url: string,
  userId?: string
): Promise<{ shortCode: string; shortUrl: string }> => {
  if (!url || typeof url !== 'string' || !isValidUrl(url)) {
    throw new AppError('Invalid URL', 400);
  }

  const shortCode = nanoid(6);

  const urlDoc = new Url({
    originalUrl: url,
    shortCode,
    userId: userId || undefined
  });
  await urlDoc.save();

  const shortUrl = `${config.BASE_URL}/${shortCode}`;

  return { shortCode, shortUrl };
};
