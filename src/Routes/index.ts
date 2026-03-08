import {Router} from 'express';
import { AuthRoutes } from '../app/module/auth/auth.route';
import { UserRoutes } from '../app/module/user/user.router';
import { DoctorRouter } from '../app/module/doctor/doctor.route';
import { AdminRoutes } from '../app/module/admin/admin.route';
import { scheduleRoutes } from '../app/module/schedule/schedule.route';
import { DoctorScheduleRoutes } from '../app/module/doctorSchedule/doctorSchedule.route';
import { AppointmentRoutes } from '../app/module/appointment/appointment.route';
import { SpecialtyRoutes } from '../app/module/speciality/speciality.route';
import { PrescriptionRoutes } from '../app/module/prescription/prescription.route';
import { ReviewRoutes } from '../app/module/review/review.route';
import { StatsRoutes } from '../app/module/stats/stats.route';
import { PaymentRoutes } from '../app/module/payment/payment.route';

const router = Router();

router.use('/specialities',SpecialtyRoutes)
router.use('/auth',AuthRoutes)
router.use('/users',UserRoutes)
router.use('/doctors',DoctorRouter)
router.use('/admins',AdminRoutes)
router.use("/schedules", scheduleRoutes)
router.use("/doctor-schedules", DoctorScheduleRoutes)
router.use("/appointments", AppointmentRoutes)
router.use("/prescriptions", PrescriptionRoutes)
router.use("/reviews", ReviewRoutes)
router.use("/stats", StatsRoutes)
router.use("/payments", PaymentRoutes)

export const IndexRoutes = router