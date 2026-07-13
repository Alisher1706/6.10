import { orderIdParamSchema } from "../validator/order.validator.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
export const validateOrderIdParam = (req, _res, next) => {
    const { error } = orderIdParamSchema.validate(req.params, {
        abortEarly: true,
    });
    if (error) {
        return next(CustomErrorHandler.BadRequest(error.message));
    }
    next();
};
//# sourceMappingURL=order.middleware.js.map