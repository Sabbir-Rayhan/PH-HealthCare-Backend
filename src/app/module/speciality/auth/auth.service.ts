import { UserStatus } from "../../../../generated/prisma/enums"
import { auth } from "../../../lib/auth"
import { prisma } from "../../../lib/prisma"


interface IRegisterPatient {
    name : string,
    email : string,
    password : string
}

interface ILoginUser {
    email : string,
    password : string
}

const registerPatient = async (payload : IRegisterPatient) => {
    const {name,email,password} = payload

    const data = await auth.api.signUpEmail({
        body : {
            name,
            email,
            password,
        }
    })

    if(!data.user){
        throw Error("User not created")
    }

    // const patient = await prisma.$transaction(async (tx) => {
        
    // })

    return data
}


const LoginUser = async (payload : ILoginUser) => {
    const {email,password} = payload

    const data = await auth.api.signInEmail({
        body : {
            email,
            password
        }
    })

    if(data.user.status === UserStatus.BLOCKED){
        throw Error("User blocked")
    }

    if(data.user.isDeleted || data.user.status === UserStatus.DELETED){
        throw Error("User deleted")
    }

    return data
}

export const AuthService = {
    registerPatient,
    LoginUser
}