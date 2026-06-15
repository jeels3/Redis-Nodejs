import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/appError.js';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

/**
 * Global Express error handling middleware.
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((el: any) => el.message).join(', ');
  }

  // Mongoose Cast Error (e.g. invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid format for field ${err.path}`;
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    statusCode = 400;
    const fieldName = Object.keys(err.keyValue || {})[0];
    message = fieldName ? `The provided ${fieldName} already exists.` : 'Resource already exists.';
  }

  // Log based on error classification
  if (err instanceof AppError) {
    logger.warn(`Operational Error: ${message}`, { url: req.originalUrl, ip: req.ip });
  } else {
    logger.error(`Unhandled Exception: ${message}`, err, { url: req.originalUrl, ip: req.ip });
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(config.NODE_ENV === 'development' && { stack: err.stack })
  });
};
