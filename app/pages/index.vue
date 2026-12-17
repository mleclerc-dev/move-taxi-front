<script setup lang="ts">
definePageMeta({ headerOverlay: true });

useSeoMeta({
  title: "Taxi moto à Paris et en Île-de-France",
  description: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
  ogTitle: "Taxi moto à Paris et en Île-de-France",
  ogDescription: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
});

// Image LCP du hero, une par format :
// - téléphone : photo de repli (rue du Marais au petit matin), sans vidéo pour ménager le forfait data ;
// - tablette et ordinateur : première image de la vidéo, à sa taille native, servie telle quelle.
// Chaque format ne précharge que sa propre image.
const img = useImage();
const HERO_PHONE = "(max-width: 599.98px)";
const HERO_TABLET = "(min-width: 600px) and (max-width: 1023.98px)";
// Sous le voile sombre, 828 px suffisent même sur écran ×3 (source légèrement lissée : ~80–110 Ko)
const heroPhoneSet = [640, 828]
  .map((width) => `${img("/images/home/hero-marais-haut.webp", { width, format: "webp", quality: 60 })} ${width}w`)
  .join(", ");
useHead({
  link: [
    { rel: "preload", as: "image", type: "image/webp", imagesrcset: heroPhoneSet, imagesizes: "100vw", media: HERO_PHONE, fetchpriority: "high" },
    { rel: "preload", as: "image", type: "image/webp", href: "/images/home/hero-trajet-haut.webp", media: HERO_TABLET, fetchpriority: "high" },
    { rel: "preload", as: "image", type: "image/webp", href: "/images/home/hero-trajet-large.webp", media: "(min-width: 1024px)", fetchpriority: "high" },
  ],
});

// Note réelle affichée dans le hero : fiche Google si synchronisée, sinon avis publiés
const { ratingSummary: rating } = useReview();

// Barre de réservation fixe sur mobile, une fois le hero dépassé
const hero = ref<HTMLElement | null>(null);
const showStickyBooking = ref(false);
let heroObserver: IntersectionObserver | null = null;

onMounted(() => {
  if (!hero.value) return;
  heroObserver = new IntersectionObserver(([entry]) => {
    showStickyBooking.value = !entry?.isIntersecting;
  });
  heroObserver.observe(hero.value);
});

onBeforeUnmount(() => heroObserver?.disconnect());

