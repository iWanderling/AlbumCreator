import path from "path";
import type { Request, Response } from "express";
import { responseError } from "../utils/responseError.js";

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
