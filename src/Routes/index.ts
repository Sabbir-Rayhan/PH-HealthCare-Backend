import {Router} from 'express';
import { SpecialityRoutes } from '../app/module/speciality/speciality.router';

const router = Router();

router.use('/specialities', SpecialityRoutes)

export const IndexRoutes = router