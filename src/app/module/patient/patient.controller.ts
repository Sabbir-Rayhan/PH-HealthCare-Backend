import catchAsync from "../../shared/catchAsync";
import { Request,Response } from "express";
import { PatientService } from "./patient.service";
import { sendResponse } from "../../shared/sendResponse";
import { stat } from "node:fs";
import status from "http-status";

const updateMyProfile = catchAsync(async (req : Request, res : Response) => {
    const payload = req.body;
    const user = req.user;
    
    const result = await PatientService.updateMyProfile(user, payload);

    sendResponse(res, {
        httpStatusCode : status.OK,
        success : true, 
        message : "Profile updated successfully",
        data : result
    })
})

export const PatientController = {
    updateMyProfile
}