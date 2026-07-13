
import type { NextFunction, Request, Response } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";

interface AuthenticatedUser {
  id: number;
  email: string;
  role: string;
}

interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}

const isAdmin = (req: Request, res: Response, next: NextFunction): void => {
  try {
    if (!req.user) {
      throw CustomErrorHandler.UnAuthorized("User not authenticated");
    }

    if (!["admin", "superadmin"].includes(req.user.role)) {
      throw CustomErrorHandler.Forbidden("Admin yoki superadmin ruxsati kerak");
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default isAdmin;