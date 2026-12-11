import multer from "multer";
import path from "path";
import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";

interface ProfileRequest extends Request {
  user: { userId: string }
}

export function uploadImage(req: ProfileRequest, res: Response, script: Function) {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
  });

  const upload = multer({ storage }).single("image");

  upload(req, res, (err) => {
    if (err) return responseError(res, 500, "Не удалось загрузить изображение");
    if (!req.file) return responseError(res, 400, "Файл не выбран");
    script()
  });
};