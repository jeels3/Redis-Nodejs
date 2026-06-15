import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps Express controller handlers to catch async errors and pass them to the next error middleware.
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
