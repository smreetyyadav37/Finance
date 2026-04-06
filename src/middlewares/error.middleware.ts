import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
  console.error(`[Error] ${err.message}`);

  // Handle Prisma Database Errors (e.g., Unique constraint failed)
  if (err.code === 'P2002') {
    sendError(res, 400, 'A record with this value already exists.');
    return;
  }

  // Handle standard errors
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  sendError(res, statusCode, message);
};