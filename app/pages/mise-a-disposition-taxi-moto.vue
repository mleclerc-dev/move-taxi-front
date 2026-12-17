<script setup lang="ts">
/**
 * Page « mise à disposition » (audit SEO, B6) : un chauffeur et sa moto à l’heure.
 * Barème, heure supplémentaire et zone viennent des tarifs publiés ; aucun fait inventé.
 */
const { prices } = usePrice();
const { durationScale, amountForHours, durationRange } = usePriceHighlights();
const { booking } = useBooking();
const router = useRouter();

const SITE_URL = "https://www.movetaxi.fr";
const PAGE_URL = `${SITE_URL}/mise-a-disposition-taxi-moto`;

const firstHour = computed(() => durationScale.value[0] ?? null);
const halfDay = computed(() => amountForHours(4));
const fullDay = computed(() => amountForHours(8));
const extraHour = computed(() => Number(prices.value?.setting_prices?.additional_hour) || null);

// Titre et description avec les prix TTC réels (formule de l’audit)
const seoTitle = computed(() =>
  firstHour.value
    ? // ≤ 65 caractères avec la marque : non tronqué dans les résultats Google
      `Mise à disposition taxi moto dès ${formatEuros(firstHour.value.amount)} TTC/h`
    : "Mise à disposition d’un taxi moto à Paris"
);
const seoDescription = computed(() => {
  const parts = [
    halfDay.value ? `à la demi-journée (${formatEuros(halfDay.value)})` : "",
    fullDay.value ? `à la journée (${formatEuros(fullDay.value)})` : "",
  ].filter(Boolean);
  // 140–160 caractères : durée réservable (ou forfaits demi-journée / journée) et usages concrets
  const range =
    durationRange.value && durationRange.value.max > durationRange.value.min
      ? `, de ${durationRange.value.min} à ${durationRange.value.max} heures`
      : "";
  return parts.length
    ? `Un chauffeur et sa Honda Goldwing à l’heure, ${parts.join(" ou ")} TTC, à Paris et en Île-de-France. Prix affiché avant de réserver.`
    : `Un chauffeur et sa Honda Goldwing à vos côtés${range} : rendez-vous, tournées, journées chargées à Paris et en Île-de-France. Prix connu à la réservation.`;
});

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
});

const heroHighlights = [
  { icon: "mdi-timer-sand", label: "Le chauffeur vous attend entre vos rendez-vous" },
  { icon: "mdi-tag-check-outline", label: "Forfait selon la durée, connu à la réservation" },
  { icon: "mdi-shield-check-outline", label: "Casque, veste, gants et gilet airbag fournis" },
];

const heroRows = computed(() =>
  [
    { hours: firstHour.value?.hours ?? 1, label: `${firstHour.value?.hours ?? 1} heure`, amount: firstHour.value?.amount },
    { hours: 4, label: "Demi-journée · 4 h", amount: halfDay.value },
    { hours: 8, label: "Journée · 8 h", amount: fullDay.value },
  ]
    .filter((row) => row.amount)
    .map((row) => ({ label: row.label, value: formatEuros(row.amount!) }))
);

// Barème complet : prix TTC et prix ramené à l’heure
const scale = computed(() =>
  durationScale.value.map((row) => ({
    hours: row.hours,
    label: row.hours === 4 ? "Demi-journée" : row.hours === 8 ? "Journée" : "",
    price: formatEuros(row.amount),
    hourly: formatEuros(Math.round((row.amount / row.hours) * 100) / 100),
  }))
);

