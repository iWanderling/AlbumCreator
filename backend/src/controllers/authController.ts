import type { Request, Response, NextFunction } from "express";
import db from "../db/database.js";
import jwt from "jsonwebtoken";
import { JWT_KEY } from "../env/env.js";
import multer from "multer";
import path from "path";

export function authMiddleware(req: any, res: Response, next: NextFunction) {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json({ message: "Нет доступа" });
  try {
    req.user = jwt.verify(token, JWT_KEY);
    next();
  } catch {
    res.status(401).json({ message: "Неправильный токен" });
  }
}

export function authLogout(req: Request, res: Response) {
  res.clearCookie("accessToken", {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });

  return res.status(200).json({ success: true });
}

export function register(req: Request, res: Response) {
  const { email, password, name } = req.body;
  try {

    const checkStmt = db.prepare(`
      SELECT user_id
      FROM users
      WHERE email=?
      `);
    const data: any = checkStmt.get(email);
    if (data && data.user_id) res.status(400).json({ message: "Пользователь уже существует!" });

    const stmt = db.prepare(`
    INSERT INTO users (email, password, name, surname, avatar)
    VALUES (?, ?, ?, ?, ?)
    `);
    const _ = stmt.run(email, password, name, null, null);
    res.status(201).json({
      email: email
    })
  }
  catch (error) {
    res.status(400).json({ error });
  }
}

export function authLogin(req: Request, res: Response) {
  res.status(200).json();
}

export function login(req: Request, res: Response) {
  const { login: email, password } = req.body;

  try {
    const stmt = db.prepare(`SELECT user_id, password FROM users WHERE email = ?`);
    const account: any = stmt.get(email);
    if (account && password === account.password) {
      const token = jwt.sign({ userId: account.user_id }, JWT_KEY, { expiresIn: '24h' });

      res.cookie('accessToken', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
      });

      res.status(200).json(
        { passed: true }
      );
    }
    else {
      res.status(200).json(
        { passed: false }
      )
    }
  }

  catch (error) {
    res.status(400).json({
      error
    });
  }
}

export function authProfile(req: any, res: Response) {
  const userId = req.user.userId;

  try {
    const stmt = db.prepare(`SELECT email, name, surname FROM users WHERE user_id = ?`);
    const data = stmt.get(userId);
    res.json(data);
  } catch {
    res.status(401).json();
  }

}

export function authSettings(req: any, res: Response) {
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

export function authChangePassword(req: any, res: Response) {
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

export const authGetAvatar = (req: any, res: Response) => {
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

export const authDownloadAvatar = (req: any, res: Response) => {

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
