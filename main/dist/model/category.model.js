import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
class Category extends Model {
    id;
    title;
    description;
    image_url;
}
Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: { msg: "Category name is required" },
            len: { args: [2, 100], msg: "Category name must be 2-100 characters" }
        }
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    image_url: {
        type: DataTypes.STRING(500),
        allowNull: false
    }
}, {
    sequelize,
    tableName: "categories",
    timestamps: true
});
export default Category;
//# sourceMappingURL=category.model.js.map