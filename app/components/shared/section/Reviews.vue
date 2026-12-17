<script setup lang="ts">
const { reviews } = useReview();

const hasReviews = computed(
  () => Array.isArray(reviews.value?.data) && reviews.value.data.length > 0
);

const { ratingSummary } = useReview();
const averageRating = computed(() => ratingSummary.value?.value ?? 0);
const formattedAverage = computed(() => ratingSummary.value?.average ?? "");
// Lien vers la fiche : celui renvoyé par Google s’il est connu, sinon le lien de référence
const googleUrl = computed(() => ratingSummary.value?.url ?? GOOGLE_BUSINESS.mapsUrl);

const hasGoogleReviews = computed(() => (reviews.value?.data ?? []).some((review: any) => review.source === "google"));

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString(useNuxtApp().$isEnglish ? "en-GB" : "fr-FR", { month: "long", year: "numeric" });

// Carrousel : défilement natif avec aimantation (glisser au doigt, molette, clavier),
// complété par des flèches. Pas de défilement automatique : chacun lit à son rythme.
const track = ref<HTMLElement | null>(null);
const canPrev = ref(false);
const canNext = ref(true);
const firstVisible = ref(1);
const lastVisible = ref(3);
const total = computed(() => reviews.value?.data?.length ?? 0);

const cards = () => Array.from(track.value?.querySelectorAll<HTMLElement>(".review-card") ?? []);

const updateControls = () => {
  const el = track.value;
  if (!el) return;
  canPrev.value = el.scrollLeft > 4;
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
  // Cartes entièrement visibles, pour le compteur « 1–3 sur 8 »
  const left = el.getBoundingClientRect().left;
  const visible = cards()
    .map((card, index) => ({ index, offset: card.getBoundingClientRect().left - left, width: card.offsetWidth }))
    .filter(({ offset, width }) => offset > -4 && offset + width < el.clientWidth + 4);
  if (visible.length) {
    firstVisible.value = visible[0]!.index + 1;
    lastVisible.value = visible[visible.length - 1]!.index + 1;
  }
};

const slide = (direction: 1 | -1) => {
  const el = track.value;
  const card = cards()[0];
  if (!el || !card) return;
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduceMotion ? "auto" : "smooth" });
};

let resizeObserver: ResizeObserver | null = null;
onMounted(() => {
  updateControls();
  if (track.value) {
    resizeObserver = new ResizeObserver(updateControls);
    resizeObserver.observe(track.value);
  }
});
onBeforeUnmount(() => resizeObserver?.disconnect());
</script>

<template>
  <section v-if="hasReviews" class="section reviews">
    <v-container>
      <div class="reviews__header">
        <div>
          <p class="eyebrow">Avis clients</p>
          <h2 class="title">Ce que nos clients disent de nous</h2>
        </div>
        <div class="reviews__score" :aria-label="`Note moyenne : ${formattedAverage} sur 5`">
          <span class="reviews__score-value">{{ formattedAverage }}</span>
          <div>
            <span class="stars stars--lg" aria-hidden="true" :style="{ '--rating': averageRating }"></span>
            <p class="reviews__score-count">
              {{ ratingSummary?.count }} {{ ratingSummary?.source === "google" ? "avis sur Google" : "avis publiés" }}
            </p>
            <!-- La fiche Google concentre l’essentiel des avis : lien direct pour les consulter -->
            <a :href="googleUrl" target="_blank" rel="noopener" class="reviews__google-link">
              <img src="/images/icons/google.svg" alt="" width="14" height="14" />
              Voir tous nos avis sur Google
            </a>
          </div>
        </div>
      </div>

      <!-- Carrousel : la liste reste focalisable pour défiler aux flèches du clavier -->
      <ul
        id="reviews-track"
        ref="track"
        v-reveal
        class="reviews__list"
        tabindex="0"
        aria-label="Avis clients, faites défiler horizontalement"
        @scroll.passive="updateControls"
      >
        <li
          v-for="review in reviews.data"
          :key="`${review.name}-${review.created_at}`"
          class="review-card"
        >
          <span class="stars" role="img" :aria-label="`Note : ${review.rating} sur 5`" :style="{ '--rating': Number(review.rating) || 0 }"></span>
          <blockquote class="review-card__comment" data-no-i18n>{{ frenchSpacing(review.comment) }}</blockquote>
          <footer class="review-card__author">
            <span class="review-card__avatar" aria-hidden="true">{{ review.name?.charAt(0) }}</span>
            <span>
              <strong data-no-i18n>{{ review.name }}</strong>
              <span v-if="review.created_at" class="review-card__date">{{ formatDate(review.created_at) }}</span>
            </span>
            <span v-if="review.source === 'google'" class="review-card__source">
              <img src="/images/icons/google.svg" alt="" width="14" height="14" />
              Avis Google
            </span>
          </footer>
        </li>
      </ul>

      <div class="reviews__footer">
        <p v-if="hasGoogleReviews" class="reviews__notice">
          Les avis Google sont publiés automatiquement sur ce site, sans tri ni modération.
        </p>
        <div v-if="total > 1" class="reviews__nav" :class="{ 'reviews__nav--idle': !canPrev && !canNext }">
          <span class="reviews__counter" aria-live="polite">
            {{ firstVisible === lastVisible ? firstVisible : `${firstVisible}–${lastVisible}` }} sur {{ total }}
          </span>
          <button
            type="button"
            class="reviews__arrow"
            aria-controls="reviews-track"
            aria-label="Avis précédents"
            :disabled="!canPrev"
            @click="slide(-1)"
          >
            <v-icon icon="mdi-arrow-left" size="20" />
          </button>
          <button
            type="button"
            class="reviews__arrow"
            aria-controls="reviews-track"
            aria-label="Avis suivants"
            :disabled="!canNext"
            @click="slide(1)"
          >
            <v-icon icon="mdi-arrow-right" size="20" />
          </button>
        </div>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss">
