import status from "http-status";
import { DoctorService } from "./doctor.service";
import sendResponse from "../../shared/sendResponse";
import catchAsync from "../../shared/catchAsync";

const getAllDoctors = catchAsync(
    async (req, res) => {
        const doctors = await DoctorService.getAllDoctors();
        sendResponse(res,{
            httpStatusCode : status.OK,
            success : true,
            message : "Doctors retrieved successfully",
            data : doctors
        })
    }
)

export const DoctorController = {
    getAllDoctors
}