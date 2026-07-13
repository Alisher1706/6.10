import jwt from "jsonwebtoken";
import { CustomErrorHandler } from "./custom-error-handler.js";
const accessToken = (payload) => {
    if (!process.env.SECRET) {
        throw new Error("SECRET is not defined");
    }
    try {
        return jwt.sign(payload, process.env.SECRET, { expiresIn: "15m" });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest("Access token error");
    }
};
const refreshToken = (payload) => {
    if (!process.env.REFRESH_SECRET) {
        throw new Error("REFRESH_SECRET is not defined");
    }
    try {
        return jwt.sign(payload, process.env.REFRESH_SECRET, { expiresIn: "15d" });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest("Refresh token error");
    }
};
export { accessToken, refreshToken };
//# sourceMappingURL=token-generator.js.map