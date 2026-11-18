/**
 * Repères de prix tirés des tarifs publiés dans l'administration (chargés au rendu serveur dans app.vue) :
 * « à partir de » par service, destinations des forfaits et barème horaire de la mise à disposition.
 * Tout est calculé : si un tarif change dans l'administration, les sections suivent.
 */
type FixedRace = { from_location: string; to_location: string; amount: number | string; bidirectional?: boolean };
type DurationScale = { hour: number | string; amount: number | string };

export const formatEuros = (amount: number | null | undefined) =>
  amount == null
    ? ""
    : amount.toLocaleString("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
        maximumFractionDigits: 2,
      });

const minAmount = (races: FixedRace[]) => (races.length ? Math.min(...races.map((race) => Number(race.amount))) : null);

// Noms courts pour les listes compactes (« Aéroport Roissy Charles de Gaulle » → « Roissy-CDG »)
const shortPlace = (place: string) =>
  place
    .replace(/^Aéroport\s+/i, "")
    .replace(/Roissy\s+Charles\s+de\s+Gaulle/i, "Roissy-CDG")
    .trim();

const unique = (values: string[]) => [...new Set(values.filter(Boolean))];

export const usePriceHighlights = () => {
  const { prices } = usePrice();

  const airports = computed<FixedRace[]>(() => prices.value?.airport_prices ?? []);
  const stations = computed<FixedRace[]>(() => prices.value?.train_station_prices ?? []);

  const durationScale = computed(() =>
    [...((prices.value?.setting_prices?.price_duration_scales ?? []) as DurationScale[])]
      .map((scale) => ({ hours: Number(scale.hour), amount: Number(scale.amount) }))
      .sort((a, b) => a.hours - b.hours)
  );

  const amountForHours = (hours: number) => durationScale.value.find((scale) => scale.hours === hours)?.amount ?? null;

  return {
    airportFrom: computed(() => minAmount(airports.value)),
    stationFrom: computed(() => minAmount(stations.value)),
    disposalFrom: computed(() => durationScale.value[0]?.amount ?? null),
    // Destinations desservies par les forfaits : aéroports d'arrivée, gares de départ
    airportPlaces: computed(() => unique(airports.value.map((race) => shortPlace(race.to_location)))),
    stationPlaces: computed(() => unique(stations.value.map((race) => shortPlace(race.from_location)))),
    stationDestinations: computed(() => unique(stations.value.map((race) => shortPlace(race.to_location)))),
    durationRange: computed(() => {
      const scale = durationScale.value;
      return scale.length ? { min: scale[0]!.hours, max: scale[scale.length - 1]!.hours } : null;
    }),
    durationScale,
    amountForHours,
    firstAirportRace: computed(() => airports.value[0] ?? null),
  };
};
