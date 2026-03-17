import { Router } from "express";
import { DoctorController } from "./doctor.controller";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();
router.get("/", DoctorController.getAllDoctors);

router.get("/:id", DoctorController.getDoctorById)

router.patch("/:id", DoctorController.updateDoctor)

router.delete("/:id", DoctorController.deleteDoctor)

// router.delete("/:id", DoctorController.)
export const DoctorRouter = router;