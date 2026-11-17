<script setup lang="ts">
import debounce from "lodash/debounce.js";

const PARIS_CENTER = { lat: 48.866667, lng: 2.333333 };

const mapElement = ref<HTMLElement | null>(null);
// Clé refusée ou API indisponible : on affiche une alternative plutôt que l'erreur brute de Google
const mapUnavailable = ref(false);
let map: google.maps.Map | null = null;
let directionsService: google.maps.DirectionsService | null = null;
let directionsRenderer: google.maps.DirectionsRenderer | null = null;

const { booking }: any = useBooking();
const { load: loadGoogleMaps } = useGoogleMaps();
const { setSnackbar } = useSnackbar();

onMounted(async () => {
  (window as any).gm_authFailure = () => {
    mapUnavailable.value = true;
  };

  try {
    await loadGoogleMaps();
  } catch {
    mapUnavailable.value = true;
    setSnackbar({
      type: "error",
      show: true,
      description: "Impossible de charger la carte, veuillez réessayer plus tard.",
    });
    return;
  }

  initGoogleMap();
});

onBeforeUnmount(() => {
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
 * Efface l'itinéraire affiché sans recréer la carte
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

    // L'utilisateur a pu modifier les adresses pendant le calcul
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
    resetMap();
    setSnackbar({
      type: "error",
      show: true,
      description:
        "Aucun itinéraire trouvé entre ces deux adresses, veuillez les vérifier.",
    });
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
}

#map {
  display: block;
  width: 100%;
  height: calc(100svh - 80px);
  min-height: 480px;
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
  background:
    linear-gradient(90deg, rgba(22, 19, 15, 0.92) 0%, rgba(22, 19, 15, 0.7) 60%),
    url("/_ipx/w_1920&f_webp&q_80/images/reviews/banner.webp") center / cover;
  color: #fff;

  .v-icon {
    color: var(--color-accent);
  }
}

.map-fallback__title {
  max-width: 22ch;
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.2;
}

.map-fallback__text {
  max-width: 44ch;
  color: var(--color-text-inverse-muted);
}

@media (min-width: 1024px) {
  .map-fallback {
    padding-right: 560px;
  }
}
</style>
