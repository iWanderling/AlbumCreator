import { Router } from "express";
import { getUserImage, getAlbumImage } from "../controllers/imageController.js";

export const imageRoutes = Router();

imageRoutes.get("/u/:source", getUserImage);
imageRoutes.get("/a/:source", getAlbumImage);