import { Request, Response, NextFunction } from 'express';
import * as redirectService from '../services/redirect.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

/**
 * Controller to handle URL redirection requests.
 */
export const redirectUrl = asyncHandler(async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { shortCode } = req.params;
  const originalUrl = await redirectService.getOriginalUrl(shortCode);

  if (!originalUrl) {
    throw new AppError('Short URL not found', 404);
  }

  res.redirect(originalUrl);
});
