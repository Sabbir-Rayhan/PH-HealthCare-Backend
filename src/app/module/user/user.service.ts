import status from "http-status";
import { Role, Speciality } from "../../../generated/prisma/browser";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { ICreateAdminPayload, ICreateDoctorPayload } from "./user.interface";
import AppError from "../../errorHelpers/AppError";

const createDoctor = async (payload: ICreateDoctorPayload) => {
  const specialities: Speciality[] = [];

  for (const specialityId of payload.specialities) {
    const speciality = await prisma.speciality.findUnique({
      where: { id: specialityId },
    });

    if (!speciality) {
      throw Error(`Specialitym with id ${specialityId} not found`);
    }

    specialities.push(speciality);
  }

  const checkDoctorExist = await prisma.user.findUnique({
    where: { email: payload.doctor.email },
  });

  if (checkDoctorExist) {
    throw Error("Doctor already exist");
  }

  const userData = await auth.api.signUpEmail({
    body: {
      email: payload.doctor.email,
      password: payload.password,
      role: Role.DOCTOR,
      name: payload.doctor.name,
      needPasswordChange: true,
    },
  });

  try {
    const res = await prisma.$transaction(async (tx) => {
      const doctorData = await tx.doctor.create({
        data: {
          userId: userData.user.id,
          ...payload.doctor,
        },
      });

      const doctorSpecialities = specialities.map((speciality) => {
        return {
          doctorId: doctorData.id,
          specialityId: speciality.id,
        };
      });

      await tx.doctorSpeciality.createMany({
        data: doctorSpecialities,
      });

      const doctor = await tx.doctor.findUnique({
        where: {
          id: doctorData.id,
        },
        select: {
          id: true,
          name: true,
          email: true,
          profilePhoto: true,
          contactNumber: true,
          address: true,
          registrationNumber: true,
          experience: true,
          gender: true,
          appointmentFee: true,
          qualification: true,
          designation: true,
          createdAt: true,
          updatedAt: true,
          user: {
            select: {
              id: true,
              email: true,
              name: true,
              role: true,
              emailVerified: true,
              isDeleted: true,
              createdAt: true,
              updatedAt: true,
            },
          },
          specialities: {
            select: {
              speciality: {
                select: {
                  title: true,
                  id: true,
                },
              },
            },
          },
        },
      });
      return doctor;
    });
    return res;
  } catch (err) {
    console.log("Transaction error : ", err);
    await prisma.user.delete({
      where: {
        id: userData.user.id,
      },
    });
  }
};

const createAdmin = async (payload: ICreateAdminPayload) => {
  const userExist = await prisma.user.findUnique({
    where: { email: payload.admin.email },
  });

  if (userExist) {
    throw new AppError(status.CONFLICT, "User already exist");
  }

  const { admin, role, password } = payload;

  const userData = await auth.api.signUpEmail({
    body: {
      ...admin,
      password,
      role,
      needPasswordChange: true,
    },
  });

  try {
    const res = await prisma.$transaction(async (tx) => {
      const admin = await tx.admin.create({
        data : {
          userId: userData.user.id,
          ...payload.admin
        }
      })
    })
  } catch (error: any) {
    console.log("Error creating admin: ", error);
    await prisma.user.delete({
      where: {
        id: userData.user.id,
      },
    });
    throw error;
  }
};

export const UserService = {
  createDoctor,
  createAdmin,
};
