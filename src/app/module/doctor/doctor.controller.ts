import status from "http-status";
import { DoctorService } from "./doctor.service";
import sendResponse from "../../shared/sendResponse";
import catchAsync from "../../shared/catchAsync";
import { Request,Response } from "express";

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

const getDoctorById = catchAsync(
    async (req, res) => {
        const id = req.params.id;
        const doctor = await DoctorService.getDoctorById(id as string);
        sendResponse(res, {
            httpStatusCode : status.OK,
            success : true,
            message : `Doctor with id : ${id} retrieved successfully`,
            data : doctor
        })
    }
)

const updateDoctor = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const payload = req.body;

        const updatedDoctor = await DoctorService.updateDoctor(id as string, payload);

        sendResponse(res, {
            httpStatusCode: status.OK,
            success: true,
            message: "Doctor updated successfully",
            data: updatedDoctor,
        })
    }
)


const deleteDoctor = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;

        const result = await DoctorService.deleteDoctor(id as string);

        sendResponse(res, {
            httpStatusCode: status.OK,
            success: true,
            message: "Doctor deleted successfully",
            data: result,
        })
    }
)

export const DoctorController = {
    getAllDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
}