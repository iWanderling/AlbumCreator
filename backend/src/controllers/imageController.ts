import path from "path";
import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";
import { deleteImageById } from "../repositories/albumRepository.js";
import { responseSuccess } from "../utils/responseSuccess.js";

export function getUserImage(req: Request, res: Response) {
  const source: any = req.params.source;

  if (!source) responseError(res, 400, "Имя файла не указано!");

  const basename = path.basename(source);
  const pathDir = path.resolve(process.cwd(), "uploads");
  const fullPath = path.join(pathDir, basename);
  res.sendFile(fullPath);
}

export function getAlbumImage(req: Request, res: Response) {
  const source: any = req.params.source;

  if (!source) responseError(res, 400, "Имя файла не указано!");

  const basename = path.basename(source);
  const pathDir = path.resolve(process.cwd(), "uploads");
  const fullPath = path.join(pathDir, basename);
  res.sendFile(fullPath);
}

export function deleteAlbumImages(req: Request, res: Response) {
  try {
    const imageId = req.params.image_id;
    deleteImageById(Number(imageId));
    responseSuccess(res, 200, "Изображение удалено");
  } catch (error) {
    responseError(res, 400, "Не удалось удалить изображение");
  }
}