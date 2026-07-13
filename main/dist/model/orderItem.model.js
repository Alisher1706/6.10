import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
export class OrderItem extends Model {
}
OrderItem.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
}, {
    sequelize,
    tableName: "order_items",
});
//# sourceMappingURL=orderItem.model.js.map