export interface CreateRegisterDto {
    username: string;
    email: string;
    password: string;
    role?: string;
}
export interface verifyOtpDto {
    email: string;
    otp: string;
}
export interface loginDto {
    email: string;
    password: string;
}
export interface ResendOtpDto {
    email: string;
}
export interface forgotPasswordDto {
    email: string;
    otp: string;
    new_password: string;
}
//# sourceMappingURL=auth.dto.d.ts.map