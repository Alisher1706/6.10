import type { NextFunction, Request, Response } from "express";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import bcrypt from "bcryptjs";
import {
  type changePasswordDto,
  type ProfileDto,
  type UpdateProfileDto,
} from "../dto/user.dto.js";
import { User } from "../model/user.model.js";
import { Order } from "../model/order.model.js";

// Get profile
const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) throw CustomErrorHandler.UnAuthorized("Not logged in");

    const user = await User.findByPk(userId, {
      attributes: ["fullName", "email", "phone", "avatar", "gender", "address"],
      include: [
        { model: Order, attributes: ["id", "totalPrice", "status"] },
      ],
    });

    if (!user) throw CustomErrorHandler.NotFound("User not found");

    const userPlain = user.toJSON() as {
      id: number;
      fullName: string;
      email: string;
      phone?: string;
      avatar?: string;
      gender?: "male" | "female" | "other";
      address?: string;
      Orders?: { id: number; totalPrice: number; status: string }[];
    };

    const profile: ProfileDto = {
      fullName: userPlain.fullName,
      email: userPlain.email,
      phone: userPlain.phone,
      avatar: userPlain.avatar,
      gender: userPlain.gender,
      address: userPlain.address,
      orders: userPlain.Orders ?? [],
    };

    res.status(200).json(profile);
  } catch (error) {
    next(error);
  }
};

//change Password
const changePassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const newId = Number(id as string);
    if (isNaN(newId)) {
      throw CustomErrorHandler.BadRequest("Invalid user id");
    }
    const { old_password, new_password } = req.body as changePasswordDto;
    const foundedUser = await User.findByPk(newId);
    if (!foundedUser) {
      throw CustomErrorHandler.UnAuthorized("User not found");
    }
    const isMatch = await bcrypt.compare(old_password, foundedUser.password);
    if (!isMatch) {
      throw CustomErrorHandler.BadRequest("Old password is incorrect");
    }
    const hashedPassword = await bcrypt.hash(new_password, 12);
    await foundedUser.update({ password: hashedPassword });
    res.status(200).json({ message: "Password successfully changed" });
  } catch (error) {
    next(error);
  }
};

//Logout

const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    res.clearCookie("refresh_token", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

//update phone
const updatePhone = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) throw CustomErrorHandler.UnAuthorized("Not logged in");

    const { phone } = req.body as { phone: string };
    const user = await User.findByPk(userId);
    if (!user) throw CustomErrorHandler.NotFound("User not found");

    await user.update({ phone });
    res
      .status(200)
      .json({ message: "Phone number updated successfully", phone });
  } catch (error) {
    next(error);
  }
};

//update profile

const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user?.id;
    if (!userId) throw CustomErrorHandler.UnAuthorized("Not logged in");

    const payload = req.body as UpdateProfileDto;

    const user = await User.findByPk(userId);
    if (!user) throw CustomErrorHandler.NotFound("User not found");

    await user.update(payload);
    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    next(error);
  }
};
export { logout, changePassword, updatePhone, getProfile, updateProfile };
