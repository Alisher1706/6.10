import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
export class SavedProduct extends Model {
}
SavedProduct.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
}, { sequelize, tableName: "saved_products", timestamps: true });
//# sourceMappingURL=savedProduct.model.js.map