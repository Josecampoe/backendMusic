import { Request, Response, NextFunction } from 'express';

/** Global error handler — catches any error passed via next(err). */
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isDev = process.env.NODE_ENV !== 'production';
  console.error(`[ERROR] ${err.message}`);
  res.status(500).json({
    success: false,
    message: err.message ?? 'Internal server error',
    ...(isDev && { error: err.stack }),
  });
}
