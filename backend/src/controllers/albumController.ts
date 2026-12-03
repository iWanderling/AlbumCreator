import type { Request, Response } from "express";
import db from "../db/database.js";
import multer from "multer";
import path from "path";
import crypto from "crypto";

function createErrorResponse(res: Response, status: number, message: string) {
  return res.status(status).json({ error: message });
}

export function createAlbum(req: any, res: Response) {

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    }
  });

  const upload = multer({ storage }).array("images", 100);
  upload(req, res, (err) => {
    if (err) return createErrorResponse(res, 500, err.message);
    if (!req.files) return createErrorResponse(res, 400, "Файл не выбран");

    const title = req.body.title;
    const files = req.files;
    const userId = req.user.userId;

    const createAlbumStatement = db.prepare(`
      INSERT INTO albums (title, user_id)
      VALUES (?, ?)
      `);
    let info = createAlbumStatement.run(title, userId);

    const albumId = info.lastInsertRowid;
    for (let i of files) {
      let addImageStatement = db.prepare(`
        INSERT INTO images (source, album_id)
        VALUES (?, ?)
        `);
      info = addImageStatement.run(i.filename, albumId);
    };

    res.status(200).json({ albumId });
  })
}