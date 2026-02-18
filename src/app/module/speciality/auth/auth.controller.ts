import catchAsync from "../../../shared/catchAsync";
import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import sendResponse from "../../../shared/sendResponse";

const registerPatient = catchAsync(
    async (req : Request, res : Response) => {
        const data = req.body
        const result = await AuthService.registerPatient(data)

        sendResponse(res, {
            httpStatusCode : 200,
            success : true,
            message : "Patient registered successfully",
            data : result
        })
    }
)


const LoginUser = catchAsync(async (req : Request, res : Response) => {
    const payload = req.body
    const result = await AuthService.LoginUser(payload)

    sendResponse(res, {
        httpStatusCode : 200,
        success : true,
        message : "User logged in successfully",
        data : result
    })
})

export const AuthController = {
    registerPatient,
    LoginUser
}