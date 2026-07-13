import { Model } from "sequelize";
export interface ProfileAttributes {
    id: number;
    userId: number;
    fullName?: string;
    phone?: string;
    address?: string;
    avatar?: string;
    dateOfBirth?: Date;
    gender?: "male" | "female" | "other";
    createdAt?: Date;
    updatedAt?: Date;
}
export interface ProfileCreationAttributes {
    userId: number;
    fullName?: string;
    phone?: string;
    address?: string;
    avatar?: string;
    dateOfBirth?: Date;
    gender?: "male" | "female" | "other";
}
export declare class Profile extends Model<ProfileAttributes, ProfileCreationAttributes> implements ProfileAttributes {
    id: number;
    userId: number;
    fullName?: string;
    phone?: string;
    address?: string;
    avatar?: string;
    dateOfBirth?: Date;
    gender?: "male" | "female" | "other";
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
export default Profile;
//# sourceMappingURL=profile.model.d.ts.map