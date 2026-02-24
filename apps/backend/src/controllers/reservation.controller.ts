import { randomUUID } from "crypto";
import { Request, Response } from "express";
import { z } from "zod";
import { reservationService } from "../services/reservation.service";

const createReservationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  guests: z.number().int().positive(),
  datetime: z.string().min(8)
});

export function listReservationsController(_req: Request, res: Response) {
  return res.status(200).json({ data: reservationService.list() });
}

export function createReservationController(req: Request, res: Response) {
  const parsed = createReservationSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid reservation payload", details: parsed.error.flatten() });
  }

  const created = reservationService.create({
    id: randomUUID(),
    ...parsed.data
  });

  return res.status(201).json({ data: created });
}
