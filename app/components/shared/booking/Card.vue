<script setup lang="ts">
import debounce from "lodash/debounce.js";
import dayjs from "dayjs";
import VAddressAutocomplete from "@/components/shared/forms/VAddressAutocomplete.vue";
import BookingDateTimeFields from "@/components/shared/booking/DateTimeFields.vue";

const route = useRoute();
const router = useRouter();

const { booking, bookingIssue } = useBooking();
const { isAuthenticated } = useAuth();
const { prices } = usePrice();
const { storeOrder } = useOrder();
const { priceEstimation, returnPriceEstimation, priceDistanceEstimation, priceDurationEstimation } =
  usePriceEstimation();
const formErrors = ref<any>({});
const submitting = ref<boolean>(false);

const PHONE = { href: "tel:+33681937825", label: "06 81 93 78 25" };

// Aide affichée quand le tarif ne peut pas être calculé en ligne : toujours une solution (appeler)
const ISSUES = {
  maps_unavailable: {
    title: "Calcul d'itinéraire indisponible",
    text: "Nous ne pouvons pas calculer votre trajet en ligne pour le moment. Appelez-nous : nous vous donnons le tarif et réservons votre course.",
  },
  no_route: {
    title: "Itinéraire introuvable",
    text: "Vérifiez les deux adresses (en choisissant une suggestion de la liste) ou appelez-nous pour réserver.",
  },
  out_of_area: {
    title: "Trajet hors de notre zone en ligne",
    text: "La réservation en ligne couvre Paris et l'Île-de-France. Pour ce trajet, appelez-nous : nous vous proposons un devis personnalisé.",
  },
  estimation_failed: {
    title: "Le tarif n'a pas pu être calculé",
    text: "Réessayez dans un instant ou appelez-nous pour réserver directement.",
  },
} as const;

const issue = computed(() => (bookingIssue.value ? ISSUES[bookingIssue.value] : null));

const isRoundTrip = computed(() => booking.value.type === "distance" && !!booking.value.round_trip);

const formatDate = (date: unknown) => dayjs(date as string).format("YYYY-MM-DD");

// Le retour reprend l'itinéraire en sens inverse
const returnParams = () => {
  const estimation = booking.value.estimation ?? {};
  return {
    ...booking.value,
    departure: booking.value.arrival,
    arrival: booking.value.departure,
    race_date: formatDate(booking.value.return_race_date),
    race_time: booking.value.return_race_time,
    estimation: {
      ...estimation,
      start_location: estimation.end_location,
      end_location: estimation.start_location,
      start_address: estimation.end_address,
      end_address: estimation.start_address,
    },
  };
};

