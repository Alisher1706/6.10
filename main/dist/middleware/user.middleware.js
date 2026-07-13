import { CustomErrorHandler } from "../utils/custom-error-handler.js";
// Check if user is accessing own profile
export const checkProfileOwnership = (req, _res, next) => {
    const userId = req.user?.id;
    const paramId = Number(req.params.id || userId);
    if (userId !== paramId) {
        return next(CustomErrorHandler.UnAuthorized("Access denied"));
    }
    next();
};
//# sourceMappingURL=user.middleware.js.map