import multer from "multer";
import path from "path";
import { db } from "../db/database.js";
import type { Response } from "express";

export function getProfile(req: any, res: Response) {
  const userId = req.user.userId;

  try {
    const stmt = db.prepare(`SELECT email, name, surname FROM users WHERE user_id = ?`);
    const data = stmt.get(userId);
    res.json(data);
  } catch {
    res.status(401).json();
  }
}

export function setProfileUpdates(req: any, res: Response) {
  const userId = req.user.userId;
  const data = req.body;

  const stmt = db.prepare(`
    UPDATE users
    SET email=?, name=?, surname=?
    WHERE user_id=?
    `);

  const _ = stmt.run(data.email, data.name, data.surname, userId);

  res.status(200).json({ success: "true" });
};

export function changeProfilePassword(req: any, res: Response) {
  const userId = req.user.userId;
  const data = req.body;

  const stmt1 = db.prepare(`
    SELECT password
    FROM users
    WHERE user_id=?
    `);

  const current: any = stmt1.get(userId);

  if (data.previous === current.password && data.new === data.submit) {
    const stmt = db.prepare(`
    UPDATE USERS
    SET password=?
    WHERE user_id=?
    `);

    const _ = stmt.run(data.submit, userId);
    res.status(200).json({ message: "changed" });
  }
  else {
    res.status(401).json({ message: "failed" });
  }
}

export const getProfileAvatar = (req: any, res: Response) => {
  const userId = req.user.userId;

  const stmt = db.prepare(`
    SELECT avatar
    FROM users
    WHERE user_id=? 
    `);

  const data: any = stmt.get(userId);
  const filepath = path.resolve(process.cwd(), "uploads");
  const filename = path.join(filepath, data.avatar);
  res.sendFile(filename);
}

export const downloadProfileAvatar = (req: any, res: Response) => {

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
  });

  const upload = multer({ storage }).single("image");

  upload(req, res, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Файл не выбран' });
    }

    const userId = req.user.userId;
    const filename = req.file.filename;

    const stmt = db.prepare(`
      UPDATE users
      SET avatar=?
      WHERE user_id=?
      `);

    const _ = stmt.run(filename, userId);

    res.json({ avatarSrc: filename });
  });
}
