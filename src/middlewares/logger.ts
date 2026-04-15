import { Request, Response, NextFunction } from 'express';

/** Request logger middleware — logs method, path, and timestamp. */
export function logger(req: Request, _res: Response, next: NextFunction): void {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
}
