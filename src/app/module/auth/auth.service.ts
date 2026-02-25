import { id, is, tr } from "zod/locales";
import { UserStatus } from "../../../generated/prisma/enums";
import { IRequestUser } from "../../interface/requestUser.interface";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { tokenUtils } from "../../utils/token";
import AppError from "../../errorHelpers/AppError";
import status from "http-status";
import { refreshToken } from "better-auth/api";
import { jwtUtils } from "../../utils/jwt";
import { envVars } from "../../config/env";
import { JwtPayload } from "jsonwebtoken";
import { access } from "node:fs";
import { IChangePassword, ILoginUser, IRegisterPatient } from "./auth.interface";


const registerPatient = async (payload: IRegisterPatient) => {
  const { name, email, password } = payload;

  const data = await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
    },
  });

  if (!data.user) {
    throw Error("User not created");
  }

  try {
    const patient = await prisma.$transaction(async (tx) => {
      const patientCreate = await tx.patient.create({
        data: {
          userId: data.user.id,
          name: payload.name,
          email: payload.email,
        },
      });

      return patientCreate;
    });

    const accessToken = tokenUtils.getAccessToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    status: data.user.status,
    isDeleted: data.user.isDeleted,
    emailVerified: data.user.emailVerified,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    status: data.user.status,
    isDeleted: data.user.isDeleted,
    emailVerified: data.user.emailVerified,
  });

    return {
      ...data,
      accessToken,
      refreshToken,
      patient,
    };
  } catch (err) {
    console.log("Transaction Failed : ", err);
    await prisma.user.delete({
      where: {
        id: data.user.id,
      },
    });
    throw err;
  }
};

const LoginUser = async (payload: ILoginUser) => {
  const { email, password } = payload;

  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });

  if (data.user.status === UserStatus.BLOCKED) {
    throw Error("User blocked");
  }

  if (data.user.isDeleted || data.user.status === UserStatus.DELETED) {
    throw Error("User deleted");
  }

  const accessToken = tokenUtils.getAccessToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    status: data.user.status,
    isDeleted: data.user.isDeleted,
    emailVerified: data.user.emailVerified,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: data.user.id,
    role: data.user.role,
    name: data.user.name,
    email: data.user.email,
    status: data.user.status,
    isDeleted: data.user.isDeleted,
    emailVerified: data.user.emailVerified,
  });

  return {
    ...data,
    accessToken,
    refreshToken,
    //patient,
  };
};

const getMe = async (user : IRequestUser) =>{
  const isUserExist = await prisma.user.findUnique({
    where : {
      id : user.userId
    },
    include : {
      patient : {
        include : {
          appointments : true,
          prescriptions : true,
          reviews : true,
          medicalReports : true,
          patientHealthData : true
        }
      },
      doctor : {
        include : {
          specialties : true,
          appointments : true,
          reviews : true,
          prescriptions : true
        }
      },
      admin : true
    }
  })

  if(!isUserExist){
    throw new AppError(status.NOT_FOUND, "User not found");
  }

  return isUserExist
}


const getNewToken = async (refreshToken : string, sessionToken : string) =>{


  const isSessionTokenExist = await prisma.session.findUnique({
    where : {
      token : sessionToken,
    },
    include : {
      user : true
    }
  })

  if(!isSessionTokenExist){
    throw new AppError(status.UNAUTHORIZED, "Invalid session token")
  }

  const verifiedRefreshToken = jwtUtils.verifyToken(refreshToken, envVars.REFRESH_TOKEN_SECRET)

  if(!verifiedRefreshToken.success && verifiedRefreshToken.error){
    throw new AppError(status.UNAUTHORIZED, "Invalid refresh token")
  }

  const data = verifiedRefreshToken.data as JwtPayload



  const newAccessToken = tokenUtils.getAccessToken({
    userId: data.userId,
    role: data.role,
    name: data.name,
    email: data.email,
    status: data.status,
    isDeleted: data.isDeleted,
    emailVerified: data.emailVerified,
  });

  const newRefreshToken = tokenUtils.getRefreshToken({
    userId: data.userId,
    role: data.role,
    name: data.name,
    email: data.email,
    status: data.status,
    isDeleted: data.isDeleted,
    emailVerified: data.emailVerified,
  });


  const {token} = await prisma.session.update({
    where : {
      token : sessionToken
    },
    data : {
      token : sessionToken,
      expiresAt : new Date(new Date().getTime() + 24 * 60 * 60 * 1000),
    }
  })

  return {
    accessToken : newAccessToken,
    refreshToken : newRefreshToken,
    sessionToken : token
  }
}


