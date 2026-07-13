import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
import { User } from "./user.model.js";
export class Order extends Model {
}
Order.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    totalPrice: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.ENUM("pending", "delivered"), defaultValue: "pending" },
}, { sequelize, tableName: "orders" });
Order.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Order, { foreignKey: "userId" });
//# sourceMappingURL=order.model.js.map