import { Router } from "express";
import { SettingsControllers } from "./settings.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createSettingsZodSchema, updateSettingsZodSchema } from "./settings.validation";


const router = Router();

router.post(
  "/",
  validateRequest(createSettingsZodSchema),
  SettingsControllers.createSettings
);

router.get("/", SettingsControllers.getSettings);

router.patch(
  "/:id",
  validateRequest(updateSettingsZodSchema),
  SettingsControllers.updateSettings
);

export const SettingsRoutes = router;
