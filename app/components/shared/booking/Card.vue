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
const { priceEstimation, priceDistanceEstimation, priceDurationEstimation } = usePriceEstimation();
const formErrors = ref<any>({});
const submitting = ref<boolean>(false);

const PHONE = { href: "tel:+33681937825", label: "06 81 93 78 25" };

// Aide affichée quand le tarif ne peut pas être calculé en ligne : toujours une solution (appeler)
const ISSUES = {
  maps_consent: {
    title: "Google Maps nécessite votre accord",
    text: "Le calcul de votre trajet utilise Google Maps, qui peut déposer ses propres cookies. Autorisez-le pour obtenir votre tarif en ligne, ou appelez-nous.",
  },
  maps_unavailable: {
    title: "Calcul d’itinéraire indisponible",
    text: "Nous ne pouvons pas calculer votre trajet en ligne pour le moment. Appelez-nous : nous vous donnons le tarif et réservons votre course.",
  },
  no_route: {
    title: "Itinéraire introuvable",
    text: "Vérifiez les deux adresses (en choisissant une suggestion de la liste) ou appelez-nous pour réserver.",
  },
  out_of_area: {
    title: "Trajet hors de notre zone en ligne",
    text: "La réservation en ligne couvre Paris et l’Île-de-France. Pour ce trajet, appelez-nous : nous vous proposons un devis personnalisé.",
  },
  estimation_failed: {
    title: "Le tarif n’a pas pu être calculé",
    text: "Réessayez dans un instant ou appelez-nous pour réserver directement.",
  },
} as const;

const issue = computed(() => (bookingIssue.value ? ISSUES[bookingIssue.value] : null));

// Sans carte (accord refusé ou Google indisponible), on montre au moins les forfaits publiés
const fixedRaces = computed(() =>
  [...(prices.value?.airport_prices ?? []), ...(prices.value?.train_station_prices ?? [])].map((race: any) => ({
    label: raceLabel(race),
    price: new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Number(race.amount)),
  }))
);
const showFixedRaces = computed(
  () => (bookingIssue.value === "maps_consent" || bookingIssue.value === "maps_unavailable") && fixedRaces.value.length > 0
);

const { save: saveConsent } = useConsent();

// Accord donné depuis le formulaire : Google Maps se charge sans repasser par le bandeau
const allowMaps = (): void => {
  saveConsent(true);
  bookingIssue.value = null;
};

const formatDate = (date: unknown) => dayjs(date as string).format("YYYY-MM-DD");

// Erreur d’API : hors zone → aide dédiée ; erreur de saisie → sous le champ ; autre → aide générique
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
    const quote =
      booking.value.type == "distance" ? await priceDistanceEstimation(params) : await priceDurationEstimation(params);

    if (requestId === estimationRequestId) {
      priceEstimation.value = quote;
    }
  } catch (error: any) {
    if (requestId === estimationRequestId) {
      priceEstimation.value = [];
      handleError(error);
    }
  }
};

// Réservation possible une fois le devis calculé
const canBook = computed(() => priceEstimation.value.length > 0);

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
  ],
  estimate
);

onBeforeUnmount(() => estimate.cancel());

