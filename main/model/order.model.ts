import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
import { User } from "./user.model.js";
import type { OrderItem } from "./orderItem.model.js";

export class Order extends Model {
  declare id: number;
  declare userId: number;
  declare totalPrice: number;
  declare status: "pending" | "delivered";
  declare orderItems?: OrderItem[];

}

Order.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    totalPrice: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.ENUM("pending", "delivered"), defaultValue: "pending" },
  },
  { sequelize, tableName: "orders" }
);

Order.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Order, { foreignKey: "userId" });
