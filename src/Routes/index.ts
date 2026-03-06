import {Router} from 'express';
import { AuthRoutes } from '../app/module/auth/auth.route';
import { UserRoutes } from '../app/module/user/user.router';
import { DoctorRouter } from '../app/module/doctor/doctor.router';
import { AdminRoutes } from '../app/module/admin/admin.router';
import { scheduleRoutes } from '../app/module/schedule/schedule.router';
import { DoctorScheduleRoutes } from '../app/module/doctorSchedule/doctorSchedule.route';
import { AppointmentRoutes } from '../app/module/appointment/appointment.route';
import { SpecialtyRoutes } from '../app/module/speciality/speciality.router';

const router = Router();

router.use('/specialities',SpecialtyRoutes)
router.use('/auth',AuthRoutes)
router.use('/users',UserRoutes)
router.use('/doctors',DoctorRouter)
router.use('/admins',AdminRoutes)
router.use("/schedules", scheduleRoutes)
router.use("/doctor-schedules", DoctorScheduleRoutes)
router.use("/appointments", AppointmentRoutes)

export const IndexRoutes = router