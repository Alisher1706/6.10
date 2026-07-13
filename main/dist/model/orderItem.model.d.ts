import { Model } from "sequelize";
import type { Product } from "./product.model.js";
export declare class OrderItem extends Model {
    id: number;
    orderId: number;
    productId: number;
    quantity: number;
    product?: Product;
}
//# sourceMappingURL=orderItem.model.d.ts.map