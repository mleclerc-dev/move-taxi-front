<script setup lang="ts">
import dayjs from "dayjs";

/**
 * Champs date + heure de prise en charge (aller, ou retour d'un aller-retour).
 */
const props = withDefaults(
  defineProps<{
    dateLabel?: string;
    timeLabel?: string;
    dateErrors?: string | string[];
    timeErrors?: string | string[];
    // Date minimale sélectionnable (YYYY-MM-DD) ; aujourd'hui par défaut
    minDate?: string | null;
  }>(),
  { dateLabel: "Date *", timeLabel: "Horaire *", dateErrors: undefined, timeErrors: undefined, minDate: null }
);

const date = defineModel<string | Date | null>("date");
const time = defineModel<string | null>("time");

const openDatepicker = ref<boolean>(false);
const openTimepicker = ref<boolean>(false);

const formattedDate = computed(() => (date.value ? dayjs(date.value).format("DD/MM/YYYY") : ""));

const allowedDates = (value: unknown): boolean => {
  const min = props.minDate ? dayjs(props.minDate) : dayjs();
  return !dayjs(value as string).isBefore(min, "day");
};

// Champs date / heure : on garde les interactions du menu mais pas ses attributs aria-* de popup,
// que Vuetify placerait sur un <input> sans rôle « combobox » (ARIA invalide)
const pickerActivator = (activatorProps: Record<string, any>) => {
  const {
    "aria-expanded": _expanded,
    "aria-haspopup": _haspopup,
    "aria-controls": _controls,
    "aria-owns": _owns,
    ...rest
  } = activatorProps;
  return rest;
};
</script>

<template>
  <v-row>
    <v-col cols="6">
      <v-menu v-model="openDatepicker" :close-on-content-click="false">
        <template #activator="{ props: activatorProps }">
          <v-text-field
            :modelValue="formattedDate"
            v-bind="pickerActivator(activatorProps)"
            :error-messages="dateErrors"
            readonly
            :label="dateLabel"
            variant="solo"
            append-inner-icon="mdi-calendar-blank-outline"
            flat
          ></v-text-field>
        </template>
        <v-card v-if="openDatepicker" flat>
          <v-date-picker
            v-model="date"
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
                date = null;
              "
              >Annuler</v-btn
            >
            <v-btn color="primary" variant="text" @click="openDatepicker = false">OK</v-btn>
          </v-card-actions>
        </v-card>
      </v-menu>
    </v-col>
    <v-col cols="6">
      <v-menu v-model="openTimepicker" :close-on-content-click="false" transition="scale-transition">
        <template #activator="{ props: activatorProps }">
          <v-text-field
            v-model="time"
            :active="openTimepicker"
            :focused="openTimepicker"
            v-bind="pickerActivator(activatorProps)"
            :label="timeLabel"
            variant="solo"
            :error-messages="timeErrors"
            append-inner-icon="mdi-clock-time-four-outline"
            flat
          ></v-text-field>
        </template>
        <v-card v-if="openTimepicker" flat>
          <v-time-picker
            v-model="time"
            color="primary"
            title="Sélectionner l'horaire"
            format="24hr"
            :allowed-minutes="(m: number) => m % 5 === 0"
            full-width
          ></v-time-picker>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              variant="text"
              @click="
                openTimepicker = false;
                time = null;
              "
              >Annuler</v-btn
            >
            <v-btn color="primary" variant="text" @click="openTimepicker = false">OK</v-btn>
          </v-card-actions>
        </v-card>
      </v-menu>
    </v-col>
  </v-row>
</template>
