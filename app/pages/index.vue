<script setup lang="ts">
definePageMeta({ headerOverlay: true });

useSeoMeta({
  title: "Taxi moto à Paris et en Île-de-France",
  description: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
  ogTitle: "Taxi moto à Paris et en Île-de-France",
  ogDescription: "Move Taxi Moto, votre taxi moto à Paris et en Île-de-France : trajets vers les aéroports et les gares, mise à disposition, tarifs connus dès la réservation.",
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
  { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu'à 24 h avant" },
  { icon: "mdi-shield-check-outline", label: "Casque et équipements de sécurité fournis" },
];
</script>

<template>
  <section ref="hero" class="hero">
    <div class="hero__media" aria-hidden="true">
      <!-- Image LCP : préchargée, prioritaire, WebP à la taille de l'écran.
           Photo 1512 × 902 : assez haute pour couvrir le hero sans être agrandie (l'ancienne,
           1512 × 528, était étirée ×1,8 sur ordinateur et ×2,9 sur mobile, d'où la pixellisation).
           Sur mobile, elle ne couvre que le haut du hero (≈ 640 px), d'où une largeur utile de ~1 080 px. -->
      <NuxtPicture
        src="/images/auth/banner.webp"
        alt=""
        sizes="xs:1080px sm:1080px md:1080px lg:100vw xl:100vw"
        format="webp"
        legacy-format="webp"
        preload
        loading="eager"
        fetchpriority="high"
        :img-attrs="{ class: 'hero__image' }"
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
          rejoignez aéroports, gares et rendez-vous à l'heure, en toute sérénité.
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
          <span><strong>{{ rating.average }}/5</strong> · {{ rating.count }} avis {{ rating.source === "google" ? "Google" : "clients" }}</span>
          <span class="hero__rating-link">Voir les avis</span>
          <span class="d-sr-only">sur Google (nouvel onglet)</span>
        </a>
        <div class="hero__actions">
          <v-btn to="/pricing" class="btn btn-light" variant="text">Voir les tarifs</v-btn>
          <a class="hero__phone" href="tel:+33681937825">
            <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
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
  <SharedSectionMoveProposal title="Nos services" />
  <HomeServices />
  <HomeStatement />
  <HomeSteps />
  <SharedSectionReviews />
  <HomeCoverage />
  <SharedSectionQuestions structured-data />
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

  @media (min-width: 1024px) {
    &::after {
      background: linear-gradient(90deg, rgba(22, 19, 15, 0.78) 0%, rgba(22, 19, 15, 0.45) 45%, rgba(22, 19, 15, 0.08) 100%);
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
