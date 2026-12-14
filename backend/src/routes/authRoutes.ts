import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  authRegister,
  authEnter,
  authLogout,
  authLogin
} from "../controllers/authController.js";

export const authRoutes = Router();

authRoutes.get("/", authMiddleware, authEnter);
authRoutes.get("/logout", authMiddleware, authLogout);
authRoutes.post("/login", authLogin);
authRoutes.post("/register", authRegister);
