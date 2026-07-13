import type { NextFunction, Request, Response } from "express";
declare const getProfile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const changePassword: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const logout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const updatePhone: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const updateProfile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { logout, changePassword, updatePhone, getProfile, updateProfile };
//# sourceMappingURL=user.ctr.d.ts.map