import { Router } from "express";
import { UserControllers } from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import {
  createUserZodSchema,
  updateUserZodSchema,
} from "./user.validation";

const router = Router();
router.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserControllers.createUser
);
router.get(
  "/my-profile",
  UserControllers.myProfile
);
router.patch(
  "/update-profile",
  validateRequest(updateUserZodSchema),
  UserControllers.updateProfile
);

export const UserRoutes = router;