const changePassword = async (payload : IChangePassword,sessionToken : string) =>{
  const session = await auth.api.getSession({
    headers : new Headers({
      Authorization : `Bearer ${sessionToken}`
    })
  })

  if(!session){
    throw new AppError(status.UNAUTHORIZED, "Invalid session token")
  }

  const {currentPassword,newPassword} = payload

  const result = await auth.api.changePassword({
    body : {
      currentPassword,
      newPassword,
      revokeOtherSessions : true
    },
    headers : new Headers({
      Authorization : `Bearer ${sessionToken}`
    })
  })

  if(session.user.needPasswordChange){
    await prisma.user.update({
      where : {
        id : session.user.id
      },
      data : {
        needPasswordChange : false
      }
    })
  }

  const accessToken = tokenUtils.getAccessToken({
    userId: session.user.id,
    role: session.user.role,
    name: session.user.name,
    email: session.user.email,
    status: session.user.status,
    isDeleted: session.user.isDeleted,
    emailVerified: session.user.emailVerified,
  });

  const refreshToken = tokenUtils.getRefreshToken({
    userId: session.user.id,
    role: session.user.role,
    name: session.user.name,
    email: session.user.email,
    status: session.user.status,
    isDeleted: session.user.isDeleted,
    emailVerified: session.user.emailVerified,
  });

  return {
    ...result,
    accessToken,
    refreshToken
  }

}

const logoutUser = async (sessionToken : string) => {
  const result = await auth.api.signOut({
    headers : new Headers({
      Authorization : `Bearer ${sessionToken}`
    })
  })

  return result
}  


const verifyEmail = async (email : string, otp : string) => {

    const result = await auth.api.verifyEmailOTP({
        body:{
            email,
            otp,
        }
    })

    if(result.status && !result.user.emailVerified){
        await prisma.user.update({
            where : {
                email,
            },
            data : {
                emailVerified: true,
            }
        })
    }
}


const forgotPassword =  async (email : string) => {
  const isUserExist = await prisma.user.findUnique({
    where : {
      email
    }
  })

  if(!isUserExist){
    throw new AppError(status.NOT_FOUND, "User not found");
  }

  if(!isUserExist.emailVerified){
    throw new AppError(status.BAD_REQUEST, "Email not verified");
  }

  if(isUserExist.isDeleted || isUserExist.status === UserStatus.DELETED){
    throw new AppError(status.BAD_REQUEST, "User deleted");
  }

  await auth.api.requestPasswordResetEmailOTP({
    body : {
      email
    }
  })

}


const resetPassword = async (email : string, otp : string, newPassword : string) => {
  const isUserExist = await prisma.user.findUnique({
    where : {
      email
    }
  })

  if(!isUserExist){
    throw new AppError(status.NOT_FOUND, "User not found");
  }

  if(!isUserExist.emailVerified){
    throw new AppError(status.BAD_REQUEST, "Email not verified");
  }

  if(isUserExist.isDeleted || isUserExist.status === UserStatus.DELETED){
    throw new AppError(status.BAD_REQUEST, "User deleted");
  }

  await auth.api.resetPasswordEmailOTP({
    body : {
      email,
      otp,
      password : newPassword
    }
  })

  if(isUserExist.needPasswordChange){
    await prisma.user.update({
      where : {
        id : isUserExist.id
      },
      data : {
        needPasswordChange : false
      }
    })
  }

  await prisma.session.deleteMany({
    where : {
      userId : isUserExist.id
    }
  })
}





const googleLoginSuccess = async (session : Record<string, any>) =>{
    const isPatientExists = await prisma.patient.findUnique({
        where : {
            userId : session.user.id,
        }
    })

    if(!isPatientExists){
        await prisma.patient.create({
            data : {
                userId : session.user.id,
                name : session.user.name,
                email : session.user.email,
            }
        
        })
    }

    const accessToken = tokenUtils.getAccessToken({
        userId: session.user.id,
        role: session.user.role,
        name: session.user.name,
    });

    const refreshToken = tokenUtils.getRefreshToken({
        userId: session.user.id,
        role: session.user.role,
        name: session.user.name,
    });

    return {
        accessToken,
        refreshToken,
    }
}


export const AuthService = {
  registerPatient,
  LoginUser,
  getMe,
  getNewToken,
  changePassword,
  logoutUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
  googleLoginSuccess
};
