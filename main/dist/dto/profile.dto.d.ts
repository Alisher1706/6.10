export interface UpdateProfileDto {
    fullName?: string;
    phone?: string;
    address?: string;
    dateOfBirth?: string;
    gender?: "male" | "female" | "other";
}
export interface ProfileResponseDto {
    id: number;
    userId: number;
    fullName?: string;
    phone?: string;
    address?: string;
    avatar?: string;
    dateOfBirth?: string;
    gender?: "male" | "female" | "other";
    user: {
        id: number;
        username: string;
        email: string;
        role: string;
    };
    createdAt: string;
    updatedAt: string;
}
//# sourceMappingURL=profile.dto.d.ts.map