export interface changePasswordDto {
    old_password: string;
    new_password: string;
}
export interface ProfileDto {
    fullName: string;
    email: string;
    phone?: string;
    avatar?: string;
    gender?: "male" | "female" | "other";
    address?: string;
    orders: {
        id: number;
        totalPrice: number;
        status: string;
    }[];
}
export interface UpdateProfileDto {
    fullName?: string;
    phone?: string;
    avatar?: string;
    gender?: "male" | "female" | "other";
    address?: string;
}
//# sourceMappingURL=user.dto.d.ts.map