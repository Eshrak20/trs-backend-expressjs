import { Router } from "express";
import { OurLocationControllers } from "./ourLocation.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createOurLocationZodSchema, updateOurLocationZodSchema } from "./ourLocation.validation";


const router = Router();

router.post(
  "/",
  validateRequest(createOurLocationZodSchema),
  OurLocationControllers.createLocation
);

router.get("/", OurLocationControllers.getAllLocations);
router.get("/:id", OurLocationControllers.getSingleLocation);

router.patch(
  "/:id",
  validateRequest(updateOurLocationZodSchema),
  OurLocationControllers.updateLocation
);

router.delete("/:id", OurLocationControllers.deleteLocation);

export const OurLocationRoutes = router;
