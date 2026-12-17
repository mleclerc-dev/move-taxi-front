<script setup lang="ts">
/**
 * FAQ propre à une page (entreprises, sécurité, véhicules…) : questions en <details> natifs, réponses
 * présentes dans le HTML rendu côté serveur, et balisage FAQPage pour cette seule page.
 * Même présentation que la FAQ des pages par forfait.
 */
type Item = { question: string; answer: string };

const props = withDefaults(
  defineProps<{
    title: string;
    items: Item[];
    eyebrow?: string;
    lead?: string;
    // Fond sable, pour alterner avec les sections voisines
    sand?: boolean;
  }>(),
  { eyebrow: "Questions fréquentes", lead: undefined, sand: false }
);

const titleId = useId();

useHead({
  script: [
    {
      type: "application/ld+json",
      key: "page-faq",
      innerHTML: computed(() =>
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: props.items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        })
      ),
    },
  ],
});
</script>

<template>
  <section class="section page-faq" :class="{ 'section--sand': sand }" :aria-labelledby="titleId">
    <v-container class="page-faq__grid">
      <div v-reveal>
        <p class="eyebrow">{{ eyebrow }}</p>
        <h2 :id="titleId" class="title page-faq__title">{{ title }}</h2>
        <p v-if="lead" class="page-faq__lead">{{ lead }}</p>
      </div>
      <div>
        <details v-for="item in items" :key="item.question" class="page-faq__item">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.page-faq__grid {
  display: grid;
  gap: var(--space-4);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: var(--space-8);
    align-items: start;
  }
}

.page-faq__title {
  font-size: clamp(30px, 2.8vw, 40px);
  text-wrap: balance;
}

.page-faq__lead {
  margin-top: var(--space-2);
  max-width: 40ch;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.page-faq__item {
  border-bottom: 1px solid var(--color-border);

  summary {
    position: relative;
    display: block;
    // Zone tactile ≥ 44 px
    padding: 18px 40px 18px 0;
    font-family: var(--font-display);
    font-size: 19px;
    line-height: 1.4;
    color: var(--color-text);
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    // Signe + / − dessiné en CSS
    &::before,
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      right: 6px;
      width: 14px;
      height: 1.5px;
      background: var(--color-brand);
      transition: transform var(--duration) var(--ease-out);
    }

    &::after {
      transform: rotate(90deg);
    }

    &:focus-visible {
      outline: 2px solid var(--color-brand);
      outline-offset: 4px;
      border-radius: var(--radius-sm);
    }
  }

  &[open] summary::after {
    transform: rotate(0deg);
  }

  p {
    padding: 0 0 var(--space-3);
    max-width: 68ch;
    line-height: 1.7;
    color: var(--color-text-muted);
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-faq__item summary::after {
    transition: none;
  }
}
</style>
