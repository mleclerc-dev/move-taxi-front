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

const SITE_URL = "https://www.movetaxi.fr";

const races = computed(() => listDestinationPages(prices.value));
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
// Photo du lieu (Orly, Roissy-CDG…) ; sinon, vidéo du trajet vue de la place passager
const photo = computed(() => destinationPhoto(current.value));
// Textes saisis dans l’administration pour cette langue ; un champ vide reprend le texte par défaut
const { $isEnglish } = useNuxtApp();
const pageText = computed(() => current.value.page_content?.[$isEnglish ? "en" : "fr"] ?? {});
const withPrice = (text: string) => text.replaceAll("{prix}", formatEuros(Number(current.value.amount)));
const customText = (field: "seo_title" | "seo_description" | "intro" | "meeting_point" | "duration_day" | "duration_peak") => {
  const text = pageText.value[field];
  return text ? withPrice(text) : null;
};
// Contenu éditorial du lieu (présentation, conseils, questions propres) : utils/destinationGuide.ts
const defaultGuide = computed(() =>
  destinationGuide(fromParis.value ? toShort.value : shortPlace(to.value), current.value.kind)
);
const guide = computed(() => ({
  intro: customText("intro") ?? defaultGuide.value.intro,
  place: pageText.value.tips?.length
    ? pageText.value.tips.map((tip) => ({
        icon: tip.icon || "mdi-information-outline",
        title: withPrice(tip.title),
        text: withPrice(tip.text),
      }))
    : defaultGuide.value.place,
  faq: pageText.value.questions?.length
    ? pageText.value.questions.map((item) => ({ question: withPrice(item.question), answer: withPrice(item.answer) }))
    : defaultGuide.value.faq,
}));
// Informations pratiques : affichées seulement quand elles sont renseignées dans l’administration
const practicalInfo = computed(() =>
  [
    { label: "Point de rendez-vous", value: customText("meeting_point") },
    { label: "Durée en journée", value: customText("duration_day") },
    { label: "Durée aux heures de pointe", value: customText("duration_peak") },
  ].filter((row) => row.value)
);
const guideBlocks = computed(() => [...guide.value.place, ...commonGuideBlocks(current.value.kind, fromParis.value)]);
const separator = computed(() => "–");
// Dans une phrase : « de la gare du Nord », « de Paris » (les noms propres de lieux gardent leur forme)
const inSentence = (place: string) => place.replace(/^Gare\b/, "la gare");
const routePhrase = computed(() =>
  fromParis.value ? `entre Paris et ${toShort.value}` : `de ${inSentence(from.value)} à ${toShort.value}`
);

// Prix : le forfait de l’administration est un montant TTC (TVA de 10 % incluse)
const price = computed(() => Number(current.value.amount));
const settings = computed(() => prices.value?.setting_prices ?? {});

// Grille par créneau : majorations non cumulables (en % ou en €, réglées dans l’administration)
const priceGrid = computed(() => {
  const rows: Array<{ label: string; detail: string; short: string; key: SurchargeKey | null }> = [
    { label: "Du lundi au samedi, de 7 h à 21 h", detail: "Forfait de base", short: "Forfait de base", key: null },
    { label: "La nuit, de 21 h à 7 h", detail: "Majoration de nuit", short: "Majoration de nuit", key: "night" },
    { label: "Dimanche et jours fériés", detail: "Majoration dimanche et jours fériés", short: "Majoration dimanche", key: "weekend_holiday" },
  ];
  return rows
    .filter((row) => !row.key || surchargeRate(settings.value, row.key) > 0)
    .map((row) => ({
      ...row,
      surcharge: row.key ? surchargeLabel(settings.value, row.key, $isEnglish) : null,
      price: formatEuros(row.key ? withSurcharge(price.value, settings.value, row.key) : price.value),
    }));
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
const seoTitle = computed(
  () =>
    customText("seo_title") ??
    (fromParis.value
      ? `Taxi moto ${toShort.value} : forfait ${formatEuros(price.value)} TTC`
      : // Trajets depuis une gare : nom plus long, on garde le prix sans « TTC » (précisé dans la description)
        `Taxi moto ${inSentence(from.value).replace(/^la /, "")} – ${toShort.value} : ${formatEuros(price.value)}`)
);
const seoDescription = computed(
  () =>
    customText("seo_description") ??
    `Taxi moto ${routePhrase.value} : forfait de ${formatEuros(price.value)} TTC. ` +
      `${isAirport.value ? "Numéro de vol suivi" : "Numéro de train suivi"}, casque et gilet airbag fournis. Réservation en ligne 24 h/24.`
);

// Partage : photo du lieu quand elle existe, sinon l’image générique du site
const shareImage = computed(() => `https://www.movetaxi.fr${photo.value?.og ?? "/images/og-image.jpg"}`);
useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogImage: () => shareImage.value,
  ogImageAlt: () => photo.value?.alt ?? "Passager et chauffeur Move Taxi Moto sur un boulevard parisien",
  twitterImage: () => shareImage.value,
});

