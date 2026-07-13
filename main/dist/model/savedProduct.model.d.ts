import { Model } from "sequelize";
import type { Product } from "./product.model.js";
import type { User } from "./user.model.js";
export declare class SavedProduct extends Model {
    id: number;
    userId: number;
    productId: number;
    Product?: Product;
    User?: User;
}
//# sourceMappingURL=savedProduct.model.d.ts.map