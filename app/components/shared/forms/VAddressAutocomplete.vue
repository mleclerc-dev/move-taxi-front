<script setup lang="ts">
import debounce from "lodash/debounce.js";

type Props = {
  modelValue: any;
  label?: string;
};

const props = defineProps<Props>();

const emits = defineEmits(["update:modelValue"]);
const suggestions = ref<Array<any>>([]);
const search = ref("");

const { load: loadGoogleMaps } = useGoogleMaps();
const { bookingIssue } = useBooking();

// Regroupe les frappes d'une même saisie en une seule session facturée par Google
let sessionToken: google.maps.places.AutocompleteSessionToken | null = null;
let autocompleteService: google.maps.places.AutocompleteService | null = null;

const setAutocompleteSuggestions = async () => {
  try {
    await loadGoogleMaps();
  } catch (error) {
    // Sans accord pour Google Maps, pas de suggestions : le formulaire explique comment l'autoriser
    bookingIssue.value = error instanceof MapsConsentError ? "maps_consent" : "maps_unavailable";
    return;
  }

  autocompleteService ??= new google.maps.places.AutocompleteService();
  sessionToken ??= new google.maps.places.AutocompleteSessionToken();

  const input = search.value;

  try {
    const { predictions } = await autocompleteService.getPlacePredictions({
      input,
      sessionToken,
      componentRestrictions: { country: "fr" },
    });

    // Ignore une réponse arrivée après une nouvelle saisie
    if (input === search.value) {
      suggestions.value = predictions;
    }
  } catch {
    suggestions.value = [];
  }
};

const onSelect = (value: string | null) => {
  // Une sélection termine la session d'autocomplétion
  sessionToken = null;
  emits("update:modelValue", value);
};

watch(
  search,
  debounce(() => {
    if (search.value && search.value.trim() !== "" && search.value !== props.modelValue) {
      setAutocompleteSuggestions();
    } else if (!search.value) {
      suggestions.value = [];
    }
  }, 300)
);
</script>

<template>
  <v-autocomplete
    v-bind="$attrs"
    v-model:search="search"
    :modelValue="modelValue"
    @update:modelValue="onSelect($event)"
    @click:clear="onSelect(null)"
    :label="props.label"
    :items="suggestions"
    item-title="description"
    item-value="description"
    variant="solo"
    flat
    no-filter
    hide-no-data
    menu-icon=""
    append-inner-icon="mdi-map-marker-path"
    required
    clearable
  ></v-autocomplete>
</template>
