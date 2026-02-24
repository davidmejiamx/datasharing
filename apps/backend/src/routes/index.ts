import { Router } from "express";
import { healthController } from "../controllers/health.controller";
import { createReservationController, listReservationsController } from "../controllers/reservation.controller";

export const router = Router();

router.get("/health", healthController);
router.get("/reservations", listReservationsController);
router.post("/reservations", createReservationController);
