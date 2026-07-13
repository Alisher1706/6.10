import type { NextFunction, Request, Response } from "express";
declare const register: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const verify: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const login: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const resendOtp: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const forgotPassword: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { register, verify, login, resendOtp, forgotPassword };
//# sourceMappingURL=auth.ctr.d.ts.map