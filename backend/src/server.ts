import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import { authRegister, authEnter, authMiddleware, authLogout, authLogin } from "./controllers/authController.js";
import { getProfile, setProfileUpdates, changeProfilePassword, downloadProfileAvatar, uploadProfileAvatar2 } from "./controllers/profileController.js";
import { createAlbum, showAlbums, deleteAlbum, editAlbum, saveAlbumChanges } from "./controllers/albumController.js";
import { getUserImage, getAlbumImage, deleteAlbumImages } from "./controllers/imageController.js";


import { showAlbum, showProfile, showUsers } from "./controllers/shareController.js";

import main from "./controllers/mainController.js";

const port = 5000;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://192.168.31.240:5173/",
  credentials: true
}));

// Auth
app.post("/api/login", authLogin);
app.post("/api/register", authRegister);
app.get("/api/auth", authMiddleware, authEnter);
app.get("/api/logout", authMiddleware, authLogout);

// Profile settings
app.get("/api/profile", authMiddleware, getProfile);
app.post("/api/settings/profile", authMiddleware, setProfileUpdates);
app.post("/api/settings/password", authMiddleware, changeProfilePassword);
app.get("/api/settings/avatar", authMiddleware, downloadProfileAvatar);
app.post("/api/settings/avatar", authMiddleware, uploadProfileAvatar2);

// Creating & managing albums
app.post("/api/albums/create", authMiddleware, createAlbum);
app.delete("/api/albums/delete", authMiddleware, deleteAlbum);
app.get("/api/albums/show", authMiddleware, showAlbums);

// Editing albums
app.get("/api/albums/edit/:album_id", authMiddleware, editAlbum);
app.post("/api/albums/edit/:album_id", authMiddleware, saveAlbumChanges);
app.delete("/api/albums/edit/:image_id", authMiddleware, deleteAlbumImages);

// Share albums & user profiles
app.get("/api/share/users", showUsers);
app.get("/api/share/albums/:album_id", showAlbum);
app.get("/api/share/profiles/:profile_id", showProfile);

// Get images (avatar / album)
app.get("/api/images/u/:source", getUserImage);
app.get("/api/images/a/:source", getAlbumImage);

// Starting a server
app.listen(port, () => main(port));
