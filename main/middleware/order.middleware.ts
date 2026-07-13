import type { Request, Response, NextFunction } from "express";
import { orderIdParamSchema } from "../validator/order.validator.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";


export const validateOrderIdParam = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const { error } = orderIdParamSchema.validate(req.params, {
    abortEarly: true,
  });

  if (error) {
    return next(
      CustomErrorHandler.BadRequest(error.message),
    );
  }

  next();
};
