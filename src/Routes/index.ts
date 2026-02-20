import {Router} from 'express';
import { SpecialityRoutes } from '../app/module/speciality/speciality.router';
import { AuthRoutes } from '../app/module/auth/auth.router';
import { UserRoutes } from '../app/module/user/user.router';
import { DoctorRouter } from '../app/module/doctor/doctor.router';

const router = Router();

router.use('/specialities', SpecialityRoutes)
router.use('/auth',AuthRoutes)
router.use('/users',UserRoutes)
router.use('/doctors',DoctorRouter)

export const IndexRoutes = router