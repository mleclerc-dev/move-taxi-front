import { type Booking } from "../models/Booking";

export const useBooking = () => {
  const booking = useState<Booking>("booking", () => {
    return {
      type: "distance",
      race_date: null,
      race_time: null,
      departure: null,
      arrival: null,
      ticket_number: null,
    };
  });

  return {
    booking,
  };
};
