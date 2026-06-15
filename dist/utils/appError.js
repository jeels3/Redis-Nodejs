/**
 * Custom operational error class to represent client/server validation and runtime errors.
 */
export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true; // Mark as operational error (expected error)
        Error.captureStackTrace(this, this.constructor);
    }
}
