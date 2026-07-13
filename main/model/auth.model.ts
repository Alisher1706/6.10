import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";

export class Auth extends Model {
  public id!: number;
  public username!: string;
  public email!: string;
  public password!: string;
  public role?: string;
  public isVerified!: boolean;
  public otp?: string;
  public otpTime?: Date;
}

Auth.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: { msg: "Username kiritilishi shart" },
        notEmpty: { msg: "Username bo'sh bo'lishi mumkin emas" },
        len: {
          args: [3, 50],
          msg: "Username 3–50 belgidan iborat bo'lishi kerak",
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notNull: { msg: "Email kiritilishi shart" },
        notEmpty: { msg: "Email bo'sh bo'lishi mumkin emas" },
        isEmail: { msg: "Email format noto‘g‘ri" },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Parol kiritilishi shart" },
        notEmpty: { msg: "Parol bo'sh bo'lishi mumkin emas" },
        len: {
          args: [6, 100],
          msg: "Parol kamida 6 ta belgidan iborat bo'lishi kerak",
        },
      },
    },
    role: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "user",
      validate: {
        isIn: {
          args: [["superadmin", "user", "admin"]],
          msg: "Role faqat 'user','superadmin' yoki 'admin' bo'lishi mumkin",
        },
      },
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    otp: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: {
          args: [4, 6],
          msg: "OTP 4–6 raqamdan iborat bo'lishi kerak",
        },
      },
    },
    otpTime: {
      type: DataTypes.DATE,
      allowNull: true,
      validate: {
        isAfterNow(value: any) {
          if (value && new Date(value) <= new Date()) {
            throw new Error("otpTime hozirgi vaqtdan keyin bo'lishi kerak");
          }
        },
      },
    },
  },
  {
    tableName: "auth",
    timestamps: true,
    sequelize,
  },
);
