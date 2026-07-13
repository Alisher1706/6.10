import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";

// Check if user is accessing own profile
export const checkProfileOwnership = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const userId = req.user?.id;
  const paramId = Number(req.params.id || userId);

  if (userId !== paramId) {
    return next(CustomErrorHandler.UnAuthorized("Access denied"));
  }
  next();
};
