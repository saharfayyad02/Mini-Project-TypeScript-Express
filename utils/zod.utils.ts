import { ZodError, ZodType } from 'zod'
import { ModuleNameType } from './constant'
import { CustomError } from './exception';
import { HttpErrorStatus } from './utils.type';

export const zodValidation = <T>(
  schema: ZodType<T>,
  payload: T,
  moduleName: ModuleNameType
) => {
  try {
    const safeData = schema.parse(payload);
    return safeData;
  } catch (error) {
    if (error instanceof ZodError) {
      throw new CustomError(
        error.message,
        moduleName,
        HttpErrorStatus.BadRequest
      );
    }

    throw error;
  }
};