import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { createProductSchema, productIdParamSchema, updateProductSchema } from "../validator/product.validator.js";
// Create product validator
export const validateCreateProduct = (req, _res, next) => {
    const { error } = createProductSchema.validate(req.body, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
// Update product validator
export const validateUpdateProduct = (req, _res, next) => {
    const { error } = updateProductSchema.validate(req.body, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
// Product ID validator
export const validateProductIdParam = (req, _res, next) => {
    const { error } = productIdParamSchema.validate(req.params, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
//# sourceMappingURL=product.middleware.js.map