import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { Auth } from "../model/auth.model.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
import { sendMail } from "../utils/email-sender.js";
import type {CreateRegisterDto, forgotPasswordDto, loginDto, ResendOtpDto, verifyOtpDto } from "../dto/auth.dto.js";
import { accessToken, refreshToken } from "../utils/token-generator.js";

Auth.sync({force: false})
//Register
const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, email, password, role } = req.body as CreateRegisterDto;
    const foundedUser = await Auth.findOne({ where: { email } });
    if (foundedUser) {
      throw CustomErrorHandler.UnAuthorized("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const randomNumbers = Number(
      Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join(""),
    );
    const time = new Date(Date.now() + 1000 * 60 * 3);
    await Auth.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
      otp: randomNumbers,
      otpTime: time,
    });

    await sendMail(randomNumbers, email);
    res.status(201).json({
      message: "Registered",
    });
  } catch (error: any) {
    next(error);
  }
};

//Verify
const verify = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, otp } = req.body as verifyOtpDto;
    const foundedUser = await Auth.findOne({ where: { email } });
    if (!foundedUser) {
      throw CustomErrorHandler.UnAuthorized("User not found");
    }
    if (!foundedUser.dataValues.otpTime) {
      throw CustomErrorHandler.BadRequest("OTP time not found");
    }
    if (foundedUser.dataValues.otpTime?.getTime() < Date.now()) {
      throw CustomErrorHandler.BadRequest("Otp time expired");
    }

    if (foundedUser.dataValues.otp !== otp) {
      throw CustomErrorHandler.BadRequest("Wrong verification code");
    }

    await foundedUser.update(
      { isVerified: true, otp: null, otpTime: null }
    );

    interface Payload {
      id: number;
      username: string;
      email: string;
      role: string;
    }

    const payload: Payload = {
      id: foundedUser.dataValues.id,
      username: foundedUser.dataValues.username,
      email: foundedUser.dataValues.email,
      role: foundedUser.dataValues.role || "user",
    };

    const access_token = accessToken(payload);
    const refresh_token = refreshToken(payload);

    res.cookie("access_token", access_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 15,
      path: "/",
    });
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 15,
      path: "/",
    });

    res.status(200).json({
      message: "Success!!!",
      access_token,
    });
  } catch (error: any) {
    next(error);
  }
};

//login?????????
const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body as loginDto;
    const foundedUser = await Auth.findOne({ where: { email } });

    if (!foundedUser) {
      throw CustomErrorHandler.UnAuthorized("User not found");
    }

    if (!foundedUser.dataValues.isVerified) {
      throw CustomErrorHandler.UnAuthorized("Please verify your account");
    }

    const compare = await bcrypt.compare(
      password,
      foundedUser.dataValues.password,
    );
    if (!compare) {
      throw CustomErrorHandler.UnAuthorized("Invalid password");
    }
    interface Payload {
      id: number;
      username: string;
      email: string;
      role: string;
    }

    const payload: Payload = {
      id: foundedUser.dataValues.id,
      username: foundedUser.dataValues.username,
      email: foundedUser.dataValues.email,
      role: foundedUser.dataValues.role || "user",
    };

    const access_token = accessToken(payload);
    const refresh_token = refreshToken(payload);

    res.cookie("access_token", access_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 15,
      path: "/",
    });
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 15,
      path: "/",
    });

    res.status(200).json({ message: "Success", access_token });
  } catch (error) {
    next(error);
  }
};

//Resend OTP

const resendOtp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body as ResendOtpDto;
    const foundedUser = await Auth.findOne({ where: { email } });
    if (!foundedUser) {
      throw CustomErrorHandler.UnAuthorized("User not found");
    }
    if (foundedUser.isVerified) {
      throw CustomErrorHandler.BadRequest("User already verified");
    }
    const randomNumbers = Number(
      Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join(""),
    );
    const otpTime = new Date(Date.now() + 1000 * 60 * 5);

    await Auth.update(
      { otp: randomNumbers, otpTime: otpTime },
      { where: { email } },
    );
    await sendMail(randomNumbers, email);
    res.status(200).json({
      message: "OTP resent successfully",
    });
  } catch (error) {
    next(error);
  }
};


//Forgot Password
const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, otp, new_password} = req.body as forgotPasswordDto
        const foundedUser = await Auth.findOne({where: {email}})

        if(!foundedUser){
            throw CustomErrorHandler.UnAuthorized("User not found")
        }
         const time = new Date();
         if (!foundedUser.otpTime || foundedUser.otpTime < time) {
      throw CustomErrorHandler.BadRequest("Otp time expired");
    }
     if (foundedUser.dataValues.otp !== otp) {
      throw CustomErrorHandler.BadRequest("Wrong verification code");
    }
        const hashPassword = await bcrypt.hash(new_password, 12);
    await foundedUser.update({password:hashPassword,otp: null, otpTime: null});

    interface Payload {
      id: number;
      username: string;
      email: string;
      role: string;
    }

    const payload: Payload = {
      id: foundedUser.id,
      username: foundedUser.username,
      email: foundedUser.email,
      role: foundedUser.role || "user",
    };

    const access_token = accessToken(payload);
    const refresh_token = refreshToken(payload);

    res.cookie("access_token", access_token, { httpOnly: true, maxAge: 1000 * 60 * 15,path: "/" });
    res.cookie("refresh_token", refresh_token, { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 * 15,path: "/" });
    res.status(200).json({ message: "Password successfully changed", access_token });
    } catch (error) {
        next(error)
    }
}


export {register, verify, login, resendOtp, forgotPassword}