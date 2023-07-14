import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";
import { ValidationError } from "../shared/errors/ValidationError";
import { BaseError } from "../shared/errors/BaseError";

const validate =
  (schema: AnyZodObject) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        throw new ValidationError(err.issues[0].message);
      }

      throw new BaseError(err.message);
    }
  };

export default validate;
