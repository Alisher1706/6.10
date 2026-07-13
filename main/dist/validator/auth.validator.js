import Joi from "joi";
export const registerSchema = Joi.object({
    username: Joi.string().min(3).max(50).required().messages({
        "string.empty": "Username is required",
        "string.min": "Username must be at least 3 characters",
    }),
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email address",
        "string.empty": "Email is required",
    }),
    password: Joi.string().min(6).required().messages({
        "string.min": "Password must be at least 6 characters",
        "string.empty": "Password is required",
    }),
    role: Joi.string().valid("user", "admin", "superadmin").optional(),
});
export const verifyOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email",
        "string.empty": "Email is required",
    }),
    otp: Joi.string().length(6).required().messages({
        "string.length": "OTP must be 6 digits",
        "string.empty": "OTP is required",
    }),
});
export const loginSchema = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email or password",
        "string.empty": "Email is required",
    }),
    password: Joi.string().required().messages({
        "string.empty": "Password is required",
    }),
});
export const resendOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email",
        "string.empty": "Email is required",
    }),
});
export const forgotPasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email",
        "string.empty": "Email is required",
    }),
    otp: Joi.string().length(6).required().messages({
        "string.length": "OTP must be 6 digits",
    }),
    new_password: Joi.string().min(6).required().messages({
        "string.min": "New password must be at least 6 characters",
        "string.empty": "New password is required",
    }),
});
//# sourceMappingURL=auth.validator.js.map