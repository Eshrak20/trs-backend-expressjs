import { Router } from "express";
import { AboutControllers } from "./about.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createAboutZodSchema, updateAboutZodSchema } from "./about.validation";

const router = Router();

router.post("/", validateRequest(createAboutZodSchema), AboutControllers.createAbout);
router.get("/", AboutControllers.getAbout);
router.patch("/:id", validateRequest(updateAboutZodSchema), AboutControllers.updateAbout);
router.delete("/:id", AboutControllers.deleteAbout);

export const AboutRoutes = router;
