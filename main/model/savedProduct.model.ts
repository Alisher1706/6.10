import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
import type { Product } from "./product.model.js";
import type { User } from "./user.model.js";

export class SavedProduct extends Model {
  declare id: number;
  declare userId: number;
  declare productId: number;
  declare Product?: Product;
  declare User?: User
}

SavedProduct.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: "saved_products" , timestamps: true}
);

