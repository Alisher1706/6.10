import type { Request, Response, NextFunction } from "express";
import type { ObjectSchema } from "joi";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";

export const validate =
  (schema: ObjectSchema, property: "body" | "params" | "query" = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    const { error } = schema.validate(req[property], {
      abortEarly: true,
      allowUnknown: false,
    });

    if (error) {
      return next(
        CustomErrorHandler.BadRequest(error.message),
      );
    }

    next();
  };
