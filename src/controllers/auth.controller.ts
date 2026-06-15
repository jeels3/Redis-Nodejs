import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/appError.js';

/**
 * Controller to handle OTP generation requests.
 */
export const sendOtp = asyncHandler(async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { email } = req.body;
  if (!email) {
    throw new AppError('Email is required', 400);
  }

  await authService.sendOtp(email);

  res.status(200).json({
    success: true,
    message: 'OTP generated'
  });
});

/**
 * Controller to handle OTP verification requests.
 */
export const verifyOtp = asyncHandler(async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    throw new AppError('Email and OTP are required', 400);
  }

  await authService.verifyOtp(email, otp);

  res.status(200).json({
    success: true,
    message: 'OTP verified successfully'
  });
});
