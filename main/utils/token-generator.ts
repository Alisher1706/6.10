import jwt from "jsonwebtoken"
import { CustomErrorHandler } from "./custom-error-handler.js"

interface TokenPayload {
    id: number
    username: string
    email: string
    role?: string
}
const accessToken = (payload: TokenPayload): string => {
    if(!process.env.SECRET){
        throw new Error("SECRET is not defined")
    }
    try {
        return jwt.sign(payload, process.env.SECRET as string, {expiresIn: "15m"})
    } catch (error: any) {
        throw CustomErrorHandler.BadRequest("Access token error")
    }
}

const refreshToken = (payload: TokenPayload) : string => {
    if(!process.env.REFRESH_SECRET){
        throw new Error("REFRESH_SECRET is not defined")
    }
    try {
        return jwt.sign(payload, process.env.REFRESH_SECRET as string, {expiresIn: "15d"})
    } catch (error: any) {
        throw CustomErrorHandler.BadRequest("Refresh token error")
    }
}

export {accessToken, refreshToken}