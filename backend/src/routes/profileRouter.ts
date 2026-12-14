import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  getProfile,
  setProfileUpdates,
  changeProfilePassword,
  downloadProfileAvatar,
  uploadProfileAvatar2
} from "../controllers/profileController.js";

export const profileRoutes = Router();
profileRoutes.use(authMiddleware);

profileRoutes.get("/", getProfile);
profileRoutes.get("/avatar", downloadProfileAvatar);
profileRoutes.post("/avatar", uploadProfileAvatar2);
profileRoutes.post("/settings", setProfileUpdates);
profileRoutes.post("/settings/password", changeProfilePassword);