// Repères du hero
const heroHighlights = computed(() => [
  { icon: "mdi-tag-check-outline", label: `Forfait ${formatEuros(price.value)} TTC, connu à la réservation` },
  { icon: isAirport.value ? "mdi-airplane" : "mdi-train", label: isAirport.value ? "Numéro de vol suivi en temps réel" : "Numéro de train suivi en temps réel" },
  { icon: "mdi-shield-check-outline", label: "Casque, veste, gants et gilet airbag fournis" },
]);

const heroRows = computed(() =>
  priceGrid.value.map((row) => ({ label: row.label, detail: row.short, value: row.price }))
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
    answer: `Le forfait est de ${formatEuros(price.value)} TTC (TVA de 10 % incluse). La nuit, le dimanche, les jours fériés et pour une réservation à moins d’une heure, une majoration s’applique ; les majorations ne se cumulent pas et le montant s’affiche avant de confirmer.`,
  },
  // Questions propres au lieu (terminal, horaires…)
  ...guide.value.faq,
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
    answer: "Oui, l’annulation est gratuite jusqu’à 1 heure avant la prise en charge.",
  },
]);

// Autres forfaits : maillage entre pages de destination
const others = computed(() =>
  races.value
    .filter((item) => destinationSlug(item) !== destinationSlug(current.value))
    .map((item) => ({
      to: destinationPath(item),
      label: item.from_location.trim().toLowerCase() === "paris" ? `Paris – ${shortPlace(item.to_location)}` : `${item.from_location} – ${shortPlace(item.to_location)}`,
      price: formatEuros(Number(item.amount)),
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
                price: price.value,
                priceSpecification: {
                  "@type": "PriceSpecification",
                  price: price.value,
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
        }).replace(/</g, "\\u003c")
      ),
    },
  ],
});
</script>

