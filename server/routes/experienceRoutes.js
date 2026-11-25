import express from "express";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
import {
  createExperience, deleteExperience, getAllExperiencesForAdmin, getExperience,
  getExperiences, getExperiencesByCategory, getFeaturedExperiences, updateExperience,
} from "../controllers/experienceController.js";

const experienceRouter = express.Router();

experienceRouter.get("/", getExperiences);
experienceRouter.get("/featured", getFeaturedExperiences);
experienceRouter.get("/category/:category", getExperiencesByCategory);
experienceRouter.get("/admin", protect, requireAdmin, getAllExperiencesForAdmin);
experienceRouter.get("/:idOrSlug", getExperience);
experienceRouter.post("/", protect, requireAdmin, createExperience);
experienceRouter.put("/:idOrSlug", protect, requireAdmin, updateExperience);
experienceRouter.delete("/:idOrSlug", protect, requireAdmin, deleteExperience);

export default experienceRouter;