.reviews__google-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-brand);
  text-decoration: underline;
  text-underline-offset: 3px;
}

// Étoiles statiques (non interactives) : remplissage proportionnel à la note
.stars {
  --star-size: 16px;
  display: inline-block;
  font-size: var(--star-size);
  line-height: 1;
  letter-spacing: 3px;

  &::before {
    content: "★★★★★";
    background: linear-gradient(90deg, var(--color-accent) calc(var(--rating) / 5 * 100%), var(--color-border) calc(var(--rating) / 5 * 100%));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  &.stars--lg {
    --star-size: 20px;
  }
}

.reviews__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.reviews__score {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.reviews__score-value {
  font-family: var(--font-display);
  font-size: 56px;
  line-height: 1;
  color: var(--color-text);
}

.reviews__score-count {
  font-size: 14px;
  color: var(--color-text-muted);
}

// Une carte et l'amorce de la suivante sur mobile, deux sur tablette, trois sur ordinateur
.reviews__list {
  --per-view: 1.12;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - (var(--per-view) - 1) * var(--space-3)) / var(--per-view));
  gap: var(--space-3);
  margin: 0;
  // Marge intérieure : laisse la place à l'ombre et au léger soulèvement des cartes au survol
  padding: 6px 2px var(--space-2);
  list-style: none;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 2px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  &:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 4px;
    border-radius: var(--radius-lg);
  }

  @media (min-width: 640px) {
    --per-view: 2;
  }

  @media (min-width: 1024px) {
    --per-view: 3;
  }
}

.reviews__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.reviews__nav {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;

  // Toutes les cartes tiennent à l'écran : les commandes sont inutiles
  &.reviews__nav--idle {
    display: none;
  }
}

.reviews__counter {
  min-width: 72px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
  text-align: right;
}

.reviews__arrow {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: #fff;
  color: var(--color-text);
  cursor: pointer;
  transition:
    background-color var(--duration) var(--ease-out),
    border-color var(--duration) var(--ease-out),
    color var(--duration) var(--ease-out);

  &:hover:not(:disabled) {
    border-color: var(--color-brand);
    background: var(--color-brand);
    color: #fff;
  }

  &:focus-visible {
    outline: 2px solid var(--color-brand);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
}

.review-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  scroll-snap-align: start;
  transition:
    box-shadow var(--duration) var(--ease-out),
    transform var(--duration) var(--ease-out);

  // Guillemet doré en filigrane
  &::after {
    content: "”";
    position: absolute;
    top: 8px;
    right: var(--space-3);
    font-family: var(--font-display);
    font-size: 72px;
    line-height: 1;
    color: var(--color-accent);
    opacity: 0.25;
    pointer-events: none;
  }

  &:hover {
    box-shadow: var(--shadow-card);
    transform: translateY(-2px);
  }
}

.review-card__comment {
  flex: 1;
  margin: 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
}

.review-card__author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);

  strong {
    display: block;
    font-weight: 500;
  }
}

.review-card__avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
  font-family: var(--font-display);
  font-size: 18px;
}

.review-card__source {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  font-size: 12px;
  color: var(--color-text-muted);
}

.reviews__notice {
  margin: 0;
  font-size: 13px;
  color: var(--color-text-muted);
}

.review-card__date {
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
