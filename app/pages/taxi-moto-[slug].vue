<script setup lang="ts">
/**
 * Page d’un forfait (« taxi moto Orly », « taxi moto gare du Nord – La Défense »…), générée à partir
 * des forfaits de l’administration : une intention de recherche par page (audit SEO, gabarit B8).
 *
 * Règle : aucun fait inventé. Prix, majorations, TVA, suivi de vol ou de train, SMS d’arrivée, bagages
 * et équipements viennent de l’administration, des pages du site ou de la FAQ de production.
 * Points de rendez-vous par terminal et temps de trajet seront ajoutés quand le client les fournira.
 */
const route = useRoute();
const { prices, fetchPrices } = usePrice();

// Tarifs non chargés (API momentanément indisponible ou limitée) : un nouvel essai, puis une erreur 503
// « réessayez plus tard ». Un 404 ferait croire à Google que la page n’existe plus.
const pricesLoaded = () => Array.isArray(prices.value?.airport_prices) || Array.isArray(prices.value?.train_station_prices);
if (!pricesLoaded()) {
  await fetchPrices().catch(() => undefined);
}
if (!pricesLoaded()) {
  throw createError({ statusCode: 503, statusMessage: "Tarifs momentanément indisponibles", fatal: true });
}

const VAT_RATE = 0.1;
const SITE_URL = "https://www.movetaxi.fr";

const races = computed(() => listFixedRaces(prices.value));
const race = computed(() => races.value.find((item) => destinationSlug(item) === `taxi-moto-${route.params.slug}`));

if (!race.value) {
  throw createError({ statusCode: 404, statusMessage: "Forfait introuvable", fatal: true });
}

const current = computed(() => race.value!);
const from = computed(() => current.value.from_location);
const to = computed(() => current.value.to_location);
const toShort = computed(() => shortPlace(to.value));
const fromParis = computed(() => from.value.trim().toLowerCase() === "paris");
const isAirport = computed(() => current.value.kind === "airport");
const separator = computed(() => (current.value.bidirectional ? "↔" : "–"));
// Dans une phrase : « de la gare du Nord », « de Paris » (les noms propres de lieux gardent leur forme)
const inSentence = (place: string) => place.replace(/^Gare\b/, "la gare");
const routePhrase = computed(() =>
  fromParis.value ? `entre Paris et ${toShort.value}` : `de ${inSentence(from.value)} à ${toShort.value}`
);

// Prix : forfait HT de l’administration, TTC calculé (transport de personnes : TVA 10 %)
const ht = computed(() => Number(current.value.amount));
const ttc = (amount: number) => Math.round(amount * (1 + VAT_RATE) * 100) / 100;
const settings = computed(() => prices.value?.setting_prices ?? {});

// Grille par créneau : majorations non cumulables, appliquées au forfait
const priceGrid = computed(() => {
  const rate = (value: unknown) => Number(value) || 0;
  const rows = [
    { label: "En semaine, de 7 h à 21 h", detail: "Forfait de base", surcharge: 0 },
    { label: "La nuit, de 21 h à 7 h", detail: "Majoration de nuit", surcharge: rate(settings.value.night_surcharge_rate) },
    { label: "Samedi, dimanche et jours fériés", detail: "Majoration week-end", surcharge: rate(settings.value.weekend_holiday_surcharge_rate) },
    { label: "Réservée moins d’une heure avant", detail: "Majoration dernière minute", surcharge: rate(settings.value.late_booking_surcharge_rate) },
  ];
  return rows
    .filter((row, index) => index === 0 || row.surcharge > 0)
    .map((row) => {
      const amount = Math.round(ht.value * (1 + row.surcharge / 100) * 100) / 100;
      return { ...row, ht: formatEuros(amount), ttc: formatEuros(ttc(amount)) };
    });
});