watch(
  () => booking.value.type,
  () => {
    formErrors.value = {};
    priceEstimation.value = [];
    booking.value.ticket_number = null;
    booking.value.race_duration = null;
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
            <!-- Sélecteur à deux segments (cibles de 44 px) : reste un groupe de boutons radio natif -->
            <v-radio-group
              v-model="booking.type"
              class="booking-card__type"
              aria-label="Type de course"
              color="primary"
              hide-details
              inline
            >
              <v-radio label="Trajet" value="distance"></v-radio>
              <v-radio label="Mise à disposition" value="duration"></v-radio>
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
                label="Point d’arrivée *"
              ></v-address-autocomplete>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="booking.ticket_number"
                :error-messages="formErrors?.ticket_number"
                append-inner-icon="mdi-ticket-outline"
                label="Numéro de train ou d’avion (si nécessaire)"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
          </v-row>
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
        <template v-if="stripLocale($route.path) === '/booking' && priceEstimation.length > 0">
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
            <template v-for="price in priceEstimation" :key="price.libelle">
              <template v-if="price.active">
                <v-row no-gutters :class="{ 'estimation__total': price.libelle === 'Total' }">
                  <v-col cols="12" lg="8">{{ price.libelle }}</v-col>
                  <v-col cols="12" lg="4" class="d-flex justify-end">{{ price.text }}</v-col>
                </v-row>
                <hr class="my-2" />
              </template>
            </template>
          </div>
        </template>
        <!-- Le tarif ne peut pas être calculé en ligne : on propose toujours de réserver par téléphone -->
        <div v-if="issue" class="booking-issue" role="status">
          <v-icon class="booking-issue__icon" icon="mdi-information-outline" size="22" aria-hidden="true" />
          <div>
            <p class="booking-issue__title">{{ issue.title }}</p>
            <p class="booking-issue__text">{{ issue.text }}</p>
            <v-btn
              v-if="bookingIssue === 'maps_consent'"
              class="btn btn-primary booking-issue__allow"
              flat
              size="small"
              @click="allowMaps()"
            >
              Autoriser Google Maps
            </v-btn>
            <div v-if="showFixedRaces" class="booking-issue__races">
              <p class="booking-issue__races-title">Nos forfaits (TTC)</p>
              <ul>
                <li v-for="race in fixedRaces" :key="race.label">
                  <span>{{ race.label }}</span><span class="booking-issue__races-price">{{ race.price }}</span>
                </li>
              </ul>
            </div>
            <a :href="PHONE.href" class="booking-issue__phone">
              <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
              {{ PHONE.label }}
            </a>
          </div>
        </div>
        <v-row>
          <v-col cols="12">
            <template v-if="stripLocale(route.path) === '/'">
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
                >{{ canBook ? "Réserver" : "Calculer votre tarif" }}</v-btn
              >
              <p class="booking-card__links">
                <NuxtLink to="/pricing">Voir tous nos tarifs</NuxtLink>
                <span aria-hidden="true">·</span>
                <NuxtLink to="/equipments/security">Équipements fournis</NuxtLink>
                <span aria-hidden="true">·</span>
                <NuxtLink to="/business">Offre entreprises</NuxtLink>
              </p>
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

  // Type de course : deux segments, le choix actif ressort sur fond blanc
  .booking-card__type {
    margin-bottom: var(--space-2);

    .v-selection-control-group {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      padding: 4px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-cream);
    }

    .v-radio {
      position: relative;
      // Vuetify place chaque radio dans la zone nommée « control » : placement automatique ici
      grid-area: auto;
      justify-content: center;
      width: 100%;
      min-height: 44px;
      margin: 0;
      border-radius: 7px;
      transition:
        background-color var(--duration) var(--ease-out),
        box-shadow var(--duration) var(--ease-out);
    }

    // Le bouton radio natif couvre tout le segment (zone de clic), sa pastille est masquée
    .v-radio .v-selection-control__wrapper {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
      opacity: 0;
    }

    .v-radio .v-selection-control__input,
    .v-radio .v-selection-control__input input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
    }

    .v-radio .v-label {
      justify-content: center;
      width: 100%;
      margin: 0;
      padding-inline: 8px;
      font-size: 15px;
      font-weight: 500;
      text-align: center;
      color: var(--color-text-muted);
      opacity: 1;
      pointer-events: none;
    }

    .v-radio.v-selection-control--dirty {
      background: #fff;
      box-shadow:
        0 1px 2px rgba(22, 19, 15, 0.08),
        0 0 0 1px var(--color-border);

      .v-label {
        color: var(--color-brand);
      }
    }

    .v-radio:has(input:focus-visible) {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }
  }

  .booking-card__links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 0 8px;
    margin-top: var(--space-1);
    font-size: 14px;
    color: var(--color-text-muted);

    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: var(--color-brand);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  .booking-issue {
    display: flex;
    gap: 12px;
    margin: var(--space-3) 0 var(--space-2);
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

  .booking-issue__allow {
    margin: var(--space-1) var(--space-2) 0 0;
  }

  .booking-issue__races {
    margin-top: var(--space-1);

    ul {
      padding: 0;
      list-style: none;
    }

    li {
      display: flex;
      justify-content: space-between;
      gap: var(--space-2);
      padding: 4px 0;
      font-size: 14px;
      border-bottom: 1px dotted var(--color-border);
    }
  }

  .booking-issue__races-title {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-accent-strong);
  }

  .booking-issue__races-price {
    flex: none;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--color-ink);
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