<template>
  <SharedPageHero
    eyebrow="Forfait taxi moto"
    :title="h1"
    :lead="`${routePhrase.charAt(0).toUpperCase()}${routePhrase.slice(1)}, à l’arrière d’une Honda Goldwing avec un chauffeur professionnel : un forfait de ${formatEuros(price)} TTC, connu dès la réservation.`"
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
        note="Majorations non cumulables · TVA 10 % incluse"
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
          réservation&nbsp;: {{ formatEuros(price) }} TTC en semaine et en journée.
        </p>
        <p class="destination-route__intro">{{ guide.intro }}</p>
        <dl v-if="practicalInfo.length" class="destination-route__facts">
          <div v-for="fact in practicalInfo" :key="fact.label">
            <dt>{{ fact.label }}</dt>
            <dd>{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
      <!-- Visuel du trajet : photo du lieu ou vidéo embarquée, l’itinéraire posé dessus -->
      <div v-reveal="120" class="destination-visual">
        <div class="destination-visual__media">
          <NuxtImg
            v-if="photo"
            :src="photo.src"
            :alt="photo.alt"
            format="webp"
            width="900"
            height="1125"
            sizes="xs:100vw md:60vw lg:440px"
            loading="lazy"
          />
          <SharedAmbientVideo
            v-else
            src="/videos/trajet-passager.mp4"
            poster="/images/home/trajet-passager.webp"
            label="la vidéo d’un trajet filmé depuis la place passager"
          />
        </div>
        <ol class="destination-stops" :aria-label="`Trajet ${from} – ${to}`">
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
      </div>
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
            <th scope="col">Prix TTC</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in priceGrid" :key="row.label">
            <th scope="row">
              {{ row.label }}
              <span>{{ row.surcharge ? `${row.detail} : ${row.surcharge}` : row.detail }}</span>
            </th>
            <td><strong>{{ row.price }}</strong></td>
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

  <!-- Bon à savoir : conseils du lieu puis conseils communs au type de trajet (rendu serveur, indexable) -->
  <section class="section destination-guide" aria-labelledby="destination-guide-title">
    <v-container>
      <div v-reveal class="destination-guide__header">
        <p class="eyebrow">Bon à savoir</p>
        <h2 id="destination-guide-title" class="title">Préparer votre trajet vers {{ inSentence(toShort) }}</h2>
      </div>
      <ul class="destination-guide__grid">
        <li v-for="(block, index) in guideBlocks" :key="block.title" v-reveal="index * 80" class="destination-guide__item">
          <span class="destination-guide__icon" aria-hidden="true"><v-icon :icon="block.icon" size="22" /></span>
          <h3 class="destination-guide__title">{{ block.title }}</h3>
          <p class="destination-guide__text">{{ block.text }}</p>
        </li>
      </ul>
    </v-container>
  </section>

  <!-- FAQ locale : réponses rendues côté serveur, dans le HTML -->
  <section class="section section--sand destination-faq">
    <v-container class="destination-faq__grid">
      <div v-reveal>
        <p class="eyebrow">Questions fréquentes</p>
        <!-- Espace insécable avant le tiret : il ne commence jamais une ligne -->
        <h2 class="title destination-faq__title">Taxi moto {{ fromParis ? `Paris\u00A0– ${toShort}` : `${from}\u00A0– ${toShort}` }}</h2>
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
.destination-route__facts {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);

  dt {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  dd {
    margin: 2px 0 0;
    font-size: 17px;
    color: var(--color-ink);
  }
}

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

// Photo (ou vidéo) du trajet en portrait, la carte d’itinéraire posée en bas à gauche
.destination-visual {
  position: relative;
  width: 100%;
  max-width: 560px;
  justify-self: center;

  @media (min-width: 1024px) {
    justify-self: end;
    // Laisse la place à la carte qui déborde à gauche de la photo
    padding-left: 96px;
  }
}

.destination-visual__media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  border-radius: var(--radius-lg);
  background: var(--color-sand);
  box-shadow: var(--shadow-raised);

  img {
    display: block;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
  }

  // Bouton pause en haut à droite : la carte d’itinéraire couvre le bas
  :deep(.ambient-video) {
    --ambient-toggle-top: 12px;
    --ambient-toggle-bottom: auto;
  }
}

.destination-visual .destination-stops {
  // Mobile : la carte remonte sur le bas de la photo
  margin: -72px var(--space-2) 0;

  @media (min-width: 1024px) {
    position: absolute;
    left: 0;
    bottom: -40px;
    // Couvre au plus le tiers bas gauche de la photo
    width: min(300px, 62%);
    padding: var(--space-3) var(--space-3) var(--space-3) calc(var(--space-3) + 28px);
    margin: 0;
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
  align-items: center;
  gap: 0 14px;
  margin-top: var(--space-4);
  color: var(--color-text-muted);

  // Liens isolés : zone tactile de 44 px
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: 500;
    color: var(--color-brand);
  }

  // Mobile : un lien par ligne, sans séparateur orphelin en fin de ligne
  @media (max-width: 599.98px) {
    flex-direction: column;
    align-items: flex-start;

    span {
      display: none;
    }
  }
}

// « Voir tous les tarifs » : lien isolé, zone tactile de 44 px
.destination-prices__note > a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

.destination-faq__grid {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    // Colonne du titre assez large pour « Taxi moto Paris – Gare de Lyon » sur deux lignes
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: var(--space-8);
    align-items: start;
  }
}

// FAQ en <details> natifs : ouverts sans JavaScript, contenu présent dans le HTML
.destination-route__intro {
  margin-top: var(--space-2);
  max-width: 60ch;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.destination-guide__header {
  margin-bottom: var(--space-6);
}

// Conseils en grille : 1 colonne sur mobile, 2 sur tablette, 3 sur ordinateur
.destination-guide__grid {
  display: grid;
  gap: var(--space-3);
  padding: 0;
  list-style: none;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.destination-guide__item {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
}

.destination-guide__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
}

.destination-guide__title {
  margin-top: var(--space-2);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 400;
  line-height: 1.3;
}

.destination-guide__text {
  margin-top: var(--space-1);
  line-height: 1.7;
  color: var(--color-text-muted);
}

.destination-faq__title {
  font-size: clamp(30px, 2.8vw, 40px);
  text-wrap: balance;
}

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
    font-size: 12px;
    color: var(--color-text-muted);
  }
}
</style>
