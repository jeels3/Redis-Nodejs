import { Request, Response, NextFunction } from 'express';
import * as urlService from '../services/url.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

/**
 * Controller to handle URL shortening requests.
 */
export const shortenUrl = asyncHandler(async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { url, userId } = req.body;
  if (!url) {
    throw new AppError('URL is required', 400);
  }

  const result = await urlService.shortenUrl(url, userId);
  res.status(201).json(result);
});