// Quelques mots sur chaque lieu (informations publiques, sans engagement de service)
const PLACE_NOTES: Record<string, string> = {
  Paris: "Prise en charge à l’adresse de votre choix dans Paris : domicile, bureau ou hôtel.",
  Orly: "Paris-Orly, au sud de Paris, est le deuxième aéroport de la région parisienne.",
  "Roissy-CDG": "Roissy-Charles-de-Gaulle, au nord-est de Paris, est le premier aéroport de France.",
  "Le Bourget": "Le Bourget, au nord de Paris, est l’aéroport parisien de l’aviation d’affaires.",
  "La Défense": "La Défense, à l’ouest de Paris, est le grand quartier d’affaires de la région parisienne.",
  "Paris Expo": "Paris Expo Porte de Versailles, dans le 15e arrondissement, accueille salons et congrès.",
  "Gare du Nord": "La gare du Nord dessert le nord de la France, la Belgique et Londres.",
  "Gare de Lyon": "La gare de Lyon dessert le sud-est de la France, la Suisse et l’Italie.",
  "Gare Montparnasse": "La gare Montparnasse dessert l’ouest et le sud-ouest de la France.",
};
const noteFor = (place: string) => PLACE_NOTES[shortPlace(place)] ?? PLACE_NOTES[place] ?? "";

// Titres : lieu + prix TTC (formule recommandée par l’audit, B6)
const h1 = computed(() =>
  fromParis.value ? `Taxi moto ${toShort.value} ${separator.value} Paris` : `Taxi moto ${from.value} ${separator.value} ${toShort.value}`
);
const seoTitle = computed(() =>
  fromParis.value
    ? `Taxi moto ${toShort.value} : forfait ${formatEuros(ttc(ht.value))} TTC`
    : // Trajets depuis une gare : nom plus long, on garde le prix sans « TTC » (précisé dans la description)
      `Taxi moto ${inSentence(from.value).replace(/^la /, "")} – ${toShort.value} : ${formatEuros(ttc(ht.value))}`
);
const seoDescription = computed(
  () =>
    `Taxi moto ${routePhrase.value} : forfait de ${formatEuros(ttc(ht.value))} TTC. ` +
    `${isAirport.value ? "Numéro de vol suivi" : "Numéro de train suivi"}, casque et gilet airbag fournis. Réservation en ligne 24 h/24.`
);

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
});

// Repères du hero
const heroHighlights = computed(() => [
  { icon: "mdi-tag-check-outline", label: `Forfait ${formatEuros(ht.value)} HT, connu à la réservation` },
  { icon: isAirport.value ? "mdi-airplane" : "mdi-train", label: isAirport.value ? "Numéro de vol suivi en temps réel" : "Numéro de train suivi en temps réel" },
  { icon: "mdi-shield-check-outline", label: "Casque, veste, gants et gilet airbag fournis" },
]);

const heroRows = computed(() =>
  priceGrid.value.map((row) => ({ label: row.label, detail: `${row.ht} HT`, value: row.ttc }))
);

// Déroulé de la course (FAQ de production et pages du site)
const steps = computed(() => [
  {
    icon: "mdi-tag-check-outline",
    title: "Réservez en ligne",
    text: "24 h/24 et 7 j/7 : le prix s’affiche avant de confirmer, majorations comprises.",
  },
  {
    icon: isAirport.value ? "mdi-airplane" : "mdi-train",
    title: isAirport.value ? "Indiquez votre numéro de vol" : "Indiquez votre numéro de train",
    text: "Votre chauffeur suit son évolution en temps réel et s’adapte à l’avance comme au retard.",
  },
  {
    icon: "mdi-email-check-outline",
    title: "Soyez prévenu à son arrivée",
    text: "Un SMS vous donne le nom du chauffeur, la plaque de la moto et son numéro de téléphone.",
  },
  {
    icon: "mdi-shield-check-outline",
    title: "Équipé, vous partez",
    text: "Casque homologué, veste, gants et gilet airbag sont fournis, ainsi qu’une protection contre la pluie.",
  },
]);

