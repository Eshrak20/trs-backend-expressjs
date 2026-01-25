import { Router } from "express";
import { NewsControllers } from "./news.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createNewsZodSchema, updateNewsZodSchema } from "./news.validation";


const router = Router();

router.post(
  "/",
  validateRequest(createNewsZodSchema),
  NewsControllers.createNews
);

router.get("/", NewsControllers.getAllNews);
router.get("/:id", NewsControllers.getSingleNews);

router.patch(
  "/:id",
  validateRequest(updateNewsZodSchema),
  NewsControllers.updateNews
);

router.delete("/:id", NewsControllers.deleteNews);

export const NewsRoutes = router;
