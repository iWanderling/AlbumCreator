import { Router } from "express";
import { showAlbum, showProfile, showUsers } from "../controllers/shareController.js";

export const shareRoutes = Router();

shareRoutes.get("/users", showUsers);
shareRoutes.get("/albums/:album_id", showAlbum);
shareRoutes.get("/profiles/:profile_id", showProfile);