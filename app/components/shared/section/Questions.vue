<script setup lang="ts">
const { questions } = useQuestion();

const stripHtml = (html: string) => String(html ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

// Données structurées FAQPage : à activer sur une seule page (sinon contenu FAQ dupliqué entre pages)
// hideIntro : la page porte déjà le titre (FAQ de l'espace client), on n'affiche que les questions
const props = withDefaults(defineProps<{ structuredData?: boolean; hideIntro?: boolean }>(), {
  structuredData: false,
  hideIntro: false,
});

useHead({
  script: computed(() =>
    props.structuredData && Array.isArray(questions.value?.data) && questions.value.data.length > 0
      ? [
          {
            type: "application/ld+json",
            key: "faq",
            innerHTML: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: questions.value.data.map((question: any) => ({
                "@type": "Question",
                name: stripHtml(question.question),
                acceptedAnswer: { "@type": "Answer", text: stripHtml(question.answer) },
              })),
            }),
          },
        ]
      : []
  ),
});
</script>

<template>
  <template
    v-if="Array.isArray(questions?.data) && questions?.data?.length > 0"
  >
    <section class="faq" :class="hideIntro ? 'faq--plain' : 'section section--sand'" :aria-label="hideIntro ? 'Questions fréquentes' : undefined">
      <v-container class="faq__container">
        <div v-if="!hideIntro" class="faq__intro">
          <p class="eyebrow">FAQ</p>
          <h2 class="title">Questions fréquentes</h2>
        </div>
        <v-expansion-panels variant="accordion" class="faq__panels">
          <v-expansion-panel v-for="question in questions.data" :key="question.id ?? question.question ?? undefined" eager>
            <template #title>
              <div v-html="question.question"></div>
            </template>
            <template #text>
              <div v-html="question.answer"></div>
            </template>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
    </section>
  </template>
</template>

<style lang="scss">
// Variante sans intitulé : questions seules, sur le fond de la page
.faq--plain {
  padding-bottom: var(--space-6);

  .faq__container {
    display: block;
  }

  .faq__panels {
    max-width: 860px;
  }
}

.faq__container {
  display: grid;
  gap: var(--space-6);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    align-items: start;
  }
}

.faq__panels {
  .v-expansion-panel {
    background: transparent !important;
    border-bottom: 1px solid var(--color-border);
    border-radius: 0 !important;
    color: var(--color-text);
  }

  .v-expansion-panel__shadow {
    box-shadow: none;
  }

  .v-expansion-panel-title {
    padding: var(--space-3) 0;
    font-family: var(--font-display);
    font-size: 20px;
    line-height: 1.4;
  }

  .v-expansion-panel-title__overlay {
    opacity: 0 !important;
  }

  .v-expansion-panel-text__wrapper {
    padding: 0 0 var(--space-3);
    font-size: 16px;
    line-height: 1.7;
    color: var(--color-text-muted);
  }
}
</style>
