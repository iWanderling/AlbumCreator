import type { Response } from "express";

export function responseSuccess(res: Response, status: number, message: string, optional: Object = {}) {
  return res.status(status).json({ message, ...optional });
}