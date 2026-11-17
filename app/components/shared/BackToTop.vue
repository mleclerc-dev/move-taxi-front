<script setup lang="ts">
/**
 * Bouton « Retour en haut » : apparaît après un écran et demi de défilement (grands écrans uniquement,
 * le mobile ayant déjà sa barre d'action). Ramène le focus clavier au début du contenu.
 */
const visible = ref(false);

const onScroll = () => {
  visible.value = window.scrollY > window.innerHeight * 1.5;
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
