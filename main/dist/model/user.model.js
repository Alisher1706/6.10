import { Model, DataTypes } from "sequelize";
import sequelize from "../config/config.js";
export class User extends Model {
}
User.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    fullName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING },
    avatar: { type: DataTypes.STRING },
    gender: { type: DataTypes.ENUM("male", "female", "other") },
    address: { type: DataTypes.STRING },
}, { sequelize, timestamps: true, tableName: "users" });
//# sourceMappingURL=user.model.js.map