// FAQ locale (réponses tirées de la FAQ et des conditions du site) + balisage FAQPage sur cette seule page
const faq = computed(() => [
  {
    question: `Combien coûte un taxi moto ${routePhrase.value} ?`,
    answer: `Le forfait est de ${formatEuros(ht.value)} HT, soit ${formatEuros(ttc(ht.value))} TTC (TVA de 10 % sur le transport de personnes). La nuit, le week-end et pour une réservation à moins d’une heure, une majoration s’applique ; les majorations ne se cumulent pas et le montant s’affiche avant de confirmer.`,
  },
  {
    question: isAirport.value ? "Que se passe-t-il si mon vol a du retard ?" : "Que se passe-t-il si mon train a du retard ?",
    answer: `Indiquez votre numéro de ${isAirport.value ? "vol" : "train"} à la réservation : votre chauffeur suit son évolution en temps réel et adapte l’heure de prise en charge, en cas de retard comme d’avance.`,
  },
  {
    question: "Quels bagages puis-je emporter ?",
    answer: "Un bagage cabine d’environ 10 kg, ainsi qu’un petit sac ou une mallette d’ordinateur. Pour votre sécurité, le chauffeur peut refuser un bagage trop volumineux ou trop lourd.",
  },
  {
    question: "Comment saurai-je que mon chauffeur est arrivé ?",
    answer: "Vous recevez un SMS dès qu’il est sur le lieu de prise en charge, avec son nom, la plaque de la moto et son numéro de téléphone.",
  },
  {
    question: "Puis-je annuler ma réservation ?",
    answer: "Oui, l’annulation est gratuite jusqu’à 24 heures avant la prise en charge.",
  },
]);

// Autres forfaits : maillage entre pages de destination
const others = computed(() =>
  races.value
    .filter((item) => destinationSlug(item) !== destinationSlug(current.value))
    .map((item) => ({
      to: destinationPath(item),
      label: item.from_location.trim().toLowerCase() === "paris" ? `Paris – ${shortPlace(item.to_location)}` : `${item.from_location} – ${shortPlace(item.to_location)}`,
      price: formatEuros(ttc(Number(item.amount))),
    }))
);

const pageUrl = computed(() => `${SITE_URL}${destinationPath(current.value)}`);

