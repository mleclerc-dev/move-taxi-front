<script setup lang="ts">
import debounce from "lodash/debounce.js";

const PARIS_CENTER = { lat: 48.866667, lng: 2.333333 };

const mapElement = ref<HTMLElement | null>(null);
let map: google.maps.Map | null = null;
let directionsService: google.maps.DirectionsService | null = null;
let directionsRenderer: google.maps.DirectionsRenderer | null = null;

const { booking }: any = useBooking();
const { load: loadGoogleMaps } = useGoogleMaps();
const { setSnackbar } = useSnackbar();

onMounted(async () => {
  try {
    await loadGoogleMaps();
  } catch {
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
  <div id="map" ref="mapElement"></div>
</template>

<style>
#map {
  display: block;
  width: 100vw;
  height: calc(100vh - 80px);
}
</style>