const highlights = [
  { icon: "mdi-tag-check-outline", label: "Prix connu dès la commande" },
  { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu’à 1 h avant" },
  { icon: "mdi-shield-check-outline", label: "Casque et équipements de sécurité fournis" },
];
</script>

<template>
  <section ref="hero" class="hero">
    <!-- Pas d’aria-hidden sur le bloc : il contient le bouton pause de la vidéo (la photo a un alt vide) -->
    <div class="hero__media">
      <picture>
        <source :media="HERO_PHONE" :srcset="heroPhoneSet" sizes="100vw" type="image/webp" width="828" height="1380" />
        <source :media="HERO_TABLET" srcset="/images/home/hero-trajet-haut.webp" type="image/webp" width="720" height="900" />
        <img
          class="hero__image"
          src="/images/home/hero-trajet-large.webp"
          alt=""
          width="1280"
          height="720"
          loading="eager"
          fetchpriority="high"
        />
      </picture>
      <!-- Trajet filmé à la caméra 360° (la moto se faufile dans la circulation) : fondu par-dessus sa première image.
           À partir de la tablette seulement ; AV1 en 1600 px si le navigateur le lit, H.264 en 1280 px sinon, version verticale sur tablette.
           Images très détaillées (caméra 360°, mouvement continu) : compression modérée, sinon la route se pixelise. -->
      <SharedAmbientVideo
        class="hero__video"
        :min-width="600"
        src="/videos/hero-trajet-large.mp4"
        av1-src="/videos/hero-trajet-large.av1.mp4"
        mobile-src="/videos/hero-trajet-haut.mp4"
        label="la vidéo d’un trajet dans Paris"
      />
    </div>
    <v-container class="hero__inner">
      <div class="hero__content">
        <!-- h1 : expression clé (SEO) + accroche visuelle -->
        <h1 class="hero__heading">
          <span class="eyebrow eyebrow--light">Taxi moto à Paris & en Île-de-France</span>
          <span class="hero__title">
            Traversez Paris,<br />
            sans subir le trafic.
          </span>
        </h1>
        <p class="hero__lead">
          Chauffeurs professionnels, motos confortables et équipements fournis :
          rejoignez aéroports, gares et rendez-vous à l’heure, en toute sérénité.
        </p>
        <ul class="hero__highlights">
          <li v-for="highlight in highlights" :key="highlight.label">
            <v-icon :icon="highlight.icon" size="20" aria-hidden="true" />
            {{ highlight.label }}
          </li>
        </ul>
        <!-- Note cliquable : mène aux avis de la fiche Google, principale source de clients -->
        <a
          v-if="rating"
          class="hero__rating"
          :href="rating.url ?? GOOGLE_BUSINESS.mapsUrl"
          target="_blank"
          rel="noopener"
        >
          <span class="hero__google" aria-hidden="true"><img src="/images/icons/google.svg" alt="" width="16" height="16" /></span>
          <span class="hero__stars" aria-hidden="true">★★★★★</span>
          <span><strong>{{ rating.average }}/5</strong> · {{ rating.count }} {{ rating.source === "google" ? "avis Google" : "avis clients" }}</span>
          <span class="hero__rating-link">Voir les avis</span>
          <span class="d-sr-only">sur Google (nouvel onglet)</span>
        </a>
        <div class="hero__actions">
          <v-btn to="/pricing" class="btn btn-light" variant="text">Voir les tarifs</v-btn>
          <a class="hero__phone" href="https://wa.me/33681937825" target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp au 06 81 93 78 25">
            <v-icon icon="mdi-whatsapp" size="18" aria-hidden="true" />
            06 81 93 78 25
          </a>
        </div>
      </div>
      <div class="hero__booking">
        <SharedBookingCard />
      </div>
    </v-container>
  </section>

  <HomeDestinations />
  <HomeTagline />
  <SharedSectionReviews />
  <SharedSectionMoveProposal title="Nos services" />
  <HomeServices />
  <HomeStatement />
  <HomeSteps />
  <!-- Contenu de fond (prix, sécurité, réservation) : répond aux recherches « taxi moto Paris » -->
  <HomeGuide />
  <HomeCoverage />
  <SharedSectionSupport>
    <template #title>Une question avant de réserver&nbsp;?</template>
  </SharedSectionSupport>

  <Transition name="sticky-booking">
    <div v-if="showStickyBooking" class="sticky-booking">
      <a href="tel:+33681937825" class="sticky-booking__call" aria-label="Appeler Move Taxi Moto">
        <v-icon icon="mdi-phone-outline" aria-hidden="true" />
      </a>
      <v-btn to="/booking" class="btn btn-primary sticky-booking__cta" flat>Réserver une course</v-btn>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--color-ink);
  color: var(--color-text-inverse);
}

