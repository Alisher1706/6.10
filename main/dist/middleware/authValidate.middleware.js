import { CustomErrorHandler } from "../utils/custom-error-handler.js";
export const validate = (schema, property = "body") => (req, _res, next) => {
    const { error } = schema.validate(req[property], {
        abortEarly: true,
        allowUnknown: false,
    });
    if (error) {
        return next(CustomErrorHandler.BadRequest(error.message));
    }
    next();
};
//# sourceMappingURL=authValidate.middleware.js.map