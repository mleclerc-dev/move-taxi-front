export type Booking = {
  type: "distance" | "duration";
  race_date: string | null;
  race_time: string | null;
  departure: string | null;
  arrival?: string | null;
  ticket_number?: string | null;
  race_duration?: string | null;
  estimation?: any;
  // Distance en mètres, calculée par l'itinéraire Google
  distance?: number | null;
  // Aller-retour (trajets uniquement) : le retour reprend l'itinéraire en sens inverse
  round_trip?: boolean;
  return_race_date?: string | null;
  return_race_time?: string | null;
  return_ticket_number?: string | null;
};

export type BookingIssue =
  | "maps_unavailable" // carte / calcul d'itinéraire indisponible
  | "no_route" // aucun itinéraire entre les deux adresses
  | "out_of_area" // trajet hors de la zone de réservation en ligne
  | "estimation_failed"; // erreur inattendue lors du calcul du tarif
