import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { createProductSchema, productIdParamSchema, updateProductSchema } from "../validator/product.validator.js";

// Create product validator
export const validateCreateProduct = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = createProductSchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

// Update product validator
export const validateUpdateProduct = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = updateProductSchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

// Product ID validator
export const validateProductIdParam = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = productIdParamSchema.validate(req.params, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};
