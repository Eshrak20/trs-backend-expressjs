import { Router } from "express";
import { FormSubmissionControllers } from "./formSubmission.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createFormSubmissionZodSchema } from "./formSubmission.validation";

const router = Router();

router.post(
  "/",
  validateRequest(createFormSubmissionZodSchema),
  FormSubmissionControllers.createFormSubmission
);

router.get("/", FormSubmissionControllers.getAllFormSubmissions);
router.get("/:id", FormSubmissionControllers.getSingleFormSubmission);
router.delete("/:id", FormSubmissionControllers.deleteFormSubmission);

export const FormSubmissionRoutes = router;
