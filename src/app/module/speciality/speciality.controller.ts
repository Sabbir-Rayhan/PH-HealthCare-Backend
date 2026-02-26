import { NextFunction, Request, RequestHandler, Response } from "express";
import { SpecialityService } from "./speciality.service";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import status from "http-status";




const createSpeciality = catchAsync(
    async (req: Request, res: Response) => {
        const data = {
            ...req.body,
            icon : req.file?.path
        }
        //console.log(req.body)
        const result = await SpecialityService.createSpeciality(data);
        sendResponse(res,{
            httpStatusCode : status.CREATED,
            success : true,
            message : "Speciality created successfully",
            data : result
        })
    }
)


const getAllSpeciality = catchAsync(
    async (req: Request, res: Response) => {
        const result = await SpecialityService.getAllspeciality()
        sendResponse(res, {
            httpStatusCode : status.OK,
            success : true,
            message : "Speciality fetched successfully",
            data : result
        })
    }
)

export const SpecialityController = {
  createSpeciality,
  getAllSpeciality
};
