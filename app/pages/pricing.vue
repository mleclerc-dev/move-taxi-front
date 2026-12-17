<script lang="ts" setup>

// Titre et description avec les prix réels TTC (audit SEO, B6) : calculés depuis les forfaits publiés
const { prices: seoPrices } = usePrice();
const ttcLabel = (amount: unknown) => formatEuros(Number(amount));
const seoTitle = computed(() => {
  // Titre court (≤ 65 caractères avec la marque) : le prix d’appel aéroport, TTC
  const airports = (seoPrices.value?.airport_prices ?? []).map((race: any) => Number(race.amount));
  return airports.length ? `Tarif taxi moto Paris : aéroports dès ${ttcLabel(Math.min(...airports))} TTC` : "Tarifs du taxi moto à Paris";
});
const seoDescription = computed(() => {
  const firstHour = [...(seoPrices.value?.setting_prices?.price_duration_scales ?? [])].sort(
    (a: any, b: any) => Number(a.hour) - Number(b.hour)
  )[0];
  const places = listFixedRaces(seoPrices.value)
    .filter((race) => race.kind === "airport")
    .map((race) => shortPlace(race.to_location))
    .join(", ");
  return (
    `Prix TTC du taxi moto à Paris : ${places || "aéroports"}, gares, La Défense, Paris Expo` +
    (firstHour ? `, mise à disposition dès ${ttcLabel(firstHour.amount)} l’heure.` : ".") +
    " Prix connu à l’avance."
  );
});

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
});

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-tag-check-outline", label: "Prix affiché avant de confirmer" },
  { icon: "mdi-ticket-outline", label: "Forfaits aéroports et gares" },
  { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu’à 1 h avant" },
];

// Fiche du hero : forfaits réels publiés dans l’administration
const { prices } = usePrice();

const euros = (amount: unknown) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Number(amount));

const heroRows = computed(() => {
  const races = [...(prices.value?.airport_prices ?? []), ...(prices.value?.train_station_prices ?? [])]
    .slice(0, 4)
    .map((race: any) => ({ label: raceLabel(race), value: euros(race.amount) }));
  const firstHour = [...(prices.value?.setting_prices?.price_duration_scales ?? [])].sort(
    (a: any, b: any) => Number(a.hour) - Number(b.hour)
  )[0];
  return firstHour
    ? [...races, { label: "Mise à disposition", detail: `${firstHour.hour} h avec chauffeur`, value: euros(firstHour.amount) }]
    : races;
});
</script>

<template>
  <SharedPageHero
    eyebrow="Tarifs du taxi moto à Paris"
    title="Des prix clairs, connus dès la réservation"
    lead="Forfaits aéroports et gares, mise à disposition à l’heure ou course au kilomètre&nbsp;: vous connaissez le montant avant de confirmer."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Tarifs' }]"
  >
    <template #actions>
      <v-btn to="/booking" class="btn btn-primary" flat>Estimer ma course</v-btn>
      <v-btn href="tel:+33681937825" class="btn" variant="text" prepend-icon="mdi-phone-outline">06 81 93 78 25</v-btn>
    </template>
    <template #aside>
      <SharedHeroCard
        v-if="heroRows.length"
        eyebrow="Forfaits au départ de Paris"
        title="Nos tarifs repères"
        :rows="heroRows"
        note="Montants TTC, TVA de 10&nbsp;% incluse · même prix dans les deux sens"
        :link="{ to: '/booking', label: 'Estimer mon trajet' }"
      />
    </template>
  </SharedPageHero>
  <PricingOffers />
  <PricingTripExamples />
  <PricingPriceDetail />
  <SharedSectionSupport>
    <template #title>Un trajet sur mesure&nbsp;?</template>
  </SharedSectionSupport>
</template>

<style lang="scss" scoped>


@media (max-width: 960px) {
  
  .title {
    color: var(--white, #fff);
    font-size: 35px;
  }
}
</style>
