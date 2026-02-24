import { Request, Response } from "express";

export function healthController(_req: Request, res: Response) {
  return res.status(200).json({ status: "ok", service: "restaurant-backend" });
}
