import { Router } from "express";
import { forgotPassword, login, register, resendOtp, verify } from "../controller/auth.ctr.js";
import { validate } from "../middleware/authValidate.middleware.js";
import { forgotPasswordSchema, loginSchema, registerSchema, resendOtpSchema, verifyOtpSchema } from "../validator/auth.validator.js";
const authRouter = Router();
authRouter.post("/register", validate(registerSchema), register);
authRouter.post("/verify", validate(verifyOtpSchema), verify);
authRouter.post("/login", validate(loginSchema), login);
authRouter.post("/forgot_password", validate(forgotPasswordSchema), forgotPassword);
authRouter.post("/resend_otp", validate(resendOtpSchema), resendOtp);
export default authRouter;
//# sourceMappingURL=auth.routes.js.map