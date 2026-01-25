import { Router } from "express";
import { OurPartnerControllers } from "./ourPartner.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createOurPartnerZodSchema, updateOurPartnerZodSchema } from "./ourPartner.validation";

const router = Router();

router.post("/", validateRequest(createOurPartnerZodSchema), OurPartnerControllers.createPartner);
router.get("/", OurPartnerControllers.getAllPartners);
router.get("/:id", OurPartnerControllers.getSinglePartner);
router.patch("/:id", validateRequest(updateOurPartnerZodSchema), OurPartnerControllers.updatePartner);
router.delete("/:id", OurPartnerControllers.deletePartner);

export const OurPartnerRoutes = router;
