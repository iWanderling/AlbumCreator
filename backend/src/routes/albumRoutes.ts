import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  createAlbum,
  showAlbums,
  deleteAlbum,
  editAlbum,
  saveAlbumChanges,
  deleteAlbumImages
} from "../controllers/albumController.js";

export const albumRoutes = Router();
albumRoutes.use(authMiddleware);

// Creating & managing albums
albumRoutes.post("/create", createAlbum);
albumRoutes.delete("/delete", deleteAlbum);
albumRoutes.get("/show", showAlbums);

// Editing albums
albumRoutes.get("/edit/:album_id", editAlbum);
albumRoutes.post("/edit/:album_id", saveAlbumChanges);
albumRoutes.delete("/edit/:image_id", deleteAlbumImages);
