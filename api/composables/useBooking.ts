import { type Booking, type BookingIssue } from "../models/Booking";

export const useBooking = () => {
  const booking = useState<Booking>("booking", () => {
    return {
      type: "distance",
      race_date: null,
      race_time: null,
      departure: null,
      arrival: null,
      ticket_number: null,
      round_trip: false,
      return_race_date: null,
      return_race_time: null,
      return_ticket_number: null,
    };
  });

  // Problème empêchant l'estimation en ligne (carte indisponible, itinéraire introuvable, hors zone…) :
  // le formulaire propose alors de réserver par téléphone
  const bookingIssue = useState<BookingIssue | null>("booking-issue", () => null);

  return {
    booking,
    bookingIssue,
  };
};
