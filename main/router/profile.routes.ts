import { Router, type RequestHandler } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { changePassword, getProfile, logout, updatePhone, updateProfile } from "../controller/user.ctr.js";
import { validateChangePassword, validateUpdateProfile, validateUserIdParam } from "../validator/user.validator.js";
import { checkProfileOwnership } from "../middleware/user.middleware.js";

const profileRouter = Router();

profileRouter.get("/get_profile", verifyToken, getProfile as RequestHandler);
profileRouter.put("/update", verifyToken,validateUpdateProfile, updateProfile as RequestHandler);
profileRouter.put("/update-phone", verifyToken, updatePhone as RequestHandler);
profileRouter.put("/change-password/:id", verifyToken,validateUserIdParam,checkProfileOwnership,validateChangePassword, changePassword as RequestHandler);
profileRouter.post("/logout", verifyToken, logout as RequestHandler);

export default profileRouter;
