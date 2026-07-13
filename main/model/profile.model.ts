import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
import { Auth } from "./auth.model.js";

export interface ProfileAttributes {
  id: number;
  userId: number;
  fullName?: string;
  phone?: string;
  address?: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: "male" | "female" | "other";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProfileCreationAttributes {
  userId: number;
  fullName?: string;
  phone?: string;
  address?: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: "male" | "female" | "other";
}

export class Profile extends Model<ProfileAttributes, ProfileCreationAttributes> implements ProfileAttributes {
  public id!: number;
  public userId!: number;
  public fullName?: string;
  public phone?: string;
  public address?: string;
  public avatar?: string;
  public dateOfBirth?: Date;
  public gender?: "male" | "female" | "other";
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Profile.init(
  {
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
  },
  {
    tableName: "profiles",
    timestamps: true,
    sequelize,
  }
);

// Association
Auth.hasOne(Profile, { foreignKey: "userId", as: "profile" });
Profile.belongsTo(Auth, { foreignKey: "userId", as: "user" });

export default Profile;