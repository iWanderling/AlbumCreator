import type { Request, Response } from "express";
import path from "path";
import { responseError } from "../utils/responseError.js";
import { db } from "../db/database.js";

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

export function deleteAlbumImages(req: any, res: Response) {
  const imageId: number = req.params.image_id;

  const deleteImageStatement = db.prepare(`
    DELETE FROM images
    WHERE image_id=?
    `);

  const data = deleteImageStatement.run(imageId);
  res.status(200).json({ status: "ok" });
}