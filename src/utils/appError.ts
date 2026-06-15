/**
 * Custom operational error class to represent client/server validation and runtime errors.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Mark as operational error (expected error)

    Error.captureStackTrace(this, this.constructor);
  }
}
