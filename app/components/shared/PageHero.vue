<script setup lang="ts">
type Breadcrumb = { label: string; to?: string };
type Highlight = { icon: string; label: string };

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
  imageSecondary?: string;
  highlights?: Highlight[];
  breadcrumbs?: Breadcrumb[];
};

const props = withDefaults(defineProps<Props>(), {
  lead: undefined,
  image: undefined,
  imageAlt: "",
  imageSecondary: undefined,
  highlights: () => [],
  breadcrumbs: () => [],
});

const SITE_URL = "https://www.movetaxi.fr";

// Fil d’Ariane : visible + données structurées (BreadcrumbList) pour les moteurs de recherche
const trail = computed<Breadcrumb[]>(() => [{ label: "Accueil", to: "/" }, ...props.breadcrumbs]);

const route = useRoute();

// BreadcrumbList : seuls les niveaux qui ont une page sont déclarés, le dernier pointe vers la page courante
const structuredTrail = computed(() => [
  ...trail.value.slice(0, -1).filter((item) => item.to),
  { ...trail.value[trail.value.length - 1]!, to: route.path },
]);

useHead({
  script: [
    {
      type: "application/ld+json",
      key: "breadcrumb",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: structuredTrail.value.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            item: `${SITE_URL}${item.to}`,
          })),
        })
      ),
    },
  ],
});

// Tracé « point – route – point » (signature du site), dessiné au chargement
const ROUTE = "M -60 640 C 240 680, 520 650, 760 590 S 1010 420, 1090 300 S 1260 70, 1500 50";
</script>

<template>
  <section class="page-hero">
    <!-- Trame de points façon plan + tracé « point – route – point » (signature du site) -->
    <div class="page-hero__grid-texture" aria-hidden="true" />
    <svg class="page-hero__route" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <!-- Le tracé apparaît progressivement depuis la gauche : il ne croise jamais le texte franchement -->
        <linearGradient id="page-hero-route-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0.25" stop-color="currentColor" stop-opacity="0" />
          <stop offset="0.6" stop-color="currentColor" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path id="page-hero-route" class="route__line" :d="ROUTE" pathLength="1" stroke="url(#page-hero-route-fade)" />
      <circle class="route__traveler" r="5">
        <animateMotion dur="14s" begin="1.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.55 1">
          <mpath href="#page-hero-route" />
        </animateMotion>
      </circle>
    </svg>

    <v-container class="page-hero__inner">
      <nav aria-label="Fil d’Ariane" class="page-hero__breadcrumb">
        <ol>
          <li v-for="(item, index) in trail" :key="item.label">
            <NuxtLink v-if="item.to && index < trail.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
            <span v-else aria-current="page">{{ item.label }}</span>
          </li>
        </ol>
      </nav>

      <div class="page-hero__grid">
        <div class="page-hero__content">
          <h1 class="page-hero__heading">
            <span class="eyebrow hero-enter" style="--i: 0">{{ eyebrow }}</span>{{ " " }}
            <span class="page-hero__title hero-enter hero-enter--title" style="--i: 1">{{ title }}</span>
          </h1>
          <p v-if="lead" class="page-hero__lead hero-enter hero-enter--title" style="--i: 2">{{ lead }}</p>

          <div v-if="$slots.actions" class="page-hero__actions hero-enter" style="--i: 3">
            <slot name="actions" />
          </div>
        </div>

        <!-- Colonne de droite : fiche de contenu (prioritaire) ou photos -->
        <div v-if="$slots.aside" class="page-hero__aside">
          <slot name="aside" />
        </div>

        <div v-else-if="image" class="page-hero__figure" :class="{ 'page-hero__figure--duo': imageSecondary }">
          <NuxtImg
            class="page-hero__photo"
            :src="image"
            :alt="imageAlt"
            format="webp"
            sizes="380px"
            densities="x1"
            loading="eager"
            fetchpriority="high"
          />
          <NuxtImg
            v-if="imageSecondary"
            class="page-hero__photo page-hero__photo--secondary"
            :src="imageSecondary"
            alt=""
            format="webp"
            sizes="xs:46vw md:22vw lg:200px"
            loading="lazy"
          />
        </div>
      </div>

    </v-container>

    <!-- Repères clés : bandeau blanc pleine largeur, au-dessus du tracé et du panneau -->
    <div v-if="highlights.length" class="page-hero__band">
      <v-container>
        <ul class="page-hero__highlights">
          <li v-for="(item, index) in highlights" :key="item.label" class="hero-enter" :style="{ '--i': 4 + index }">
            <span class="page-hero__highlight-icon"><v-icon :icon="item.icon" size="20" aria-hidden="true" /></span>
            <span>{{ item.label }}</span>
          </li>
        </ul>
      </v-container>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.page-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--color-cream);
  border-bottom: 1px solid var(--color-border);
}

