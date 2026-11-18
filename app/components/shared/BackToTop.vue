<script setup lang="ts">
/**
 * Bouton « Retour en haut » : apparaît après un écran et demi de défilement (grands écrans uniquement,
 * le mobile ayant déjà sa barre d’action). Ramène le focus clavier au début du contenu.
 */
const visible = ref(false);
// Progression de lecture (0 → 1) : tracée sur le contour du bouton
const progress = ref(0);

const onScroll = () => {
  visible.value = window.scrollY > window.innerHeight * 1.5;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
};

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

const backToTop = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  document.getElementById("contenu")?.focus({ preventScroll: true });
};
</script>

<template>
  <button
    type="button"
    class="back-to-top"
    :class="{ 'back-to-top--visible': visible }"
    :tabindex="visible ? 0 : -1"
    :aria-hidden="!visible"
    @click="backToTop"
  >
    <!-- Contour qui se remplit au fil de la lecture -->
    <svg class="back-to-top__progress" viewBox="0 0 48 56" aria-hidden="true">
      <rect x="0.75" y="0.75" width="46.5" height="54.5" rx="23.25" pathLength="100" :style="{ strokeDashoffset: 100 - progress * 100 }" />
    </svg>
    <span class="back-to-top__route" aria-hidden="true" />
    <v-icon icon="mdi-arrow-up" size="20" aria-hidden="true" />
    <span class="back-to-top__label">Haut de page</span>
  </button>
</template>

<style lang="scss" scoped>
.back-to-top {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 20;
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 56px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: var(--shadow-card);
  color: var(--color-brand);
  cursor: pointer;
  opacity: 0;
  transform: translateY(12px);
  pointer-events: none;
  transition:
    opacity var(--duration) var(--ease-out),
    transform var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out);

  &:hover {
    border-color: var(--color-brand);
  }

  @media (min-width: 1024px) {
    display: inline-flex;
  }
}

.back-to-top--visible {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

// Petit tracé point – route au-dessus de la flèche (signature du site)
.back-to-top__route {
  width: 2px;
  height: 8px;
  margin-bottom: 2px;
  background: radial-gradient(circle, var(--color-accent) 1px, transparent 1.5px) center / 2px 4px repeat-y;
}

.back-to-top__progress {
  position: absolute;
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  overflow: visible;
  pointer-events: none;

  rect {
    fill: none;
    stroke: var(--color-brand);
    stroke-width: 1.5;
    stroke-dasharray: 100;
    stroke-linecap: round;
    transition: stroke-dashoffset 120ms linear;
  }
}

.back-to-top__label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .back-to-top {
    transition: none;
  }
}
</style>
