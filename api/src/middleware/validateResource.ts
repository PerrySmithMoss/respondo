import { Request, Response, NextFunction } from "express";
import { AnyZodObject } from "zod";
import { HttpStatusCode } from "../shared/types/http";

const validate =
  (schema: AnyZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (err: any) {
      // @TODO: pass error to the errorHandler middleware instead (next(err))
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        status: HttpStatusCode.BAD_REQUEST,
        errors: err.errors,
      });
    }
  };

export default validate;
