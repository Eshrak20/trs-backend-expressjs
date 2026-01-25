import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { createHomeMiniAboutZodSchema, updateHomeMiniAboutZodSchema } from "./HomeMiniAbout.validation";
import { HomeMiniAboutControllers } from "./HomeMiniAbout.controller";


const router = Router();

router.post(
  "/",
  validateRequest(createHomeMiniAboutZodSchema),
  HomeMiniAboutControllers.createHomeMiniAbout
);

router.get("/", HomeMiniAboutControllers.getHomeMiniAbout);

router.patch(
  "/:id",
  validateRequest(updateHomeMiniAboutZodSchema),
  HomeMiniAboutControllers.updateHomeMiniAbout
);

export const HomeMiniAboutRoutes = router;
