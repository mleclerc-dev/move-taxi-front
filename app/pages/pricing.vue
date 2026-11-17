<script lang="ts" setup>

useSeoMeta({
  title: "Tarifs du taxi moto à Paris",
  description: "Tarifs du taxi moto à Paris : forfaits aéroports et gares, mise à disposition à l'heure, prix connus dès la réservation. Estimez votre course en ligne.",
  ogTitle: "Tarifs du taxi moto à Paris",
  ogDescription: "Tarifs du taxi moto à Paris : forfaits aéroports et gares, mise à disposition à l'heure, prix connus dès la réservation. Estimez votre course en ligne.",
});

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-tag-check-outline", label: "Prix affiché avant de confirmer" },
  { icon: "mdi-ticket-outline", label: "Forfaits aéroports et gares" },
  { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu'à 24 h avant" },
];

// Fiche du hero : forfaits réels publiés dans l'administration
const { prices } = usePrice();

const euros = (amount: unknown) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Number(amount));

const heroRows = computed(() => {
  const races = [...(prices.value?.airport_prices ?? []), ...(prices.value?.train_station_prices ?? [])]
    .slice(0, 4)
    .map((race: any) => ({ label: `${race.from_location} → ${race.to_location}`, value: euros(race.amount) }));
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
    lead="Forfaits aéroports et gares, mise à disposition à l'heure ou course au kilomètre&nbsp;: vous connaissez le montant avant de confirmer."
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
        note="Montants HT, TVA ajoutée au devis"
        :link="{ to: '/booking', label: 'Estimer mon trajet' }"
      />
    </template>
  </SharedPageHero>
  <PricingOffers />
  <PricingPriceDetail />
  <SharedSectionQuestions />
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
