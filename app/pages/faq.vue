<script setup lang="ts">
const title = "FAQ taxi moto à Paris : prix, réservation, bagages";
const description =
  "Prix, réservation, équipement, bagages, annulation : toutes les réponses à vos questions sur nos trajets en taxi moto à Paris et en Île-de-France.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
});

const heroHighlights = [
  { icon: "mdi-tag-check-outline", label: "Prix fixe annoncé à la réservation" },
  { icon: "mdi-shield-check-outline", label: "Casque et équipement fournis" },
  { icon: "mdi-calendar-remove-outline", label: "Annulation gratuite jusqu’à 1 h avant" },
];

const heroRows = [
  { label: "En ligne", detail: "Réservation 24\u00A0h/24, 7\u00A0j/7" },
  { label: "Par téléphone", detail: "Du lundi au samedi, de 7h00 à 20h00" },
  { label: "Sur WhatsApp", detail: "06 81 93 78 25" },
];
</script>

<template>
  <SharedPageHero
    eyebrow="Questions fréquentes"
    title="Toutes vos réponses avant de partir"
    lead="Prix, réservation, équipement, bagages, annulation&nbsp;: les réponses aux questions les plus posées sur nos trajets en taxi moto à Paris et en Île-de-France."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'FAQ' }]"
  >
    <template #aside>
      <SharedHeroCard
        eyebrow="Besoin d’aide&nbsp;?"
        title="Nous contacter"
        :rows="heroRows"
        :link="{ to: '/booking', label: 'Réserver une course' }"
      />
    </template>
  </SharedPageHero>
  <SharedSectionQuestions structured-data />
  <SharedSectionSupport>
    <template #title>Vous n’avez pas trouvé votre réponse&nbsp;?</template>
  </SharedSectionSupport>
</template>
