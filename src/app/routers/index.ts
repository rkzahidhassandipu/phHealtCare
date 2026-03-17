import { Router } from "express";
import { specialtyRouters } from "../module/specialty/specialty.route";
import { AuthRouter } from "../module/auth/auth.router";
import { UserRouter } from "../module/user/user.router";
import { DoctorRouter } from "../module/doctor/doctor.router";
import { AdminsRoutes } from "../module/admin/admin.router";
import { scheduleRoutes } from "../module/schedule/schedule.route";
import { DoctorScheduleRoutes } from "../module/doctorSchedule/doctorSchedule.route";
import { AppointmentRoutes } from "../module/appointment/appointment.route";
import { PatientRoutes } from "../module/patient/patient.router";

const router = Router();

router.use("/auth", AuthRouter)
router.use("/specialties", specialtyRouters)
router.use("/users", UserRouter)
router.use("/doctors", DoctorRouter)
router.use("/admin", AdminsRoutes)

router.use("/patients", PatientRoutes)
router.use("/schedules", scheduleRoutes)
router.use("/doctor-schedules", DoctorScheduleRoutes)
router.use("/appointments", AppointmentRoutes)
export const IndexRoutes = router;