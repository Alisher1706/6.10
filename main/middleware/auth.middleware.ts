
import jwt from "jsonwebtoken";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import type { NextFunction, Request, Response } from "express";

interface JwtPayload {
  id: number;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers["authorization"];
    const tokenFromHeader = authHeader?.startsWith("Bearer ") 
      ? authHeader.split(" ")[1] 
      : undefined;
    
    const access_token = req.cookies?.access_token || tokenFromHeader;

    if (!access_token) {
      throw CustomErrorHandler.UnAuthorized("Access token not found");
    }

    let decoded: JwtPayload;
    try {
      const result = jwt.verify(access_token, process.env.SECRET as string);
      
      if (typeof result !== "object" || result === null) {
        throw CustomErrorHandler.UnAuthorized("Invalid token structure");
      }
      
      decoded = result as JwtPayload;
    } catch (err) {
      if (err instanceof jwt.JsonWebTokenError) {
        throw CustomErrorHandler.UnAuthorized("Invalid token");
      } else if (err instanceof jwt.TokenExpiredError) {
        throw CustomErrorHandler.UnAuthorized("Token expired");
      }
      throw CustomErrorHandler.UnAuthorized("Invalid or expired token");
    }

    req.user = decoded;
    next();

  } catch (error) {
    next(error);
  }
};

export default verifyToken;