useHead({
  script: [
    {
      type: "application/ld+json",
      key: "destination",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TaxiService",
              "@id": `${pageUrl.value}#service`,
              name: h1.value,
              url: pageUrl.value,
              serviceType: "Taxi moto",
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: [from.value, to.value].map((name) => ({ "@type": "Place", name })),
              offers: {
                "@type": "Offer",
                name: `Forfait ${from.value} – ${to.value}`,
                url: pageUrl.value,
                priceCurrency: "EUR",
                price: ttc(ht.value),
                priceSpecification: {
                  "@type": "PriceSpecification",
                  price: ttc(ht.value),
                  priceCurrency: "EUR",
                  valueAddedTaxIncluded: true,
                },
                offeredBy: { "@id": `${SITE_URL}/#organization` },
              },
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
    eyebrow="Forfait taxi moto"
    :title="h1"
    :lead="`${routePhrase.charAt(0).toUpperCase()}${routePhrase.slice(1)}, à l’arrière d’une Honda Goldwing avec un chauffeur professionnel : un forfait de ${formatEuros(ttc(ht))} TTC, connu dès la réservation.`"
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Tarifs', to: '/pricing' }, { label: fromParis ? `Paris – ${toShort}` : `${from} – ${toShort}` }]"
  >
    <template #actions>
      <v-btn to="/booking" class="btn btn-primary" flat>Réserver ce trajet</v-btn>
      <v-btn href="tel:+33681937825" class="btn" variant="text" prepend-icon="mdi-phone-outline">06 81 93 78 25</v-btn>
    </template>
    <template #aside>
      <SharedHeroCard
        eyebrow="Prix du forfait, TTC"
        :title="fromParis ? `Paris – ${toShort}` : `${from} – ${toShort}`"
        :rows="heroRows"
        note="Majorations non cumulables · TVA 10 %"
        :link="{ to: '/booking', label: 'Estimer mon trajet' }"
      />
    </template>
  </SharedPageHero>

  <!-- Le trajet : départ, arrivée, ce qu’il faut savoir des deux lieux -->
  <section class="section destination-route">
    <v-container class="destination-route__grid">
      <div v-reveal>
        <p class="eyebrow">Le trajet</p>
        <h2 class="title">{{ fromParis ? `De Paris à ${toShort}, sans les embouteillages` : `De ${inSentence(from)} à ${toShort}, sans les embouteillages` }}</h2>
        <p class="lead">
          À moto, votre chauffeur se faufile là où la voiture reste bloquée. Le prix est fixé à la
          réservation&nbsp;: {{ formatEuros(ht) }} HT, soit {{ formatEuros(ttc(ht)) }} TTC en semaine et en journée.
        </p>
      </div>
      <ol v-reveal="120" class="destination-stops" :aria-label="`Trajet ${from} – ${to}`">
        <li class="destination-stop destination-stop--from">
          <p class="destination-stop__label">Départ</p>
          <p class="destination-stop__place">{{ from }}</p>
          <p v-if="noteFor(from)" class="destination-stop__note">{{ noteFor(from) }}</p>
        </li>
        <li class="destination-stop destination-stop--to">
          <p class="destination-stop__label">Arrivée</p>
          <p class="destination-stop__place">{{ to }}</p>
          <p v-if="noteFor(to)" class="destination-stop__note">{{ noteFor(to) }}</p>
        </li>
      </ol>
    </v-container>
  </section>

  <!-- Prix par créneau -->
  <section class="section section--sand destination-prices">
    <v-container>
      <div v-reveal class="destination-prices__header">
        <p class="eyebrow">Tarifs</p>
        <h2 class="title">Le prix selon l’heure et le jour</h2>
        <p class="lead">
          Une seule majoration s’applique à la fois. Le montant exact s’affiche avant de confirmer votre réservation.
        </p>
      </div>
      <table v-reveal="100" class="price-grid">
        <caption class="d-sr-only">Prix du forfait {{ from }} – {{ to }} selon le créneau</caption>
        <thead>
          <tr>
            <th scope="col">Créneau</th>
            <th scope="col">Hors taxes</th>
            <th scope="col">TTC</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in priceGrid" :key="row.label">
            <th scope="row">
              {{ row.label }}
              <span>{{ row.surcharge ? `${row.detail} : +${row.surcharge} %` : row.detail }}</span>
            </th>
            <td>{{ row.ht }}</td>
            <td><strong>{{ row.ttc }}</strong></td>
          </tr>
        </tbody>
      </table>
      <p class="destination-prices__note">
        <span>
          Paiement par carte sur place, en espèces, ou par virement pour
          l’<NuxtLink to="/business" class="link-trace">offre entreprises</NuxtLink>.
        </span>
        <NuxtLink to="/pricing" class="link-trace">Voir tous les tarifs</NuxtLink>
      </p>
    </v-container>
  </section>

  <!-- Déroulé de la course -->
  <section class="section destination-steps">
    <v-container>
      <div v-reveal>
        <p class="eyebrow">Comment ça se passe</p>
        <h2 class="title">Votre course, étape par étape</h2>
      </div>
      <ol class="destination-steps__list">
        <li v-for="(step, index) in steps" :key="step.title" v-reveal="index * 100" class="destination-step">
          <span class="destination-step__icon" aria-hidden="true">
            <v-icon :icon="step.icon" size="22" />
          </span>
          <h3 class="destination-step__title">{{ step.title }}</h3>
          <p class="destination-step__text">{{ step.text }}</p>
        </li>
      </ol>
      <p class="destination-steps__more">
        <NuxtLink to="/equipments/security" class="link-trace">Nos équipements de sécurité</NuxtLink>
        <span aria-hidden="true">·</span>
        <NuxtLink to="/equipments/vehicles" class="link-trace">Nos Honda Goldwing</NuxtLink>
      </p>
    </v-container>
  </section>

  <!-- FAQ locale : réponses rendues côté serveur, dans le HTML -->
  <section class="section section--sand destination-faq">
    <v-container class="destination-faq__grid">
      <div v-reveal>
        <p class="eyebrow">Questions fréquentes</p>
        <h2 class="title">Taxi moto {{ fromParis ? `Paris – ${toShort}` : `${from} – ${toShort}` }}</h2>
      </div>
      <div class="destination-faq__list">
        <details v-for="item in faq" :key="item.question" class="destination-faq__item">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </v-container>
  </section>

  <!-- Autres forfaits -->
  <section v-if="others.length" class="section destination-others">
    <v-container>
      <div v-reveal>
        <p class="eyebrow">Nos autres forfaits</p>
        <h2 class="title">Aéroports, gares et quartiers d’affaires</h2>
      </div>
      <ul class="destination-others__list">
        <li v-for="item in others" :key="item.to">
          <NuxtLink :to="item.to" class="destination-link">
            <span class="destination-link__label">Taxi moto {{ item.label }}</span>
            <span class="destination-link__price">{{ item.price }} <small>TTC</small></span>
            <v-icon icon="mdi-arrow-right" size="18" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </v-container>
  </section>

  <SharedSectionSupport>
    <template #title>Une question sur ce trajet&nbsp;?</template>
  </SharedSectionSupport>
</template>

<style lang="scss" scoped>
.destination-route__grid {
  display: grid;
  gap: var(--space-6);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: var(--space-8);
  }

  .lead {
    margin-top: var(--space-3);
  }
}

// Itinéraire vertical : anneau doré au départ, point bordeaux à l’arrivée (même langage que la page tarifs)
.destination-stops {
  position: relative;
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: var(--space-4) var(--space-4) var(--space-4) calc(var(--space-4) + 28px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  box-shadow: var(--shadow-card);
  list-style: none;
}

.destination-stop {
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 4px;
    left: -28px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }
}

.destination-stop--from {
  &::before {
    border: 1.5px solid var(--color-accent);
    background: #fff;
  }

  &::after {
    content: "";
    position: absolute;
    top: 22px;
    bottom: calc(-1 * var(--space-4) - 4px);
    left: -22.5px;
    border-left: 1px dashed var(--color-accent);
  }
}

.destination-stop--to::before {
  background: var(--color-brand);
  box-shadow: 0 0 0 4px var(--color-brand-soft);
}

.destination-stop__label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.destination-stop__place {
  margin-top: 2px;
  font-family: var(--font-display);
  font-size: 26px;
  line-height: 1.2;
  color: var(--color-text);
}

.destination-stop__note {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.destination-prices__header {
  margin-bottom: var(--space-4);

  .lead {
    margin-top: var(--space-2);
  }
}

// Grille des prix : tableau sobre, chiffres alignés
.price-grid {
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  border-spacing: 0;
  background: #fff;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 18px var(--space-3);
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

    span {
      display: block;
      margin-top: 2px;
      font-size: 13px;
      font-weight: 400;
      color: var(--color-text-muted);
    }
  }

  td {
    white-space: nowrap;
    color: var(--color-text-muted);
  }

  td strong {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 400;
    color: var(--color-brand);
  }

  td:not(:last-child) {
    @media (max-width: 599.98px) {
      display: none;
    }
  }

  thead th:nth-child(2) {
    @media (max-width: 599.98px) {
      display: none;
    }
  }
}

.destination-prices__note {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-1) var(--space-3);
  margin-top: var(--space-3);
  font-size: 15px;
  color: var(--color-text-muted);

  a {
    color: var(--color-brand);
    font-weight: 500;
  }
}

.destination-steps__list {
  display: grid;
  gap: var(--space-3);
  margin: var(--space-6) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.destination-step {
  transition:
    transform var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out);

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-card);
  }
  padding: var(--space-4) var(--space-3);
  border-top: 2px solid var(--color-brand);
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  background: #fff;
}

