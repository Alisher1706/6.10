import { Model } from "sequelize";
export declare class Auth extends Model {
    id: number;
    username: string;
    email: string;
    password: string;
    role?: string;
    isVerified: boolean;
    otp?: string;
    otpTime?: Date;
}
//# sourceMappingURL=auth.model.d.ts.map