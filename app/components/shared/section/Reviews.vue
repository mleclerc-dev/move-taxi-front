<script setup lang="ts">
const { reviews } = useReview();

const hasReviews = computed(
  () => Array.isArray(reviews.value?.data) && reviews.value.data.length > 0
);

const { ratingSummary } = useReview();
const averageRating = computed(() => ratingSummary.value?.value ?? 0);
const formattedAverage = computed(() => ratingSummary.value?.average ?? "");
// Lien vers la fiche : celui renvoyé par Google s'il est connu, sinon le lien de référence
const googleUrl = computed(() => ratingSummary.value?.url ?? GOOGLE_BUSINESS.mapsUrl);

const hasGoogleReviews = computed(() => (reviews.value?.data ?? []).some((review: any) => review.source === "google"));

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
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
              {{ ratingSummary?.count }} avis {{ ratingSummary?.source === "google" ? "sur Google" : "publiés" }}
            </p>
            <!-- La fiche Google concentre l'essentiel des avis : lien direct pour les consulter -->
            <a :href="googleUrl" target="_blank" rel="noopener" class="reviews__google-link">
              <img src="/images/icons/google.svg" alt="" width="14" height="14" />
              Voir tous nos avis sur Google
            </a>
          </div>
        </div>
      </div>

      <!-- Défilement horizontal sur mobile : la liste doit être atteignable au clavier -->
      <ul class="reviews__list" tabindex="0" aria-label="Avis clients">
        <li
          v-for="(review, index) in reviews.data"
          :key="`${review.name}-${review.created_at}`"
          v-reveal="(index % 3) * 120"
          class="review-card"
        >
          <span class="stars" role="img" :aria-label="`Note : ${review.rating} sur 5`" :style="{ '--rating': Number(review.rating) || 0 }"></span>
          <blockquote class="review-card__comment">{{ review.comment }}</blockquote>
          <footer class="review-card__author">
            <span class="review-card__avatar" aria-hidden="true">{{ review.name?.charAt(0) }}</span>
            <span>
              <strong>{{ review.name }}</strong>
              <span v-if="review.created_at" class="review-card__date">{{ formatDate(review.created_at) }}</span>
            </span>
            <span v-if="review.source === 'google'" class="review-card__source">
              <img src="/images/icons/google.svg" alt="" width="14" height="14" />
              Avis Google
            </span>
          </footer>
        </li>
      </ul>
      <p v-if="hasGoogleReviews" class="reviews__notice">
        Les avis Google sont publiés automatiquement sur ce site, sans tri ni modération.
      </p>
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

.reviews__list {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 85%);
  gap: var(--space-3);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: var(--space-2);

  @media (min-width: 840px) {
    grid-auto-flow: row;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    overflow: visible;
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
  margin-top: var(--space-3);
  font-size: 13px;
  color: var(--color-text-muted);
}

.review-card__date {
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
