import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import { Auth } from "./auth.model.js";
export class Profile extends Model {
    id;
    userId;
    fullName;
    phone;
    address;
    avatar;
    dateOfBirth;
    gender;
    createdAt;
    updatedAt;
}
Profile.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: Auth,
            key: "id",
        },
        onDelete: "CASCADE",
    },
    fullName: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
            len: {
                args: [2, 100],
                msg: "Ism 2-100 belgidan iborat bo'lishi kerak",
            },
        },
    },
    phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
        unique: true,
        validate: {
            is: {
                args: /^\+998[0-9]{9}$/,
                msg: "Telefon raqami +998XXXXXXXXX formatida bo'lishi kerak",
            },
        },
    },
    address: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
            len: {
                args: [5, 255],
                msg: "Manzil 5-255 belgidan iborat bo'lishi kerak",
            },
        },
    },
    avatar: {
        type: DataTypes.STRING(500),
        allowNull: true,
    },
    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    gender: {
        type: DataTypes.ENUM("male", "female", "other"),
        allowNull: true,
    },
}, {
    tableName: "profiles",
    timestamps: true,
    sequelize,
});
// Association
Auth.hasOne(Profile, { foreignKey: "userId", as: "profile" });
Profile.belongsTo(Auth, { foreignKey: "userId", as: "user" });
export default Profile;
//# sourceMappingURL=profile.model.js.map