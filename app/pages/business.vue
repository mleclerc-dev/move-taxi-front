<script lang="ts" setup>

useSeoMeta({
  title: "Taxi moto pour les entreprises à Paris",
  description: "Taxi moto pour les entreprises à Paris : mise à disposition d'un chauffeur à l'heure, rendez-vous et tournées en Île-de-France, paiement par virement.",
  ogTitle: "Taxi moto pour les entreprises à Paris",
  ogDescription: "Taxi moto pour les entreprises à Paris : mise à disposition d'un chauffeur à l'heure, rendez-vous et tournées en Île-de-France, paiement par virement.",
});

const redirectBooking = () => {
  const router = useRouter();
  const { booking } = useBooking();

  booking.value.type = "duration";

  router.push({ name: "booking" });
};

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-briefcase-clock-outline", label: "À l'heure, à la demi-journée ou à la journée" },
  { icon: "mdi-map-marker-path", label: "Paris et toute l'Île-de-France" },
  { icon: "mdi-tag-check-outline", label: "Paiement par virement" },
];

// Fiche du hero : barème de mise à disposition configuré dans l'administration
const { prices } = usePrice();

const euros = (amount: unknown) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Number(amount));

const durationLabel = (hours: number) =>
  hours === 4 ? "Demi-journée" : hours === 8 ? "Journée" : hours === 1 ? "1 heure" : `${hours} heures`;

const heroRows = computed(() =>
  [...(prices.value?.setting_prices?.price_duration_scales ?? [])]
    .sort((a: any, b: any) => Number(a.hour) - Number(b.hour))
    .slice(0, 4)
    .map((scale: any) => ({
      label: durationLabel(Number(scale.hour)),
      // Durée précisée seulement quand le libellé ne la donne pas déjà
      detail: [4, 8].includes(Number(scale.hour)) ? `${scale.hour} h avec chauffeur` : undefined,
      value: euros(scale.amount),
    }))
);
</script>

<template>
  <SharedPageHero
    eyebrow="Taxi moto pour les entreprises"
    title="Une couverture moto taxi dans toute l'Île-de-France pour vos collaborateurs"
    lead="Tournées vers des sites franciliens, rendez-vous professionnels dans tout Paris ou journée de courses effrénées&nbsp;: un chauffeur reste à votre disposition le temps qu'il faut."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Business' }]"
  >
    <template #actions>
      <v-btn class="btn btn-primary" flat @click="redirectBooking()">Réserver une mise à disposition</v-btn>
      <v-btn to="/pricing#disposal" class="btn" variant="text">Voir les tarifs</v-btn>
    </template>
    <template #aside>
      <SharedHeroCard
        v-if="heroRows.length"
        eyebrow="Mise à disposition"
        title="Un chauffeur, le temps qu'il faut"
        :rows="heroRows"
        note="Montants HT · paiement par virement"
        :link="{ to: '/pricing#disposal', label: 'Voir le détail' }"
      />
    </template>
  </SharedPageHero>
  <BusinessOperation />
  <BusinessServices />
  <SharedSectionMoveProposal
    title="Tous nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport>
    <template #title>Vous avez des questions sur nos services&nbsp;?</template>
  </SharedSectionSupport>
</template>

