import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { changePassword, getProfile, logout, updatePhone, updateProfile } from "../controller/user.ctr.js";
import { validateChangePassword, validateUpdateProfile, validateUserIdParam } from "../validator/user.validator.js";
import { checkProfileOwnership } from "../middleware/user.middleware.js";
const profileRouter = Router();
profileRouter.get("/get_profile", verifyToken, getProfile);
profileRouter.put("/update", verifyToken, validateUpdateProfile, updateProfile);
profileRouter.put("/update-phone", verifyToken, updatePhone);
profileRouter.put("/change-password/:id", verifyToken, validateUserIdParam, checkProfileOwnership, validateChangePassword, changePassword);
profileRouter.post("/logout", verifyToken, logout);
export default profileRouter;
//# sourceMappingURL=profile.routes.js.map