// Trame de points (comme un plan de ville), en fondu vers la gauche : fond unique crème, sans aplat
.page-hero__grid-texture {
  position: absolute;
  z-index: -2;
  inset: 0 0 0 auto;
  width: 60%;
  background-image: radial-gradient(circle, rgba(87, 16, 25, 0.22) 1.2px, transparent 1.6px);
  background-size: 22px 22px;
  background-repeat: repeat; // le reset Vuetify impose no-repeat à tous les éléments
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 55%), linear-gradient(180deg, #000 70%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(90deg, transparent 0%, #000 55%), linear-gradient(180deg, #000 70%, transparent 100%);
  mask-composite: intersect;
  pointer-events: none;
}

// Tracé décoratif
.page-hero__route {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  fill: none;
  color: var(--color-accent); // couleur reprise par le dégradé du tracé (currentColor)

  .route__line {
    stroke-width: 1.5;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    opacity: 0.6;
    animation: route-draw 1.8s var(--ease-out) 0.2s forwards;
  }

  .route__traveler {
    fill: var(--color-brand);
  }
}

@keyframes route-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.page-hero__inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding-top: var(--space-3);
  padding-bottom: var(--space-6);
}

.page-hero__breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 8px;
  padding: 0;

  // Zone cliquable de 44 px pour les liens du fil d'Ariane
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
  font-size: 13px;
  color: var(--color-text-muted);

  li + li::before {
    content: "/";
    margin-right: 8px;
    opacity: 0.6;
  }

  a:hover {
    color: var(--color-brand);
  }

  [aria-current] {
    color: var(--color-text);
  }
}

.page-hero__grid {
  display: grid;
  gap: var(--space-6);
  align-items: center;
}

.page-hero__heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-weight: 400;
}

.page-hero__title {
  display: block;
  max-width: 20ch;
  font-family: var(--font-display);
  font-size: clamp(38px, 5vw, 66px);
  line-height: 1.06;
  letter-spacing: -0.015em;
  color: var(--color-ink);
  text-wrap: balance;
}

.page-hero__lead {
  margin-top: var(--space-3);
  max-width: 52ch;
  font-size: clamp(17px, 1.4vw, 19px);
  line-height: 1.7;
  color: var(--color-text-muted);
}

.page-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

// Fiche de contenu à droite
.page-hero__aside {
  justify-self: stretch;
  width: 100%;
  max-width: 460px;
}

// Photos : une principale, une seconde en incrustation décalée
.page-hero__figure {
  position: relative;
  justify-self: center;
  width: min(100%, 380px);
}

.page-hero__photo {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-raised);
  animation: figure-in 1.1s var(--ease-out) 0.25s both;
}

.page-hero__photo--secondary {
  position: absolute;
  left: -22%;
  bottom: -9%;
  width: 48%;
  aspect-ratio: 1;
  border: 6px solid var(--color-cream);
  animation-delay: 0.55s;
}

.page-hero__figure--duo {
  margin-bottom: 8%;
}

// Révélation par découpe, sans fondu : la photo est peinte dès la 1re image (LCP non retardé)
@keyframes figure-in {
  from {
    clip-path: inset(18% 0 0 0 round var(--radius-lg));
    transform: translateY(24px);
  }
  to {
    clip-path: inset(0 0 0 0 round var(--radius-lg));
    transform: none;
  }
}

// Repères clés en pied de hero
.page-hero__band {
  position: relative;
  background: #fff;
  border-top: 1px solid var(--color-border);
}

.page-hero__highlights {
  display: grid;
  gap: var(--space-2);
  padding-block: var(--space-1);
  list-style: none;

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 15px;
    font-weight: 500;
    color: var(--color-text);
  }
}

.page-hero__highlight-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: #fff;
  color: var(--color-brand);
}

// Entrée orchestrée du texte (CSS seul : aucun JS, compatible rendu serveur)
.hero-enter {
  animation: hero-enter 0.9s var(--ease-out) both;
  animation-delay: calc(var(--i, 0) * 90ms + 100ms);
}

// Titre et accroche (candidats LCP) restent toujours visibles : seul un léger glissement les anime
.hero-enter--title {
  animation-name: hero-enter-title;
}

@keyframes hero-enter {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

@keyframes hero-enter-title {
  from {
    transform: translateY(14px);
  }
}

@media (min-width: 600px) {
  .page-hero__highlights {
    grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
    gap: 0;

    // Filets verticaux entre les repères
    li + li {
      padding-left: var(--space-3);
      border-left: 1px solid var(--color-border);
    }

    li {
      padding-right: var(--space-2);
    }
  }
}

@media (min-width: 1024px) {
  .page-hero {
    display: flex;
    flex-direction: column;
    min-height: min(800px, calc(100svh - 80px));
  }

  .page-hero__inner {
    flex: 1;
  }

  .page-hero__grid {
    flex: 1;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }

  .page-hero__figure {
    justify-self: end;
    margin-right: 4%;
  }

  .page-hero__aside {
    justify-self: end;
  }

  .page-hero__photo {
    aspect-ratio: 4 / 5;
  }

}

@media (max-width: 1023px) {
  .page-hero__photo--secondary {
    left: auto;
    right: -4%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-hero__route .route__line {
    animation: none;
    stroke-dashoffset: 0;
  }

  .page-hero__route .route__traveler {
    display: none;
  }

  .hero-enter,
  .page-hero__photo {
    animation: none;
  }
}
</style>
