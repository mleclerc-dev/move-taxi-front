<script setup lang="ts">
import debounce from "lodash/debounce.js";

const PARIS_CENTER = { lat: 48.866667, lng: 2.333333 };

const mapElement = ref<HTMLElement | null>(null);
// Clé refusée ou API indisponible : on affiche une alternative plutôt que l’erreur brute de Google
const mapUnavailable = ref(false);
let map: google.maps.Map | null = null;
let directionsService: google.maps.DirectionsService | null = null;
let directionsRenderer: google.maps.DirectionsRenderer | null = null;

const { booking, bookingIssue }: any = useBooking();
const { load: loadGoogleMaps, mapsAllowed } = useGoogleMaps();

const startMap = async (): Promise<void> => {
  // Clé refusée par Google : sans carte, pas de calcul d’itinéraire ni de tarif en ligne
  (window as any).gm_authFailure = () => {
    mapUnavailable.value = true;
    bookingIssue.value = "maps_unavailable";
  };

  try {
    await loadGoogleMaps();
  } catch (error) {
    if (error instanceof MapsConsentError) {
      // Le formulaire propose d’autoriser Google Maps (ou d’appeler) ; la carte démarre dès l’accord
      bookingIssue.value = "maps_consent";
      return;
    }

    mapUnavailable.value = true;
    bookingIssue.value = "maps_unavailable";
    return;
  }

  if (bookingIssue.value === "maps_consent") {
    bookingIssue.value = null;
  }

  initGoogleMap();
};

watch(mapsAllowed, (allowed) => {
  if (allowed && started && !map) {
    startMap();
  }
});

// La carte (script Google lourd) n’est utile qu’avec un itinéraire : elle est chargée à la première
// interaction, ou immédiatement si des adresses sont déjà saisies (arrivée depuis l’accueil).
// Le premier affichage de la page n’attend donc plus Google (LCP).
const INTERACTION_EVENTS = ["pointerdown", "keydown", "focusin"] as const;
let started = false;

const startOnce = (): void => {
  if (started) return;
  started = true;
  INTERACTION_EVENTS.forEach((type) => window.removeEventListener(type, startOnce));
  startMap();
};

onMounted(() => {
  if (booking.value.departure || booking.value.arrival) {
    startOnce();
    return;
  }

  INTERACTION_EVENTS.forEach((type) => window.addEventListener(type, startOnce, { passive: true }));
});

onBeforeUnmount(() => {
  INTERACTION_EVENTS.forEach((type) => window.removeEventListener(type, startOnce));
  calculateAndDisplayRoute.cancel();
  directionsRenderer?.setMap(null);
  map = null;
});

/**
 * Init google map (une seule instance par composant)
 * with directions service
 *
 * @return {void}
 */
const initGoogleMap = (): void => {
  if (!mapElement.value) {
    return;
  }

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer({
    polylineOptions: {
      strokeColor: "#571019",
      strokeWeight: 5,
    },
  });

  map = new google.maps.Map(mapElement.value, {
    zoom: 12,
    center: PARIS_CENTER,
    disableDefaultUI: true,
  });

  directionsRenderer.setMap(map);

  if (booking.value.departure && booking.value.arrival) {
    calculateAndDisplayRoute();
  }
};

/**
 * Efface l’itinéraire affiché sans recréer la carte
 *
 * @return {void}
 */
const resetMap = (): void => {
  calculateAndDisplayRoute.cancel();

  if (!map || !directionsRenderer) {
    return;
  }

  directionsRenderer.set("directions", null);
  map.setCenter(PARIS_CENTER);
  map.setZoom(12);
};

/**
 * Calculate direction path
 * and estimate distance / duration
 *
 * @return {Promise<void>}
 */
const calculateAndDisplayRoute = debounce(async (): Promise<void> => {
  const departure: null | string = booking.value?.departure;
  const arrival: null | string = booking.value?.arrival;

  if (!departure || !arrival || !directionsService || !directionsRenderer) {
    return;
  }

  try {
    const response = await directionsService.route({
      origin: { query: departure },
      destination: { query: arrival },
      travelMode: google.maps.TravelMode.DRIVING,
    });

    // L’utilisateur a pu modifier les adresses pendant le calcul
    if (
      departure !== booking.value?.departure ||
      arrival !== booking.value?.arrival
    ) {
      return;
    }

    directionsRenderer.setDirections(response);

    const [route] = response.routes;
    const [leg] = route?.legs ?? [];

    if (!leg) {
      return;
    }

    const { steps, ...directionResponse } = leg;
    booking.value.estimation = directionResponse;
    booking.value.distance = directionResponse.distance?.value;
  } catch {
    // Le formulaire affiche une aide (vérifier les adresses ou appeler) plutôt qu’une notification éphémère
    resetMap();
    bookingIssue.value = "no_route";
  }
}, 300);

watch(
  () => [booking.value?.departure, booking.value?.arrival],
  ([departure, arrival], [oldDeparture, oldArrival]) => {
    if (departure === oldDeparture && arrival === oldArrival) {
      return;
    }

    booking.value.estimation = null;
    booking.value.distance = null;

    if (bookingIssue.value === "no_route" || bookingIssue.value === "out_of_area") {
      bookingIssue.value = null;
    }

    if (!departure || !arrival) {
      resetMap();
    } else {
      calculateAndDisplayRoute();
    }
  }
);

watch(
  () => booking.value.type,
  () => {
    booking.value.estimation = null;
    booking.value.departure = null;
    booking.value.arrival = null;
    booking.value.distance = null;
    resetMap();
  }
);
</script>

<template>
  <div class="map-wrapper">
    <div id="map" ref="mapElement"></div>
    <div v-if="mapUnavailable" class="map-fallback">
      <v-icon icon="mdi-map-marker-off-outline" size="40" aria-hidden="true" />
      <p class="map-fallback__title">La carte est momentanément indisponible</p>
      <p class="map-fallback__text">Réservez directement par téléphone, nous vous répondons du lundi au samedi de 7h00 à 20h00.</p>
      <v-btn href="tel:+33681937825" class="btn btn-primary" flat prepend-icon="mdi-phone-outline">06 81 93 78 25</v-btn>
    </div>
  </div>
</template>

<style>
.map-wrapper {
  position: relative;
  height: 100%;
}

/* Au moins la hauteur de l'écran ; plus si le formulaire de réservation superposé est plus haut */
#map {
  display: block;
  width: 100%;
  height: 100%;
  min-height: max(480px, calc(100svh - 80px));
  /* Avant le chargement de Google : trame de points discrète (plan de ville) */
  background-color: var(--color-cream);
  background-image: radial-gradient(rgba(87, 16, 25, 0.12) 1px, transparent 1.5px);
  background-size: 22px 22px;
}

.map-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 12px;
  padding: var(--space-4) max(16px, calc((100vw - 1200px) / 2));
  /* Repli clair : un « plan » en trame de points, cohérent avec le reste du site */
  background-color: var(--color-cream);
  background-image: radial-gradient(circle, rgba(87, 16, 25, 0.16) 1.2px, transparent 1.6px);
  background-size: 22px 22px;
  background-repeat: repeat;
  color: var(--color-text);

  > .v-icon {
    color: var(--color-brand);
  }
}

.map-fallback__title {
  max-width: 22ch;
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.2;
}

.map-fallback__text {
  max-width: 44ch;
  color: var(--color-text-muted);
}

@media (min-width: 1024px) {
  .map-fallback {
    padding-right: 560px;
  }
}
</style>
