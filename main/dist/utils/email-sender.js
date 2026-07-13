import nodemailer from "nodemailer";
import { CustomErrorHandler } from "./custom-error-handler.js";
export async function sendMail(code, email) {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "qodirjonmavlonberdiyev7@gmail.com",
                pass: process.env.APP_KEY
            }
        });
        await transporter.sendMail({
            from: "qodirjonmavlonberdiyev7@gmail.com",
            to: email,
            subject: "Shopping",
            html: `<b style="color: blue; font-size: 20px;">${code}</b>`
        });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
}
//# sourceMappingURL=email-sender.js.map