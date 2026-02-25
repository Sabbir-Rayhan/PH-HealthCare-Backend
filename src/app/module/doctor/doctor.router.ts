import { Router } from "express";
import { DoctorController } from "./doctor.controller";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { validateRequest } from "../../middleware/validateRequest";
import { updateDoctorZodSchema } from "./doctor.validation";

const router = Router();

router.get('/',DoctorController.getAllDoctors);

router.get('/:id',DoctorController.getDoctorById);

router.patch("/:id",
    checkAuth(Role.ADMIN, Role.SUPERADMIN),
    validateRequest(updateDoctorZodSchema), DoctorController.updateDoctor);

router.delete("/:id",
    checkAuth(Role.ADMIN, Role.SUPERADMIN),
    DoctorController.deleteDoctor);

export const DoctorRouter = router;