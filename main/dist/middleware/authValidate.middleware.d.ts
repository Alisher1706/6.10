import type { Request, Response, NextFunction } from "express";
import type { ObjectSchema } from "joi";
export declare const validate: (schema: ObjectSchema, property?: "body" | "params" | "query") => (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=authValidate.middleware.d.ts.map