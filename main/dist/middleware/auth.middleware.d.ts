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
declare const verifyToken: (req: Request, res: Response, next: NextFunction) => void;
export default verifyToken;
//# sourceMappingURL=auth.middleware.d.ts.map