import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { categoryIdParamSchema, createCategorySchema, updateCategorySchema } from "../validator/category.validator.js";

// Middleware for create category
export const validateCreateCategory = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = createCategorySchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

// Middleware for update category
export const validateUpdateCategory = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = updateCategorySchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

// Middleware for category ID in params
export const validateCategoryIdParam = (req: Request, _res: Response, next: NextFunction) => {
  const { error } = categoryIdParamSchema.validate(req.params, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};
