import type { Request, Response, NextFunction } from "express";
declare const getSavedProducts: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const addSavedProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const removeSavedProduct: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { getSavedProducts, addSavedProduct, removeSavedProduct };
//# sourceMappingURL=saved.ctr.d.ts.map