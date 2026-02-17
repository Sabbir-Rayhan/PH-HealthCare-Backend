import { NextFunction, Request, RequestHandler, Response } from "express";
import { SpecialityService } from "./speciality.service";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";




const createSpeciality = catchAsync(
    async (req: Request, res: Response) => {
        const data = req.body;

        const result = await SpecialityService.createSpeciality(data);
        sendResponse(res,{
            httpStatusCode : 200,
            success : true,
            message : "Speciality created successfully",
            data : result
        })
    }
)

export const SpecialityController = {
  createSpeciality,
};
