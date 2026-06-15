import { generateOtp, saveOtp, getOtp, deleteOtp } from './otp.service.js';
import User from '../models/User.js';
import { isValidEmail } from '../utils/validators.js';
import { AppError } from '../utils/appError.js';
import { logger } from '../utils/logger.js';

/**
 * Core business logic to send OTP to an email.
 */
export const sendOtp = async (email: string): Promise<void> => {
  if (!email || typeof email !== 'string' || !isValidEmail(email)) {
    throw new AppError('Invalid email address', 400);
  }

  const otp = generateOtp();
  await saveOtp(email, otp);
  logger.info(`[TEST] OTP generated for ${email}: ${otp}`);
};

/**
 * Verifies the OTP, registers/verifies the user, and evicts the OTP from cache.
 */
export const verifyOtp = async (email: string, otp: string): Promise<void> => {
  if (!email || !otp) {
    throw new AppError('Email and OTP are required', 400);
  }

  const storedOtp = await getOtp(email);
  if (!storedOtp) {
    throw new AppError('OTP has expired or was not generated', 400);
  }

  if (storedOtp !== otp) {
    throw new AppError('Invalid OTP', 400);
  }

  await User.findOneAndUpdate(
    { email: email.toLowerCase().trim() },
    { isVerified: true },
    { upsert: true, new: true }
  );

  await deleteOtp(email);
};
