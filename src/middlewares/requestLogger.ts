import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  // Log request
  logger.info(`${req.method} ${req.originalUrl} - ${req.ip}`);
  
  // Log request body if it exists and method is not GET
  if (req.method !== 'GET' && req.body) {
    logger.debug('Request Body:', JSON.stringify(req.body));
  }
  
  // Log query parameters if they exist
  if (Object.keys(req.query).length > 0) {
    logger.debug('Query Parameters:', JSON.stringify(req.query));
  }
  
  // Log headers if needed (be careful with sensitive data)
  if (req.headers) {
    logger.debug('Headers:', JSON.stringify(req.headers));
  }
  
  next();
};
