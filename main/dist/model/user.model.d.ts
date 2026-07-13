import { Model } from "sequelize";
import type { Order } from "./order.model.js";
export declare class User extends Model {
    id: number;
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    avatar?: string;
    gender?: "male" | "female" | "other";
    address?: string;
    Orders: Order[];
}
//# sourceMappingURL=user.model.d.ts.map