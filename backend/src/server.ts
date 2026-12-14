import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { ORIGIN, PORT } from "./env/env.js";
import * as routes from "./routes/index.js";
import { main } from "./controllers/mainController.js";

const corsValues = {
  origin: ORIGIN,
  credentials: true
};

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsValues));

app.use("/api/auth", routes.authRoutes);
app.use("/api/profile", routes.profileRoutes);
app.use("/api/albums", routes.albumRoutes);
app.use("/api/share", routes.shareRoutes);
app.use("/api/images", routes.imageRoutes);

app.listen(PORT, () => main(PORT));
