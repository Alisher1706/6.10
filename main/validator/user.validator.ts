import Joi from "joi";
import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";

// Update profile validator
const updateProfileSchema = Joi.object({
  fullName: Joi.string().min(2).max(100),
  phone: Joi.string().pattern(/^\+?\d{9,15}$/).messages({
    "string.pattern.base": "Phone number is invalid",
  }),
  avatar: Joi.string().uri(),
  gender: Joi.string().valid("male", "female", "other"),
  address: Joi.string().max(255),
});

// Change password validator
const changePasswordSchema = Joi.object({
  old_password: Joi.string().min(6).required(),
  new_password: Joi.string().min(6).required(),
});

// Validate user ID param
const userIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

export const validateUpdateProfile = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { error } = updateProfileSchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

export const validateChangePassword = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { error } = changePasswordSchema.validate(req.body, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

export const validateUserIdParam = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const { error } = userIdParamSchema.validate(req.params, { abortEarly: true });
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};
