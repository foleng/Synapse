import { Request, Response } from 'express';

export interface ExceptionFilter<T = any> {
  catch(exception: T, req: Request, res: Response): void;
}