import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { categoryIdParamSchema, createCategorySchema, updateCategorySchema } from "../validator/category.validator.js";
// Middleware for create category
export const validateCreateCategory = (req, _res, next) => {
    const { error } = createCategorySchema.validate(req.body, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
// Middleware for update category
export const validateUpdateCategory = (req, _res, next) => {
    const { error } = updateCategorySchema.validate(req.body, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
// Middleware for category ID in params
export const validateCategoryIdParam = (req, _res, next) => {
    const { error } = categoryIdParamSchema.validate(req.params, { abortEarly: true });
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
//# sourceMappingURL=category.middleware.js.map