import { Request, Response, NextFunction } from 'express';

function authenticator(req: Request, res: Response, next: NextFunction) {
  next();
}

export default authenticator;
