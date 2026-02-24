import { Reservation } from "../models/reservation";

const reservations: Reservation[] = [];

export const reservationService = {
  list: () => reservations,
  create: (reservation: Reservation) => {
    reservations.push(reservation);
    return reservation;
  }
};