.hero__media {
  position: absolute;
  inset: 0;
  z-index: -1;
  // Le zoom lent agrandit la photo : on la contient dans son cadre (sinon liseré clair sous la photo sur mobile)
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    // Mobile : voile + fondu vers le fond sombre du hero, sous lequel arrive le formulaire
    background:
      linear-gradient(180deg, rgba(22, 19, 15, 0.55) 0%, rgba(22, 19, 15, 0.7) 60%, var(--color-ink) 100%);
  }

  // Mobile et tablette : la photo n'occupe que le haut du hero (titre, accroche),
  // au lieu d'être étirée sur toute la hauteur avec le formulaire
  @media (max-width: 1023.98px) {
    bottom: auto;
    height: min(100%, 640px);
  }

  // Le voile passe au-dessus de la vidéo, pas le bouton pause (cf. .hero__video)
  &::after {
    z-index: 1;
    pointer-events: none;
  }

  @media (min-width: 1024px) {
    &::after {
      // Vidéo plus lumineuse et animée qu'une photo : voile renforcé à gauche (texte) et en haut (menu blanc)
      background:
        linear-gradient(180deg, rgba(22, 19, 15, 0.5) 0%, rgba(22, 19, 15, 0) 26%),
        linear-gradient(90deg, rgba(22, 19, 15, 0.82) 0%, rgba(22, 19, 15, 0.5) 45%, rgba(22, 19, 15, 0.16) 100%);
    }
  }

  // Bouton pause au-dessus du voile ; sur mobile, en haut à droite (le bas de la photo est couvert par le texte)
  .hero__video {
    --ambient-toggle-right: 16px;
    --ambient-toggle-bottom: 16px;

    :deep(.ambient-video__toggle) {
      z-index: 2;
    }

    @media (max-width: 1023.98px) {
      --ambient-toggle-top: 88px;
      --ambient-toggle-bottom: auto;
    }
  }

  :deep(picture) {
    display: block;
    width: 100%;
    height: 100%;
  }

  :deep(.hero__image) {
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    object-position: 50% 45%;
    animation: hero-zoom 24s var(--ease-out) both;
  }
}

// Zoom très lent sur la photo (désactivé si l'utilisateur réduit les animations)
@keyframes hero-zoom {
  from {
    transform: scale(1.06);
  }
  to {
    transform: scale(1);
  }
}

.hero__google {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #fff;
}

.hero__rating-link {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.hero__rating:hover .hero__rating-link {
  text-decoration-thickness: 2px;
}

.hero__rating {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  width: fit-content;
  min-height: 44px;
  margin-top: var(--space-4);
  text-decoration: none;
  font-size: 15px;
  color: var(--color-text-inverse-muted);

  strong {
    color: #fff;
    font-weight: 600;
  }
}

.hero__stars {
  letter-spacing: 2px;
  color: var(--color-accent);
}

.sticky-booking {
  position: fixed;
  inset: auto 12px calc(12px + env(safe-area-inset-bottom)) 12px;
  z-index: 1004;
  display: flex;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  // Barre claire, cohérente avec le reste du site
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-raised);

  @media (min-width: 1024px) {
    display: none;
  }
}

.sticky-booking__call {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border: 1px solid var(--color-ink);
  border-radius: var(--radius-sm);
  color: var(--color-ink);
}

.sticky-booking__cta {
  flex: 1;
}

.sticky-booking-enter-active,
.sticky-booking-leave-active {
  transition:
    transform var(--duration) var(--ease-out),
    opacity var(--duration) var(--ease-out);
}

.sticky-booking-enter-from,
.sticky-booking-leave-to {
  transform: translateY(120%);
  opacity: 0;
}

.hero__inner {
  // Les zones vides du conteneur laissent passer les clics vers le bouton pause de la vidéo
  pointer-events: none;

  > * {
    pointer-events: auto;
  }

  display: grid;
  gap: var(--space-6);
  align-items: center;
  padding-block: clamp(56px, 9vw, 128px) clamp(48px, 8vw, 104px);
}

.hero__heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-weight: 400;
}

.hero__title {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(40px, 5.6vw, 72px);
  line-height: 1.05;
  color: #fff;
}

.hero__lead {
  margin-top: var(--space-3);
  max-width: 52ch;
  font-size: clamp(17px, 1.4vw, 19px);
  line-height: 1.7;
  color: var(--color-text-inverse-muted);
}

.hero__highlights {
  display: grid;
  gap: 12px;
  margin-top: var(--space-4);

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    color: var(--color-text-inverse);

    .v-icon {
      color: var(--color-accent);
    }
  }
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.hero__phone {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  font-weight: 500;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
  color: #fff;

  &:hover {
    color: var(--color-accent);
  }
}

.hero__booking {
  display: flex;
  justify-content: center;
}

@media (min-width: 1024px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 470px);
    gap: var(--space-8);
    min-height: min(760px, calc(100svh - 80px));
  }

  .hero__booking {
    justify-content: flex-end;
  }
}
</style>