.destination-step__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.destination-step__title {
  margin-top: var(--space-2);
  font-size: 21px;
  line-height: 1.3;
}

.destination-step__text {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.65;
  color: var(--color-text-muted);
}

.destination-steps__more {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-top: var(--space-4);
  color: var(--color-text-muted);

  a {
    font-weight: 500;
    color: var(--color-brand);
  }
}

.destination-faq__grid {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 0.75fr) minmax(0, 2.25fr);
    gap: var(--space-8);
    align-items: start;
  }
}

// FAQ en <details> natifs : ouverts sans JavaScript, contenu présent dans le HTML
.destination-faq__item {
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

    // Signe + / − dessiné en CSS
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

.destination-others__list {
  display: grid;
  gap: 12px;
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;

  @media (min-width: 840px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.destination-link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 64px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #fff;
  transition:
    border-color var(--duration) var(--ease-out),
    box-shadow var(--duration) var(--ease-out);

  .v-icon {
    color: var(--color-brand);
    transition: transform var(--duration) var(--ease-out);
  }

  &:hover {
    border-color: var(--color-accent);
    box-shadow: var(--shadow-card);

    .v-icon {
      transform: translateX(4px);
    }
  }
}

.destination-link__label {
  flex: 1;
  font-family: var(--font-display);
  font-size: 19px;
  color: var(--color-text);
}

.destination-link__price {
  font-variant-numeric: tabular-nums;
  color: var(--color-brand);
  font-weight: 500;

  small {
    font-size: 11px;
    color: var(--color-text-muted);
  }
}
</style>