const faq = computed(() => [
  {
    question: "Qu’est-ce que la mise à disposition d’un taxi moto ?",
    answer:
      "C’est la réservation d’un chauffeur et de sa moto pour une durée, plutôt que pour un trajet. Pendant tout ce temps, votre chauffeur vous emmène où vous voulez, vous attend pendant vos rendez-vous et repart avec vous dès que vous êtes prêt.",
  },
  {
    question: "Combien coûte la mise à disposition d’un taxi moto ?",
    answer: firstHour.value
      ? `À partir de ${formatEuros(firstHour.value.amount)} TTC pour ${firstHour.value.hours} heure${halfDay.value ? `, ${formatEuros(halfDay.value)} TTC pour une demi-journée de 4 heures` : ""}${fullDay.value ? ` et ${formatEuros(fullDay.value)} TTC pour une journée de 8 heures` : ""}. Le montant exact s’affiche avant de confirmer la réservation.`
      : "Le prix dépend de la durée réservée ; il s’affiche avant de confirmer.",
  },
  {
    question: "Le chauffeur m’attend-il pendant mes rendez-vous ?",
    answer: "Oui : votre chauffeur et sa moto restent à votre disposition pendant toute la durée réservée, et vous emmènent d’un rendez-vous à l’autre.",
  },
  {
    question: "Et si mon programme dure plus longtemps que prévu ?",
    answer: extraHour.value
      ? `Chaque heure supplémentaire est facturée ${formatEuros(extraHour.value)} TTC.`
      : "Prévenez votre chauffeur : la durée peut être prolongée.",
  },
  {
    question: "Que comprend le tarif ?",
    answer:
      "Le chauffeur, la moto et tous les trajets effectués pendant la durée réservée, ainsi que l’équipement du passager : casque homologué avec intercom, veste, gants, gilet airbag et protection contre la pluie. Le montant s’affiche avant de confirmer, majorations éventuelles comprises.",
  },
  {
    question: "Pour quels déplacements la réserver ?",
    answer:
      "Pour enchaîner plusieurs rendez-vous dans la journée, visiter différents sites d’Île-de-France, rejoindre un salon puis un dîner, ou quitter une réunion sans en connaître l’heure de fin. Dès que vous avez plus d’un trajet à faire, la mise à disposition évite de réserver chaque course séparément.",
  },
  {
    question: "Comment payer une mise à disposition ?",
    answer:
      "Par carte sur place ou en espèces. Les entreprises qui souscrivent à l’offre Business peuvent régler par virement.",
  },
  {
    question: "Où la mise à disposition est-elle possible ?",
    answer: "Les tarifs de mise à disposition sont valables sur les deux premières couronnes autour de Paris. Pour un programme plus lointain, appelez-nous pour un devis.",
  },
  {
    question: "Puis-je annuler ma réservation ?",
    answer: "Oui, l’annulation est gratuite jusqu’à 1 heure avant la prise en charge.",
  },
]);

const reserve = () => {
  booking.value.type = "duration";
  router.push("/booking");
};

useHead({
  script: [
    {
      type: "application/ld+json",
      key: "disposal",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TaxiService",
              "@id": `${PAGE_URL}#service`,
              name: "Mise à disposition d’un taxi moto avec chauffeur",
              url: PAGE_URL,
              serviceType: "Taxi moto à l’heure",
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: { "@type": "City", name: "Paris" },
              offers: durationScale.value.map((row) => ({
                "@type": "Offer",
                name: `Mise à disposition ${row.hours} h`,
                priceCurrency: "EUR",
                price: row.amount,
                priceSpecification: { "@type": "PriceSpecification", price: row.amount, priceCurrency: "EUR", valueAddedTaxIncluded: true },
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.value.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        })
      ),
    },
  ],
});
</script>

