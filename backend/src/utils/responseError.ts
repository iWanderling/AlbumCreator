import type { Response } from "express";

export function responseError(res: Response, status: number, message: string) {
  return res.status(status).json({ error: message });
}