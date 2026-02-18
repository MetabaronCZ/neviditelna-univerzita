import { ZodType } from 'zod';
import { Logger } from './logger';

export type ParseFn<T> = (data: unknown) => T;

// create schema validation function
export const createDataParser = <T>(
  schema: ZodType<T>,
  errorMessage: string,
): ParseFn<T> => {
  return (data) => {
    try {
      return schema.parse(data);
    } catch (error) {
      const parseError = new Error(errorMessage, { cause: error });
      Logger.error(parseError);
      throw parseError;
    }
  };
};
