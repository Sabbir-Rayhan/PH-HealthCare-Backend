import { Request, Response } from "express";
import { UserService } from "./user.service";
import status from "http-status";
import catchAsync from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";



const createDoctor =  catchAsync(
    async (req : Request, res : Response) => {
        const payload = req.body;
        const reult = await UserService.createDoctor(payload);
        sendResponse(res, {
            httpStatusCode : status.CREATED,
            success : true,
            message : "Doctor registered successfully",
            data : reult,
        })
    }
)


const createAdmin=  catchAsync(
    async (req : Request, res : Response) => {
        const payload = req.body;
        const reult = await UserService.createAdmin(payload);
        sendResponse(res, {
            httpStatusCode : status.CREATED,
            success : true,
            message : "Admin registered successfully",
            data : reult,
        })
    }
)



export const UserController = {
    createDoctor,
    createAdmin
}