<template>
  <SharedPageHero
    eyebrow="Mise à disposition"
    title="Un taxi moto avec chauffeur, à l’heure"
    :lead="`Rendez-vous professionnels, tournée de sites ou journée chargée : un chauffeur et sa Honda Goldwing restent à vos côtés${durationRange ? `, de ${durationRange.min} à ${durationRange.max} heures` : ''}, à Paris et en Île-de-France.`"
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Tarifs', to: '/pricing' }, { label: 'Mise à disposition' }]"
  >
    <template #actions>
      <v-btn class="btn btn-primary" flat @click="reserve">Réserver une mise à disposition</v-btn>
      <v-btn href="tel:+33681937825" class="btn" variant="text" prepend-icon="mdi-phone-outline">06 81 93 78 25</v-btn>
    </template>
    <template #aside>
      <SharedHeroCard
        v-if="heroRows.length"
        eyebrow="Tarifs TTC"
        title="Formules les plus demandées"
        :rows="heroRows"
        note="TVA 10 % incluse · majorations non cumulables"
        :link="{ to: '/booking', label: 'Estimer ma mise à disposition' }"
      />
    </template>
  </SharedPageHero>

  <BusinessOperation :scale-link="false" />

  <!-- Barème complet -->
  <section class="section section--sand disposal-scale">
    <v-container>
      <div v-reveal class="disposal-scale__header">
        <p class="eyebrow">Barème</p>
        <h2 class="title">Le prix selon la durée</h2>
        <p class="lead">
          Plus la durée est longue, plus l’heure revient moins cher.
          <template v-if="extraHour">Au-delà de la durée réservée, l’heure supplémentaire est à {{ formatEuros(extraHour) }} TTC.</template>
        </p>
      </div>
      <table v-reveal="100" class="scale-table">
        <caption class="d-sr-only">Barème de la mise à disposition d’un taxi moto</caption>
        <thead>
          <tr>
            <th scope="col">Durée</th>
            <th scope="col">Prix TTC</th>
            <th scope="col">Soit, par heure</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in scale" :key="row.hours" :class="{ 'scale-table__row--highlight': row.label }">
            <th scope="row">
              {{ row.hours }}&nbsp;h
              <span v-if="row.label" class="scale-table__badge">{{ row.label }}</span>
            </th>
            <td><strong>{{ row.price }}</strong></td>
            <td>{{ row.hourly }}</td>
          </tr>
        </tbody>
      </table>
      <p class="disposal-scale__note">
        Tarifs valables sur les deux premières couronnes. Conditions et paiement&nbsp;:
        <NuxtLink to="/pricing#informations" class="link-trace">informations utiles</NuxtLink>.
      </p>
    </v-container>
  </section>

  <!-- FAQ locale -->
  <section class="section disposal-faq">
    <v-container class="disposal-faq__grid">
      <div v-reveal class="disposal-faq__aside">
        <p class="eyebrow">Questions fréquentes</p>
        <h2 class="title">Mise à disposition</h2>
        <!-- Ordinateur seulement : remplit la colonne de gauche sans rallonger la page sur mobile -->
        <figure class="disposal-faq__figure">
          <NuxtImg
            src="/images/disposal/taxi-moto-attente-bureaux.webp"
            alt="Goldwing Move Taxi Moto garée devant des bureaux, en fin de journée"
            format="webp"
            width="600"
            height="800"
            sizes="300px"
            loading="lazy"
          />
          <figcaption>Votre chauffeur patiente pendant vos rendez-vous.</figcaption>
        </figure>
      </div>
      <div>
        <details v-for="item in faq" :key="item.question" class="disposal-faq__item">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </v-container>
  </section>

  <SharedSectionMoveProposal title="Nos autres services" exclude="/mise-a-disposition-taxi-moto" />

  <SharedSectionSupport>
    <template #title>Un programme sur mesure&nbsp;?</template>
  </SharedSectionSupport>
</template>

<style lang="scss" scoped>
.disposal-scale__header {
  margin-bottom: var(--space-4);

  .lead {
    margin-top: var(--space-2);
  }
}

.scale-table {
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  border-spacing: 0;
  background: #fff;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 16px var(--space-3);
    text-align: left;
    border-bottom: 1px solid var(--color-border);
  }

  tbody tr:last-child th,
  tbody tr:last-child td {
    border-bottom: 0;
  }

  thead th {
    padding-block: 12px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    background: var(--color-cream);
  }

  tbody th {
    font-weight: 500;
    color: var(--color-text);
  }

  td {
    white-space: nowrap;
    color: var(--color-text-muted);
  }

  td strong {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 400;
    color: var(--color-brand);
  }

  tbody tr {
    transition: background-color var(--duration) var(--ease-out);

    &:hover {
      background: var(--color-cream);
    }
  }

}

.scale-table__badge {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--color-brand);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  vertical-align: 2px;
}

.disposal-scale__note {
  margin-top: var(--space-3);
  font-size: 15px;
  color: var(--color-text-muted);

  a {
    font-weight: 500;
    color: var(--color-brand);
  }
}

.disposal-faq__grid {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 2.25fr);
    gap: var(--space-8);
    align-items: start;
  }
}

.disposal-faq__figure {
  display: none;

  @media (min-width: 1024px) {
    display: block;
    margin-top: var(--space-4);
  }

  img {
    display: block;
    width: 100%;
    max-width: 300px;
    height: auto;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
  }

  figcaption {
    margin-top: 12px;
    max-width: 30ch;
    font-size: 14px;
    line-height: 1.5;
    color: var(--color-text-muted);
  }
}

// Même FAQ en <details> natifs que les pages de destination
.disposal-faq__item {
  border-bottom: 1px solid var(--color-border);

  summary {
    position: relative;
    display: block;
    padding: 18px 40px 18px 0;
    font-family: var(--font-display);
    font-size: 19px;
    line-height: 1.4;
    color: var(--color-text);
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      right: 6px;
      width: 14px;
      height: 1.5px;
      background: var(--color-brand);
      transition: transform var(--duration) var(--ease-out);
    }

    &::after {
      transform: rotate(90deg);
    }
  }

  &[open] summary::after {
    transform: rotate(0deg);
  }

  p {
    padding: 0 0 var(--space-3);
    line-height: 1.7;
    color: var(--color-text-muted);
  }
}
</style>
