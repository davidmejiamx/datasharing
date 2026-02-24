import { NextFunction, Request, Response } from "express";

export function errorHandler(error: Error, _req: Request, res: Response, _next: NextFunction) {
  return res.status(500).json({ error: "Internal server error", message: error.message });
}