const formatEuros = (amount: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(amount);

const totalOf = (lines: any[]) => Number(lines.find((line) => line.libelle === "Total")?.amount ?? 0);

const roundTripTotal = computed(() =>
  formatEuros(totalOf(priceEstimation.value) + totalOf(returnPriceEstimation.value))
);

// Erreur d'API : hors zone → aide dédiée ; erreur de saisie → sous le champ ; autre → aide générique
const handleError = (error: any) => {
  if (error?.errors?.service_area) {
    bookingIssue.value = "out_of_area";
  } else if (error?.errors) {
    formErrors.value = error.errors;
  } else {
    bookingIssue.value = "estimation_failed";
  }
};

// Numéro de la dernière demande : une réponse plus ancienne arrivée en retard est ignorée
let estimationRequestId = 0;

const submit = async () => {
  const requestId = ++estimationRequestId;

  try {
    formErrors.value = {};
    if (bookingIssue.value === "out_of_area" || bookingIssue.value === "estimation_failed") {
      bookingIssue.value = null;
    }

    const params = { ...booking.value, race_date: formatDate(booking.value.race_date) };
    const withReturn = isRoundTrip.value && booking.value.return_race_date && booking.value.return_race_time;

    const [quote, returnQuote] = await Promise.all([
      booking.value.type == "distance" ? priceDistanceEstimation(params) : priceDurationEstimation(params),
      withReturn ? priceDistanceEstimation(returnParams()) : Promise.resolve([]),
    ]);

    if (requestId === estimationRequestId) {
      priceEstimation.value = quote;
      returnPriceEstimation.value = returnQuote;
    }
  } catch (error: any) {
    if (requestId === estimationRequestId) {
      priceEstimation.value = [];
      returnPriceEstimation.value = [];
      handleError(error);
    }
  }
};

// Réservation possible quand le(s) devis est (sont) calculé(s)
const canBook = computed(
  () => priceEstimation.value.length > 0 && (!isRoundTrip.value || returnPriceEstimation.value.length > 0)
);

const submitBooking = async () => {
  if (!isAuthenticated.value) {
    router.push({ path: "/auth/login", query: { redirect: "/booking" } });
    return;
  }

  submitting.value = true;

  try {
    await storeOrder({
      ...booking.value,
      race_date: formatDate(booking.value.race_date),
      ...(isRoundTrip.value
        ? { round_trip: true, return_race_date: formatDate(booking.value.return_race_date) }
        : { round_trip: false }),
    });
    router.push("/account/home");
  } catch (error: any) {
    handleError(error);
  } finally {
    submitting.value = false;
  }
};

const isEstimable = () =>
  booking.value.race_date &&
  booking.value.race_time &&
  booking.value.departure &&
  ((booking.value.type == "duration" && booking.value.race_duration) ||
    (booking.value.type == "distance" && booking.value.arrival && booking.value.estimation));

const estimate = debounce(() => {
  if (isEstimable()) submit();
}, 300);

// Réestimation uniquement quand un champ ayant un impact sur le prix change
// (et non à chaque frappe dans le numéro de train / vol)
watch(
  () => [
    booking.value.type,
    booking.value.race_date,
    booking.value.race_time,
    booking.value.departure,
    booking.value.arrival,
    booking.value.distance,
    booking.value.race_duration,
    booking.value.estimation,
    booking.value.round_trip,
    booking.value.return_race_date,
    booking.value.return_race_time,
  ],
  estimate
);

onBeforeUnmount(() => estimate.cancel());

watch(
  () => booking.value.type,
  () => {
    formErrors.value = {};
    priceEstimation.value = [];
    returnPriceEstimation.value = [];
    booking.value.ticket_number = null;
    booking.value.race_duration = null;
    booking.value.round_trip = false;
  }
);

watch(
  () => booking.value.round_trip,
  (enabled) => {
    returnPriceEstimation.value = [];
    if (!enabled) {
      booking.value.return_race_date = null;
      booking.value.return_race_time = null;
      booking.value.return_ticket_number = null;
    }
  }
);
</script>

<template>
  <v-card
    class="booking-card mx-auto"
    width="100%"
    max-width="470px"
  >
    <v-card-title class="booking-card__header">
      <h2 class="booking-card__title">Réserver une course</h2>
      <p class="booking-card__subtitle">Estimation immédiate, sans engagement</p>
    </v-card-title>
    <v-card-text>
      <v-form @submit.prevent="submitBooking()">
        <v-row>
          <v-col cols="12">
            <v-radio-group
              density="compact"
              color="primary"
              v-model="booking.type"
              inline
            >
              <v-radio label="Trajet" value="distance"></v-radio>
              <v-radio
                class="ml-2"
                label="Mise à disposition"
                value="duration"
              ></v-radio>
            </v-radio-group>
          </v-col>
        </v-row>
        <BookingDateTimeFields
          v-model:date="booking.race_date"
          v-model:time="booking.race_time"
          :date-errors="formErrors?.race_date"
          :time-errors="formErrors?.race_time"
        />
        <v-row>
          <v-col cols="12">
            <v-address-autocomplete
              v-model="booking.departure"
              :error-messages="formErrors?.departure"
              label="Point de départ *"
            ></v-address-autocomplete>
          </v-col>
        </v-row>
        <template v-if="booking.type == 'distance'">
          <v-row>
            <v-col cols="12">
              <v-address-autocomplete
                v-model="booking.arrival"
                :error-messages="formErrors?.arrival"
                label="Point d'arrivée *"
              ></v-address-autocomplete>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="booking.ticket_number"
                :error-messages="formErrors?.ticket_number"
                append-inner-icon="mdi-ticket-outline"
                label="Numéro de train ou d'avion (si nécessaire)"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" class="py-0">
              <v-switch
                v-model="booking.round_trip"
                color="primary"
                label="Aller-retour"
                :error-messages="formErrors?.round_trip"
                inset
                hide-details="auto"
              ></v-switch>
            </v-col>
          </v-row>
          <v-expand-transition>
            <div v-if="booking.round_trip" class="booking-card__return">
              <p class="booking-card__return-title">
                <v-icon icon="mdi-map-marker-path" size="18" aria-hidden="true" />
                Retour · {{ booking.arrival || "arrivée" }} → {{ booking.departure || "départ" }}
              </p>
              <BookingDateTimeFields
                v-model:date="booking.return_race_date"
                v-model:time="booking.return_race_time"
                date-label="Date *"
                time-label="Horaire *"
                :min-date="booking.race_date ? formatDate(booking.race_date) : null"
                :date-errors="formErrors?.return_race_date"
                :time-errors="formErrors?.return_race_time"
              />
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="booking.return_ticket_number"
                    :error-messages="formErrors?.return_ticket_number"
                    append-inner-icon="mdi-ticket-outline"
                    label="Train ou avion du retour (si nécessaire)"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
            </div>
          </v-expand-transition>
        </template>
        <template v-else-if="booking.type == 'duration'">
          <v-row>
            <v-col cols="12">
              <v-select
                v-model="booking.race_duration"
                :items="prices?.setting_prices?.price_duration_scales"
                :item-title="(item: any) => `${item.hour} heure(s)`"
                :error-messages="formErrors?.race_duration"
                item-value="hour"
                label="Durée de la mise à disposition *"
                variant="solo"
                flat
              ></v-select>
            </v-col>
          </v-row>
        </template>
        <template v-if="$route.name == 'booking' && priceEstimation.length > 0">
          <div class="my-5 estimation">
            <template v-if="booking.estimation?.distance">
              <v-row no-gutters>
                <v-col cols="12" lg="4">Trajet</v-col>
                <v-col cols="12" lg="8" class="d-flex justify-end"
                  >{{ booking.estimation?.distance?.text }} ({{
                    booking.estimation?.duration?.text
                  }})</v-col
                >
              </v-row>
              <hr class="my-2" />
            </template>
            <p v-if="isRoundTrip" class="estimation__leg">Aller</p>
            <template v-for="price in priceEstimation" :key="`aller-${price.libelle}`">
              <template v-if="price.active">
                <v-row no-gutters :class="{ 'estimation__total': price.libelle === 'Total' && !isRoundTrip }">
                  <v-col cols="12" lg="8">{{ price.libelle }}</v-col>
                  <v-col cols="12" lg="4" class="d-flex justify-end">{{ price.text }}</v-col>
                </v-row>
                <hr class="my-2" />
              </template>
            </template>
            <template v-if="isRoundTrip && returnPriceEstimation.length > 0">
              <p class="estimation__leg">Retour</p>
              <template v-for="price in returnPriceEstimation" :key="`retour-${price.libelle}`">
                <template v-if="price.active">
                  <v-row no-gutters>
                    <v-col cols="12" lg="8">{{ price.libelle }}</v-col>
                    <v-col cols="12" lg="4" class="d-flex justify-end">{{ price.text }}</v-col>
                  </v-row>
                  <hr class="my-2" />
                </template>
              </template>
              <v-row no-gutters class="estimation__total">
                <v-col cols="8">Total aller-retour</v-col>
                <v-col cols="4" class="d-flex justify-end">{{ roundTripTotal }}</v-col>
              </v-row>
            </template>
            <p v-else-if="isRoundTrip" class="estimation__hint">
              Indiquez la date et l'horaire du retour pour obtenir le tarif aller-retour.
            </p>
          </div>
        </template>
        <!-- Le tarif ne peut pas être calculé en ligne : on propose toujours de réserver par téléphone -->
        <div v-if="issue" class="booking-issue" role="status">
          <v-icon class="booking-issue__icon" icon="mdi-information-outline" size="22" aria-hidden="true" />
          <div>
            <p class="booking-issue__title">{{ issue.title }}</p>
            <p class="booking-issue__text">{{ issue.text }}</p>
            <a :href="PHONE.href" class="booking-issue__phone">
              <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
              {{ PHONE.label }}
            </a>
          </div>
        </div>
        <v-row>
          <v-col cols="12">
            <template v-if="route.name == 'index'">
              <v-btn flat to="/booking" block class="btn btn-primary py-6"
                >Calculer votre tarif</v-btn
              >
            </template>
            <template v-else>
              <v-btn
                :disabled="!canBook"
                :loading="submitting"
                type="submit"
                flat
                block
                class="btn btn-primary py-6"
                >{{ !canBook ? "Calculer votre tarif" : isRoundTrip ? "Réserver l'aller-retour" : "Réserver" }}</v-btn
              >
            </template>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style lang="scss">
.booking-card.v-card {
  padding: var(--space-3) var(--space-2) var(--space-1);
  border-radius: var(--radius-lg);
  background: #fff;
  color: var(--color-text);
  box-shadow: var(--shadow-raised);

  @media (min-width: 600px) {
    padding: var(--space-4) var(--space-3) var(--space-2);
  }

  .booking-card__header {
    padding-bottom: var(--space-2);
  }

  .booking-card__title {
    font-size: 28px;
    line-height: 1.2;
  }

  .booking-card__subtitle {
    margin-top: 4px;
    font-family: var(--font-sans);
    font-size: 14px;
    color: var(--color-text-muted);
  }

  .booking-card__return {
    margin-bottom: var(--space-1);
    padding: var(--space-2) 12px 0;
    border-left: 2px dotted var(--color-accent);
    background: var(--color-cream);
    border-radius: 0 var(--radius-md) var(--radius-md) 0;
  }

  .booking-card__return-title {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: var(--space-1);
    font-size: 14px;
    font-weight: 500;
    color: var(--color-text);
  }

  .booking-issue {
    display: flex;
    gap: 12px;
    margin: var(--space-2) 0;
    padding: var(--space-2);
    border: 1px solid var(--color-border);
    border-left: 3px solid var(--color-brand);
    border-radius: var(--radius-md);
    background: var(--color-cream);
  }

  .booking-issue__icon {
    flex: none;
    color: var(--color-brand);
  }

  .booking-issue__title {
    font-weight: 600;
    color: var(--color-ink);
  }

  .booking-issue__text {
    margin-top: 2px;
    font-size: 14px;
    line-height: 1.55;
    color: var(--color-text-muted);
  }

  .booking-issue__phone {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    margin-top: 4px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--color-brand);
  }

  .estimation__leg {
    margin: 4px 0 6px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--color-accent-strong);
  }

  .estimation__hint {
    font-size: 14px;
    color: var(--color-text-muted);
  }

  .estimation {
    padding: var(--space-2);
    border-radius: var(--radius-md);
    background: var(--color-cream);
    font-size: 15px;
    font-variant-numeric: tabular-nums;

    hr {
      border: 0;
      border-top: 1px solid var(--color-border);
    }

    .estimation__total {
      font-weight: 600;
      font-size: 17px;
      color: var(--color-brand);
    }
  }
}
</style>
