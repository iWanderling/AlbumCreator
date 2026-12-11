import type { JwtPayload } from "jsonwebtoken";
import { JWT_KEY } from "../env/env.js";
import jwt from "jsonwebtoken";

import type { Request, Response, NextFunction } from "express";
import { responseError } from "../utils/responseError.js";

interface UserRequest extends Request {
  user?: string | JwtPayload
}

export function authCreateSessionCookie(res: Response, userId: number) {
  const token = jwt.sign({ userId }, JWT_KEY, { expiresIn: '24h' });

  res.cookie('accessToken', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  });
}

export function authMiddleware(req: UserRequest, res: Response, next: NextFunction) {
  const token = req.cookies.accessToken;
  if (!token) return responseError(res, 401, "Нет доступа!");
  try {
    req.user = jwt.verify(token, JWT_KEY);
    next();
  } catch {
    responseError(res, 401, "Нет доступа!");
  }
}