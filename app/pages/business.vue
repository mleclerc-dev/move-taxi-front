<script lang="ts" setup>

useSeoMeta({
  title: "Taxi moto pour les entreprises à Paris",
  description: "Taxi moto pour les entreprises à Paris : mise à disposition d’un chauffeur à l’heure, rendez-vous et tournées en Île-de-France, paiement par virement.",
  ogTitle: "Taxi moto pour les entreprises à Paris",
  ogDescription: "Taxi moto pour les entreprises à Paris : mise à disposition d’un chauffeur à l’heure, rendez-vous et tournées en Île-de-France, paiement par virement.",
});

const redirectBooking = () => {
  const router = useRouter();
  const { booking } = useBooking();

  booking.value.type = "duration";

  router.push("/booking");
};

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-briefcase-clock-outline", label: "À l’heure, à la demi-journée ou à la journée" },
  { icon: "mdi-map-marker-path", label: "Paris et toute l’Île-de-France" },
  { icon: "mdi-tag-check-outline", label: "Paiement par virement" },
];

// Fiche du hero : barème de mise à disposition configuré dans l’administration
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

// FAQ entreprises : réponses tirées de l’offre Business, du barème et des conditions du site
const { durationScale, durationRange, airportFrom } = usePriceHighlights();
const businessFaq = computed(() => {
  const firstHour = durationScale.value[0];
  return [
    {
      question: "Comment fonctionne le taxi moto pour les entreprises ?",
      answer:
        "Vous réservez soit un trajet au forfait (aéroport, gare), soit un chauffeur à disposition pour une durée : il emmène votre collaborateur d’un rendez-vous à l’autre et l’attend entre chaque étape. Le prix s’affiche avant de confirmer, et l’offre Business permet de régler par virement.",
    },
    {
      question: "Combien coûte une mise à disposition pour un collaborateur ?",
      answer: firstHour
        ? `À partir de ${formatEuros(firstHour.amount)} TTC pour ${firstHour.hours} heure${durationRange.value && durationRange.value.max > durationRange.value.min ? `, et jusqu’à ${durationRange.value.max} heures selon le barème` : ""}. Plus la durée réservée est longue, plus l’heure revient moins cher.`
        : "Le prix dépend de la durée réservée ; il s’affiche avant de confirmer la réservation.",
    },
    {
      question: "Pourquoi choisir le taxi moto pour ses déplacements professionnels ?",
      answer:
        "Pour la ponctualité : à moto, la durée d’un trajet dépend beaucoup moins des embouteillages qu’en voiture. Vos collaborateurs arrivent à l’heure à leurs rendez-vous, à l’aéroport ou à la gare, sans marge de sécurité excessive dans leur planning.",
    },
    {
      question: "Quels modes de paiement pour une entreprise ?",
      answer:
        "Par carte sur place ou en espèces pour une course ponctuelle. Les entreprises qui souscrivent à l’offre Business peuvent régler par virement.",
    },
    {
      question: "Dans quelle zone intervenez-vous ?",
      answer:
        "Dans Paris et dans toute l’Île-de-France. Les tarifs de mise à disposition s’appliquent sur les deux premières couronnes autour de Paris ; pour un programme plus lointain, appelez-nous pour un devis.",
    },
    {
      question: "Vos collaborateurs doivent-ils apporter un équipement ?",
      answer:
        "Non : casque homologué avec intercom, veste, gants, gilet airbag et protection contre la pluie sont fournis. Votre collaborateur arrive à son rendez-vous dans sa tenue de travail.",
    },
    ...(airportFrom.value
      ? [
          {
            question: "Proposez-vous des transferts vers les aéroports ?",
            answer: `Oui, au forfait, à partir de ${formatEuros(airportFrom.value)} TTC au départ de Paris. Indiquez le numéro de vol : le chauffeur suit les horaires en temps réel et adapte l’heure de prise en charge.`,
          },
        ]
      : []),
  ];
});
</script>

<template>
  <SharedPageHero
    eyebrow="Taxi moto pour les entreprises"
    title="Une couverture moto taxi dans toute l’Île-de-France pour vos collaborateurs"
    lead="Tournées vers des sites franciliens, rendez-vous professionnels dans tout Paris ou journée de courses effrénées&nbsp;: un chauffeur reste à votre disposition le temps qu’il faut."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Business' }]"
  >
    <template #actions>
      <v-btn class="btn btn-primary" flat @click="redirectBooking()">Réserver une mise à disposition</v-btn>
    </template>
    <template #aside>
      <SharedHeroCard
        v-if="heroRows.length"
        eyebrow="Mise à disposition"
        title="Un chauffeur, le temps qu’il faut"
        :rows="heroRows"
        note="Montants TTC · paiement par virement"
        :link="{ to: '/pricing#disposal', label: 'Voir le détail' }"
      />
    </template>
  </SharedPageHero>
  <BusinessOperation />
  <BusinessServices />
  <SharedSectionMoveProposal
    title="Tous nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionPageFaq
    title="Le taxi moto pour votre entreprise"
    lead="Mise à disposition, transferts, paiement : ce que les entreprises nous demandent le plus souvent."
    :items="businessFaq"
    sand
  />
  <SharedSectionSupport>
    <template #title>Vous avez des questions sur nos services&nbsp;?</template>
  </SharedSectionSupport>
</template>

