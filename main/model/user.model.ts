import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
import type { Order } from "./order.model.js";
import type { SavedProduct } from "./savedProduct.model.js";

export class User extends Model {
  declare id: number;
  declare fullName: string;
  declare email: string;
  declare password: string;
  declare phone?: string;
  declare avatar?: string;
  declare gender?: "male" | "female" | "other";
  declare address?: string;
  declare Orders: Order[];
//   declare SavedProducts?: SavedProduct[];
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING },
    avatar: { type: DataTypes.STRING },
    gender: { type: DataTypes.ENUM("male", "female", "other") },
    address: { type: DataTypes.STRING },
  },
  { sequelize, timestamps: true, tableName: "users" }
);
