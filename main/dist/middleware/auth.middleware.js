import jwt from "jsonwebtoken";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        const tokenFromHeader = authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : undefined;
        const access_token = req.cookies?.access_token || tokenFromHeader;
        if (!access_token) {
            throw CustomErrorHandler.UnAuthorized("Access token not found");
        }
        let decoded;
        try {
            const result = jwt.verify(access_token, process.env.SECRET);
            if (typeof result !== "object" || result === null) {
                throw CustomErrorHandler.UnAuthorized("Invalid token structure");
            }
            decoded = result;
        }
        catch (err) {
            if (err instanceof jwt.JsonWebTokenError) {
                throw CustomErrorHandler.UnAuthorized("Invalid token");
            }
            else if (err instanceof jwt.TokenExpiredError) {
                throw CustomErrorHandler.UnAuthorized("Token expired");
            }
            throw CustomErrorHandler.UnAuthorized("Invalid or expired token");
        }
        req.user = decoded;
        next();
    }
    catch (error) {
        next(error);
    }
};
export default verifyToken;
//# sourceMappingURL=auth.middleware.js.map