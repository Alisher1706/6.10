import {Router, type RequestHandler} from "express"
import {forgotPassword, login, register, resendOtp, verify } from "../controller/auth.ctr.js"
import { validate } from "../middleware/authValidate.middleware.js"
import { forgotPasswordSchema, loginSchema, registerSchema, resendOtpSchema, verifyOtpSchema } from "../validator/auth.validator.js"

const authRouter = Router()
authRouter.post("/register",validate(registerSchema), register as RequestHandler)
authRouter.post("/verify", validate(verifyOtpSchema), verify as RequestHandler)
authRouter.post("/login", validate(loginSchema), login as RequestHandler)
authRouter.post("/forgot_password", validate(forgotPasswordSchema), forgotPassword as RequestHandler)
authRouter.post("/resend_otp", validate(resendOtpSchema), resendOtp as RequestHandler)

export default authRouter