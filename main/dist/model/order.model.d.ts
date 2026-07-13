import { Model } from "sequelize";
import type { OrderItem } from "./orderItem.model.js";
export declare class Order extends Model {
    id: number;
    userId: number;
    totalPrice: number;
    status: "pending" | "delivered";
    orderItems?: OrderItem[];
}
//# sourceMappingURL=order.model.d.ts.map