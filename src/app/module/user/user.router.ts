import { NextFunction, Router, Response, Request } from "express";
import { UserController } from "./user.controller";
import * as z from "zod";
import { Gender, Role } from "../../../generated/prisma/enums";
import { validateRequest } from "../../middleware/validateRequest";
import { createDoctorZodSchema } from "./user.validation";
import { checkAuth } from "../../middleware/checkAuth";
// import validateRequest from '../../middleware/validateRequest';
// import { createDoctorSchema } from './user.validation';

// const validateRequest = (zodObject : z.ZodObject) => {
//     return (req : Request,res: Response,  next : NextFunction) => {
//         const parsedResult = zodObject.safeParse(req.body);
//         if(!parsedResult.success){
//             next(parsedResult.error);
//         }

//         req.body = parsedResult.data;
//         next();
//     }
// }

const router = Router();

router.post(
  "/create-doctor",

  //     (req : Request,res: Response,  next : NextFunction)=>{
  //     const parsedResult= createDoctorSchema.safeParse(req.body);
  //     if(!parsedResult.success){
  //         next(parsedResult.error);
  //     }

  //     req.body = parsedResult.data;
  //     next();
  // },

  validateRequest(createDoctorZodSchema),
  UserController.createDoctor,
);

router.post(
  "/create-admin",
  checkAuth(Role.SUPERADMIN, Role.ADMIN),
  UserController.createAdmin,
);

// router.post("/create-admin", UserController.createDoctor);
// router.post("/create-superadmin", UserController.createDoctor);

export const UserRoutes = router;
