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
};

export type BookingIssue =
  | "maps_consent" // Google Maps pas (encore) autorisé dans le bandeau cookies
  | "maps_unavailable" // carte / calcul d'itinéraire indisponible
  | "no_route" // aucun itinéraire entre les deux adresses
  | "out_of_area" // trajet hors de la zone de réservation en ligne
  | "estimation_failed"; // erreur inattendue lors du calcul du tarif
