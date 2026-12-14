import { JWT_KEY } from "../env/env.js";
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { responseError } from "../utils/responseError.js";

export function authCreateSessionCookie(res: Response, userId: number) {
  const token = jwt.sign({ userId }, JWT_KEY, { expiresIn: '24h' });

  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  });
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies.accessToken;
  if (!token) return responseError(res, 401, "Нет доступа!");
  try {
    const decoded = jwt.verify(token, JWT_KEY);
    if (typeof decoded === "object" && decoded !== null && "userId" in decoded) {
      req.user = { userId: String(decoded.userId) };
      return next();
    }
    return responseError(res, 401, "Нет доступа!");
  } catch {
    return responseError(res, 401, "Нет доступа!");
  }
}