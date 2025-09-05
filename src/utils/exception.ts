import type { Response } from 'express';
import { ErrorStatusCode } from './utils.type';
//import { ModuleNameType } from './constant';
//import { ErrorStatusCode } from ;

export class CustomError extends Error {
  public errorType = 'custom';
  constructor(
    msg: string,
    public moduleName: string,
    public statusCode: ErrorStatusCode
  ) {
    super(msg);
  }
}

export const handleError = (error: unknown, res: Response) => {
  if (error instanceof CustomError) {
    console.log('customError', error);
   // res.error({ message: error.message, statusCode: error.statusCode });
   res.status(error.statusCode).send(error.message)
    return;
  }
  console.log(`internal server error`, error);
  res.status(505).send('internal Server')
  //   we should alert ourself
 // res.error({ message: 'internal server error', statusCode: 500 });
};