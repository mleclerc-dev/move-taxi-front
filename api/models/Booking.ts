export type Booking = {
  type: "distance" | "duration";
  race_date: string | null;
  race_time: string | null;
  departure: string | null;
  arrival?: string | null;
  ticket_number?: string | null;
  race_duration?: string | null;
  estimation?: any;
};
