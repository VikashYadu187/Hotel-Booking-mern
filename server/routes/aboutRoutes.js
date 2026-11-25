import express from "express";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";
import { getAbout, updateAbout } from "../controllers/aboutController.js";

const aboutRouter = express.Router();

aboutRouter.get("/", getAbout);
aboutRouter.put("/", protect, requireAdmin, updateAbout);

export default aboutRouter;
