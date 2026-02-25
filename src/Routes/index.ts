import {Router} from 'express';
import { SpecialityRoutes } from '../app/module/speciality/speciality.router';
import { AuthRoutes } from '../app/module/auth/auth.router';
import { UserRoutes } from '../app/module/user/user.router';
import { DoctorRouter } from '../app/module/doctor/doctor.router';
import { AdminRoutes } from '../app/module/admin/admin.router';

const router = Router();

router.use('/specialities',SpecialityRoutes)
router.use('/auth',AuthRoutes)
router.use('/users',UserRoutes)
router.use('/doctors',DoctorRouter)
router.use('/admins',AdminRoutes)

export const IndexRoutes = router