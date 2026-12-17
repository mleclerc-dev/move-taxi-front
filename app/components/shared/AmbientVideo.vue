<script setup lang="ts">
/**
 * Vidéo d'ambiance muette, en boucle (hero, galerie, déroulé).
 *
 * - Rien n'est téléchargé tant que la vidéo n'approche pas de l'écran (preload="none", src posé en JS).
 * - Lecture à l'écran uniquement : pause dès qu'elle en sort ou que l'onglet est masqué.
 * - Jamais lancée si l'utilisateur réduit les animations, économise ses données ou a une connexion lente
 *   (3G et moins) : l'image reste affichée.
 * - `min-width` : sur les petits écrans (téléphones), aucune vidéo, l'image reste affichée.
 * - AV1 (≈ 25 % plus léger à qualité égale) si le navigateur sait le décoder, H.264 sinon.
 * - Bouton pause/lecture visible (critère WCAG 2.2.2 pour une animation de plus de 5 s).
 * - Sans `poster`, la vidéo reste transparente jusqu'à la première image : le parent affiche sa propre photo dessous.
 */
type Props = {
  // H.264 : lu partout
  src: string;
  // Même vidéo en AV1, préférée quand le navigateur la décode
  av1Src?: string;
  // Variante cadrée pour mobile et tablette (< 1024 px)
  mobileSrc?: string;
  poster?: string;
  // Complète « Mettre en pause … » / « Lire … » pour les lecteurs d'écran
  label: string;
  // En dessous de cette largeur d'écran (px), pas de vidéo : l'image du parent sert de repli
  minWidth?: number;
};

const props = withDefaults(defineProps<Props>(), {
  av1Src: undefined,
  mobileSrc: undefined,
  poster: undefined,
  minWidth: 0,
});

const video = ref<HTMLVideoElement | null>(null);
// La vidéo peut être lancée sur cet appareil (mouvement autorisé, pas d'économie de données)
const enabled = ref(false);
// Première image affichée : la vidéo reste visible ensuite, même en pause
const started = ref(false);
const userPaused = ref(false);
let inView = false;
let observer: IntersectionObserver | null = null;
// Affiche posée à l'approche de l'écran seulement : un attribut poster se télécharge dès le chargement
const posterSrc = ref<string | undefined>(undefined);

const play = () => {
  const el = video.value;
  if (!el || !enabled.value || userPaused.value || !inView || document.hidden) return;
  if (!el.getAttribute("src")) el.src = pickSource(el);
  // Lecture refusée (mode économie d'énergie iOS…) : l'image reste affichée, sans erreur
  el.play().catch(() => (enabled.value = false));
};

const pickSource = (el: HTMLVideoElement) => {
  if (props.mobileSrc && window.matchMedia("(max-width: 1023.98px)").matches) return props.mobileSrc;
  if (props.av1Src && el.canPlayType('video/mp4; codecs="av01.0.05M.08"') === "probably") return props.av1Src;
  return props.src;
};

const pause = () => video.value?.pause();

const toggle = () => {
  userPaused.value = !userPaused.value;
  if (userPaused.value) pause();
  else play();
};

const onVisibilityChange = () => (document.hidden ? pause() : play());

onMounted(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const lightData = connection?.saveData === true || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
  const tooNarrow = window.matchMedia(`(max-width: ${props.minWidth - 0.02}px)`).matches;
  if (!video.value) return;
  enabled.value = !(reducedMotion || lightData || tooNarrow);

  // Observé dans tous les cas : l'affiche s'affiche aussi quand la vidéo n'est pas lancée
  observer = new IntersectionObserver(
    ([entry]) => {
      inView = !!entry?.isIntersecting;
      if (inView) posterSrc.value ??= props.poster;
      if (!enabled.value) return;
      if (inView) play();
      else pause();
    },
    { rootMargin: "300px 0px" }
  );
  observer.observe(video.value);
  if (enabled.value) document.addEventListener("visibilitychange", onVisibilityChange);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  document.removeEventListener("visibilitychange", onVisibilityChange);
});
</script>

<template>
  <div class="ambient-video" :class="{ 'ambient-video--overlay': !poster, 'is-started': started }">
    <video
      ref="video"
      class="ambient-video__media"
      :data-src="src"
      :data-poster="poster"
      :poster="posterSrc"
      muted
      loop
      playsinline
      preload="none"
      disablepictureinpicture
      disableremoteplayback
      aria-hidden="true"
      tabindex="-1"
      @playing="started = true"
    />
    <button
      v-if="enabled"
      type="button"
      class="ambient-video__toggle"
      :aria-label="`${userPaused ? 'Lire' : 'Mettre en pause'} ${label}`"
      @click="toggle"
    >
      <v-icon :icon="userPaused ? 'mdi-play' : 'mdi-pause'" size="18" aria-hidden="true" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
.ambient-video {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.ambient-video__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

// Pas d'affiche : la photo du parent reste visible jusqu'à la première image, puis fondu enchaîné
.ambient-video--overlay .ambient-video__media {
  opacity: 0;
  transition: opacity 900ms var(--ease-out);
}

.ambient-video--overlay.is-started .ambient-video__media {
  opacity: 1;
}

// Discret mais atteignable : 44 px de zone tactile, contraste sur photo claire comme sombre
.ambient-video__toggle {
  position: absolute;
  top: var(--ambient-toggle-top, auto);
  right: var(--ambient-toggle-right, 12px);
  bottom: var(--ambient-toggle-bottom, 12px);
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  background: rgba(22, 19, 15, 0.5);
  backdrop-filter: blur(6px);
  color: #fff;
  cursor: pointer;
  opacity: 0.85;
  transition:
    opacity var(--duration) var(--ease-out),
    background-color var(--duration) var(--ease-out);

  &:hover,
  &:focus-visible {
    opacity: 1;
    background: rgba(22, 19, 15, 0.72);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
}
</style>
