import { clearHash } from '@/utils/cache';
import { Request, Response, NextFunction } from 'express';

async function cleanCache(req: Request, res: Response, next: NextFunction) {
  await next();
  console.log('Clearing Cache');

  await clearHash(req.user.id);
  console.log('Cache Cleared');
}

export default cleanCache;
