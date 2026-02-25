import { Prisma, Specialty } from "../../../generated/prisma/browser";
import { prisma } from "../../lib/prisma";

const createSpeciality = async (payload : Prisma.SpecialtyCreateInput) => {
    const speciality = await prisma.specialty.create({
        data: payload
    })
    return speciality
}

const getAllspeciality = async () => {
    const speciality = await prisma.specialty.findMany()
    return speciality
}

export const SpecialityService = {
    createSpeciality,
    getAllspeciality
}