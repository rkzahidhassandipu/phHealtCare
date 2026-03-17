import { Router } from "express";
import { specialtyController } from "./specialty.controller";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { multerUpload } from "../../../config/multer.config";
import { validateRequest } from "../../middleware/validateRequest";
import { SpecialtyValidation } from "./specialty.validation";

const router = Router();

router.post("/", multerUpload.single("file"), validateRequest(SpecialtyValidation.createSpecialtyZodSchema), specialtyController.createSpecialty)
router.get("/", specialtyController.getAllSpecialties)
router.delete("/:id", specialtyController.deleteSpecialty)

export const specialtyRouters = router;