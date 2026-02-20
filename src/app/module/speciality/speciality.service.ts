import { Prisma, Speciality } from "../../../generated/prisma/browser";
import { prisma } from "../../lib/prisma";

const createSpeciality = async (payload : Prisma.SpecialityCreateInput) => {
    const speciality = await prisma.speciality.create({
        data: payload
    })
    return speciality
}

const getAllspeciality = async () => {
    const speciality = await prisma.speciality.findMany()
    return speciality
}

export const SpecialityService = {
    createSpeciality,
    getAllspeciality
}