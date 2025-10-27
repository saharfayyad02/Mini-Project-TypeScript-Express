// auth.middleWare.ts - IMPROVED VERSION
import { NextFunction, Request, Response } from 'express';
import { userService } from '../module/user/user.service';
import { CustomError } from '../utils/exception';
import { HttpErrorStatus } from '../utils/utils.type';
import { verJWT } from '../module/auth/util/jwt.utils';
export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log('isAuthenticated middleware is hit');
  console.log('Session:', req.session);
  console.log('Auth header:', req.headers.authorization);

  try {
    // 1. Check session auth first
    if (req.session?.userId) {
      console.log('Checking session userId:', req.session.userId);
      const isUserStillExist = await userService.isUserIdExist(req.session.userId);
      if (isUserStillExist) {
        const user = await userService.getUser(req.session.userId);
        console.log('User found via session:', user?.email);
        (req as any).user = user;
        return next();
      } else {
        console.log('Session user no longer exists');
      }
    }

    // 2. Check JWT auth
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.replace('Bearer ', '');
      console.log('Token found, verifying...');
      
      try {
        const payload = verJWT(token) as { sub: string; name: string };
        console.log('JWT payload:', payload);
        
        const user = await userService.getUser(payload.sub);
        if (!user) {
          console.log('User not found for JWT payload sub:', payload.sub);
          throw new CustomError(
            'User not found', 
            'AUTH', 
            HttpErrorStatus.Unauthorized
          );
        }
        
        console.log('User found via JWT:', user.email);
        (req as any).user = user; // attach user object
        return next();
      } catch (jwtError) {
        console.log('JWT verification failed:', jwtError);
        return next(
          new CustomError(
            'Invalid token', 
            'AUTH', 
            HttpErrorStatus.Unauthorized
          )
        );
      }
    }

    // 3. No valid session or JWT
    console.log('No valid authentication found');
    next(
      new CustomError(
        'User is not authenticated',
        'AUTH',
        HttpErrorStatus.Unauthorized
      )
    );
  } catch (error) {
    console.error('Error in isAuthenticated middleware:', error);
    next(
      new CustomError(
        'Authentication error',
        'AUTH',
        HttpErrorStatus.InternalServerError
      )
    );
  }
};
