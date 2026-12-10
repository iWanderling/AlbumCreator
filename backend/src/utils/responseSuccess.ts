import type { Response } from "express";

export function responseSuccess(res: Response, status: number, message: string) {
  return res.status(status).json({ message });
}