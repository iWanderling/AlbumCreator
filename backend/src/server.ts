import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import { register, login, authMiddleware, authProfile, authSettings, authChangePassword, authDownloadAvatar, authGetAvatar } from "./controllers/authController.js"
import { createAlbum, showAlbums, getAlbumImage } from "./controllers/albumController.js";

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
app.post("/api/login", login);
app.post("/api/register", register);

// Profile settings
app.get("/api/profile", authMiddleware, authProfile);
app.post("/api/settings/profile", authMiddleware, authSettings);
app.post("/api/settings/password", authMiddleware, authChangePassword);
app.get("/api/settings/avatar", authMiddleware, authGetAvatar);
app.post("/api/settings/avatar", authMiddleware, authDownloadAvatar);

// Creating & editing albums
app.post("/api/albums/create", authMiddleware, createAlbum);
app.get("/api/albums/show", authMiddleware, showAlbums);

// Get images (avatar / album)
// app.get("/api/image/u", getUserImage);
app.get("/api/images/a/:source", getAlbumImage);

// Starting a server
app.listen(port, () => main(port));
