import nodemailer from "nodemailer";
import { CustomErrorHandler } from "./custom-error-handler.js";

export async function sendMail(code: number,email: string): Promise<void> {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "qodirjonmavlonberdiyev7@gmail.com",
        pass: process.env.APP_KEY as string
      }
    });

    await transporter.sendMail({
      from: "qodirjonmavlonberdiyev7@gmail.com",
      to: email,
      subject: "Shopping",
      html: `<b style="color: blue; font-size: 20px;">${code}</b>`
    });
  } catch (error: any) {
    throw CustomErrorHandler.BadRequest(error.message);
  }
}
