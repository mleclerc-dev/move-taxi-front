<script setup lang="ts">
import dayjs from "dayjs";
import VAddressAutocomplete from "@/components/shared/forms/VAddressAutocomplete.vue";

const route = useRoute();
const router = useRouter();

const { booking } = useBooking();
const { isAuthenticated } = useAuth();
const { prices } = usePrice();
const { storeOrder } = useOrder();
const { priceEstimation, priceDistanceEstimation, priceDurationEstimation } =
  usePriceEstimation();
const formErrors = ref<any>({});

const openDatepicker = ref<boolean>(false);
const openTimepicker = ref<boolean>(false);

const formattedDate = computed(() => {
  return booking.value?.race_date
    ? dayjs(booking.value?.race_date).format("DD/MM/YYYY")
    : "";
});

const submit = async () => {
  try {
    formErrors.value = {};
    if (booking.value.type == "distance") {
      await priceDistanceEstimation({
        ...booking.value,
        race_date: dayjs(booking.value?.race_date).format("YYYY-MM-DD"),
      });
    } else {
      await priceDurationEstimation({
        ...booking.value,
        race_date: dayjs(booking.value?.race_date).format("YYYY-MM-DD"),
      });
    }
  } catch (error: any) {
    formErrors.value = error?.errors;
  }
};

const allowedDates = (date: unknown): boolean => {
  return dayjs(date as string).isAfter(dayjs().subtract(1, "days"));
};

const submitBooking = async () => {
  if (!isAuthenticated.value) {
    router.push({ path: "/auth/login", query: { redirect: "/booking" } });
  } else {
    await storeOrder({
      ...booking.value,
      race_date: dayjs(booking.value?.race_date).format("YYYY-MM-DD"),
    });
    router.push("/account/home");
  }
};

watch(booking.value, () => {
  if (
    booking.value.race_date &&
    booking.value.race_time &&
    booking.value.departure &&
    ((booking.value.type == "duration" && booking.value.race_duration) ||
      (booking.value.type == "distance" &&
        booking.value.arrival &&
        booking.value.estimation))
  ) {
    submit();
  }
});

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
    class="booking-card mx-auto pa-5"
    color="beige"
    width="100%"
    max-width="470px"
  >
    <v-card-title>
      <h2>Réservation</h2>
    </v-card-title>
    <hr />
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
        <v-row>
          <v-col cols="6">
            <v-menu :close-on-content-click="false" v-model="openDatepicker">
              <template v-slot:activator="{ props }">
                <v-text-field
                  :modelValue="formattedDate"
                  :error-messages="formErrors?.race_date"
                  label="Date *"
                  variant="solo"
                  append-inner-icon="mdi-calendar-blank-outline"
                  v-bind="props"
                  flat
                ></v-text-field>
              </template>
              <v-card flat v-if="openDatepicker">
                <v-date-picker
                  v-model="booking.race_date"
                  color="primary"
                  :allowed-dates="allowedDates"
                  title="Sélectionner une date"
                  cancel-text="Annuler"
                  @click:save="openDatepicker = false"
                  @click:cancel="openDatepicker = false"
                >
                </v-date-picker>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn
                    variant="text"
                    @click="
                      openDatepicker = false;
                      booking.race_date = null;
                    "
                    >Annuler</v-btn
                  >
                  <v-btn
                    color="primary"
                    variant="text"
                    @click="openDatepicker = false"
                  >
                    OK
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-menu>
          </v-col>
          <v-col cols="6">
            <v-menu
              v-model="openTimepicker"
              :close-on-content-click="false"
              activator="parent"
              transition="scale-transition"
            >
              <template v-slot:activator="{ props }">
                <v-text-field
                  v-model="booking.race_time"
                  :active="openTimepicker"
                  :focus="openTimepicker"
                  v-bind="props"
                  label="Horaire *"
                  variant="solo"
                  :error-messages="formErrors?.race_time"
                  append-inner-icon="mdi-clock-time-four-outline"
                  flat
                ></v-text-field>
              </template>
              <v-card flat v-if="openTimepicker">
                <v-time-picker
                  v-model="booking.race_time"
                  color="primary"
                  title="Sélectionner l'horaire"
                  format="24hr"
                  :allowed-minutes="(m) => m % 5 === 0"
                  full-width
                ></v-time-picker>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn
                    variant="text"
                    @click="
                      openTimepicker = false;
                      booking.race_time = null;
                    "
                    >Annuler</v-btn
                  >
                  <v-btn
                    color="primary"
                    variant="text"
                    @click="openTimepicker = false"
                  >
                    OK
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-menu>
          </v-col>
        </v-row>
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
            <template v-for="price in priceEstimation">
              <template v-if="price.active">
                <v-row v-if="price.active" no-gutters>
                  <v-col cols="12" lg="8">{{ price.libelle }}</v-col>
                  <v-col cols="12" lg="4" class="d-flex justify-end">{{
                    price.text
                  }}</v-col>
                </v-row>
                <hr class="my-2" />
              </template>
            </template>
          </div>
        </template>
        <v-row>
          <v-col cols="12">
            <template v-if="route.name == 'index'">
              <v-btn flat to="/booking" block class="btn btn-primary py-6"
                >Calculer votre tarif</v-btn
              >
            </template>
            <template v-else>
              <v-btn
                :disabled="priceEstimation.length === 0"
                type="submit"
                flat
                block
                class="btn btn-primary py-6"
                >{{
                  priceEstimation.length === 0
                    ? "Calculer votre tarif"
                    : "Réserver"
                }}</v-btn
              >
            </template>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>
