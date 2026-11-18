<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error?.statusCode === 404);

useSeoMeta({
  // Le modèle de titre global ne s’applique pas à la page d’erreur : la marque est ajoutée ici
  title: computed(() => `${isNotFound.value ? "Page introuvable" : "Une erreur est survenue"} | Move Taxi Moto`),
  robots: "noindex, follow",
});

// Balise et en-tête X-Robots-Tag alignés : une page d’erreur ne doit jamais être indexée
useRobotsRule("noindex, follow");

const links = [
  { label: "Réserver une course", to: "/booking" },
  { label: "Nos tarifs", to: "/pricing" },
  { label: "Offre Business", to: "/business" },
  { label: "Sécurité & équipements", to: "/equipments/security" },
];
</script>

<template>
  <NuxtLayout>
    <section class="error-page">
      <!-- Itinéraire interrompu : le tracé s’arrête avant son point d’arrivée -->
      <svg class="error-page__route" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path class="route__done" d="M 860 520 C 980 470, 1020 360, 1120 330" pathLength="1" />
        <path class="route__lost" d="M 1120 330 C 1220 300, 1260 200, 1380 160" />
        <circle cx="860" cy="520" r="7" class="route__start" />
        <circle cx="1380" cy="160" r="8" class="route__end" />
      </svg>
      <v-container class="error-page__inner">
        <p class="eyebrow">Erreur {{ error?.statusCode ?? 500 }}</p>
        <h1 class="error-page__title">
          {{ isNotFound ? "Cette page a pris un autre itinéraire." : "Un imprévu sur la route." }}
        </h1>
        <p class="error-page__lead">
          {{
            isNotFound
              ? "La page que vous cherchez n’existe pas ou a été déplacée."
              : "Nous rencontrons un problème temporaire. Réessayez dans quelques instants ou contactez-nous."
          }}
        </p>
        <div class="error-page__actions">
          <v-btn class="btn btn-primary" flat @click="clearError({ redirect: '/' })">Retour à l’accueil</v-btn>
          <v-btn href="tel:+33681937825" class="btn" variant="text" prepend-icon="mdi-phone-outline">
            06 81 93 78 25
          </v-btn>
        </div>
        <nav aria-label="Pages utiles" class="error-page__links">
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="link-trace">
            {{ link.label }}
            <v-icon icon="mdi-arrow-right" size="16" aria-hidden="true" />
          </NuxtLink>
        </nav>
      </v-container>
    </section>
  </NuxtLayout>
</template>

<style lang="scss" scoped>
.error-page {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: calc(100svh - 80px);
  background: var(--color-cream);

  // Trame de points (plan de ville), comme dans les heros
  &::before {
    content: "";
    position: absolute;
    inset: 0 0 0 35%;
    z-index: -2;
    background-image: radial-gradient(circle, rgba(87, 16, 25, 0.18) 1.2px, transparent 1.6px);
    background-size: 22px 22px;
    background-repeat: repeat;
    mask-image: linear-gradient(90deg, transparent 0%, #000 60%);
  }
}

.error-page__route {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  fill: none;

  .route__done {
    stroke: var(--color-accent);
    stroke-width: 2;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: route-draw 1.4s var(--ease-out) 0.2s forwards;
  }

  // La suite du trajet se perd : pointillés estompés
  .route__lost {
    stroke: var(--color-accent);
    stroke-width: 2;
    stroke-dasharray: 2 10;
    stroke-linecap: round;
    opacity: 0.45;
  }

  .route__start {
    fill: var(--color-brand);
  }

  .route__end {
    fill: var(--color-cream);
    stroke: var(--color-accent);
    stroke-width: 2;
    stroke-dasharray: 3 4;
  }
}

@keyframes route-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.error-page__inner {
  padding-block: var(--space-12);
}

.error-page__title {
  max-width: 18ch;
  font-size: clamp(36px, 5vw, 64px);
  line-height: 1.1;
  color: var(--color-ink);
}

.error-page__lead {
  margin-top: var(--space-3);
  max-width: 52ch;
  font-size: 18px;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.error-page__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-6);
}

.error-page__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin-top: var(--space-8);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    color: var(--color-text);

    &:hover {
      color: var(--color-brand);
    }
  }
}

@media (max-width: 839px) {
  .error-page__route {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .error-page__route .route__done {
    animation: none;
    stroke-dashoffset: 0;
  }
}
</style>
