import {Router} from 'express';
import { SpecialityRoutes } from '../app/module/speciality/speciality.router';
import { AuthRoutes } from '../app/module/speciality/auth/auth.router';

const router = Router();

router.use('/specialities', SpecialityRoutes)
router.use('/auth',AuthRoutes)

export const IndexRoutes = router