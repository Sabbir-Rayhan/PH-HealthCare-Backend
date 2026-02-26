import { NextFunction, Router, Request, Response } from "express";
import { SpecialityController } from "./speciality.controller";
import { CookieUtils } from "../../utils/cookie";
import { tokenUtils } from "../../utils/token";
import { jwtUtils } from "../../utils/jwt";
import { envVars } from "../../config/env";
import AppError from "../../errorHelpers/AppError";
import status from "http-status";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { multerUpload } from "../../config/multer.config";
import { validateRequest } from "../../middleware/validateRequest";
import { SpecialtyValidation } from "./specialty.validation";

const router = Router();

router.post(
  "/",
  multerUpload.single("file"),
  validateRequest(SpecialtyValidation.createSpecialtyZodSchema),
  SpecialityController.createSpeciality,
);
router.get("/", SpecialityController.getAllSpeciality);

export const SpecialityRoutes = router;
