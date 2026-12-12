import multer from "multer";
import path from "path";
import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";

interface ProfileRequest extends Request {
  user: { userId: string }
}

function Storage() {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    }
  });

  return storage;
}

export function uploadImage(req: ProfileRequest, res: Response, script: Function) {
  const storage = Storage();
  const upload = multer({ storage }).single("image");

  upload(req, res, (err) => {
    if (err) return responseError(res, 500, "Не удалось загрузить изображение");
    if (!req.file) return responseError(res, 400, "Файл не выбран");
    script()
  });
};

export function uploadImages(req: ProfileRequest, res: Response, script: Function) {
  const storage = Storage();
  const upload = multer({ storage }).array("images", 100);

  upload(req, res, (err) => {
    if (err) return responseError(res, 500, "Не удалось загрузить изображение");
    if (!req.file) return responseError(res, 400, "Файл не выбран");
    script()
  });
}