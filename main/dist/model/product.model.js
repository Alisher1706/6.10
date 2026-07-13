import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Product extends Model {
    title;
    description;
    quantity;
    price;
    aminId;
    categoryId;
}
Product.init({
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.STRING, allowNull: false },
    quantity: { type: DataTypes.NUMBER, allowNull: false },
    adminId: { type: DataTypes.INTEGER, allowNull: true },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
}, {
    tableName: "products",
    timestamps: true,
    sequelize,
});
//# sourceMappingURL=product.model.js.map