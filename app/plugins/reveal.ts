/**
 * v-reveal : apparition douce des éléments au défilement.
 *
 * - Le contenu est rendu visible côté serveur (SEO, sans JS) : l’état masqué n’est appliqué
 *   qu’en JS, et uniquement aux éléments situés sous la ligne de flottaison.
 * - Désactivé si l’utilisateur préfère réduire les animations.
 * - v-reveal="120" : délai en ms (pour décaler les éléments d’une même grille).
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null;

  const getObserver = () =>
    (observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    ));

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>("reveal", {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      // Déjà visible au chargement : pas d’animation (évite un clignotement)
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        return;
      }

      if (binding.value) {
        el.style.setProperty("--reveal-delay", `${binding.value}ms`);
      }

      el.classList.add("reveal");
      getObserver().observe(el);
    },
    unmounted(el) {
      observer?.unobserve(el);
    },
  });
});
