<script lang="ts" setup>

useSeoMeta({
  title: "Sécurité et équipements du taxi moto",
  description: "Sécurité du taxi moto Move : casque homologué, veste, gants, gilet airbag et chauffeurs expérimentés. Voyagez à moto dans Paris en toute sérénité.",
  ogTitle: "Sécurité et équipements du taxi moto",
  ogDescription: "Sécurité du taxi moto Move : casque homologué, veste, gants, gilet airbag et chauffeurs expérimentés. Voyagez à moto dans Paris en toute sérénité.",
});

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-shield-check-outline", label: "Casque homologué fourni" },
  { icon: "mdi-lifebuoy", label: "Gilet airbag pour chaque passager" },
  { icon: "mdi-account-tie-hat-outline", label: "Plus de 10 ans de conduite à Paris" },
];

// Fiche du hero : équipements fournis à chaque passager
const heroRows = [
  { label: "Casque homologué", detail: "Intercom intégré pour échanger avec votre pilote" },
  { label: "Veste et gants", detail: "Des matériaux résistants aux intempéries" },
  { label: "Gilet airbag", detail: "Un coussin d’air autour du torse, du cou et du dos" },
  { label: "Protection anti-pluie" },
];

// FAQ sécurité : réponses tirées des équipements et engagements affichés sur le site
const securityFaq = [
  {
    question: "Le taxi moto est-il dangereux ?",
    answer:
      "Comme tout deux-roues, la moto demande de la prudence. Nos chauffeurs conduisent à Paris depuis plus de 10 ans, nos Honda Goldwing passent des contrôles annuels stricts, et chaque passager porte un casque homologué, une veste, des gants et un gilet airbag. Des protocoles d’urgence sont prévus pendant tout le trajet.",
  },
  {
    question: "Quels équipements sont fournis au passager ?",
    answer:
      "Un casque homologué avec intercom pour échanger avec votre chauffeur, une veste et des gants résistants aux intempéries, un gilet airbag qui protège le torse, le cou et le dos, et une protection contre la pluie.",
  },
  {
    question: "Comment fonctionne le gilet airbag ?",
    answer:
      "En cas de chute, le gilet se gonfle en une fraction de seconde et forme un coussin d’air autour du torse, du cou et du dos. Il se porte par-dessus la veste, votre chauffeur vous aide à l’enfiler avant le départ.",
  },
  {
    question: "Dois-je apporter mon propre casque ?",
    answer: "Non, un casque homologué vous est fourni à chaque course, avec un intercom intégré pour parler avec votre chauffeur.",
  },
  {
    question: "Et s’il pleut ?",
    answer:
      "La veste et les gants résistent aux intempéries, une protection contre la pluie vous est fournie et la Goldwing est équipée d’une jupe de protection contre la pluie, le vent et les projections de la route.",
  },
  {
    question: "Comment bien se comporter en tant que passager ?",
    answer:
      "Restez détendu, gardez les pieds sur les repose-pieds et suivez simplement les mouvements de la moto dans les virages, sans vous pencher à contre-sens. Votre chauffeur vous donne les consignes avant le départ, et l’intercom vous permet de lui parler à tout moment.",
  },
];
</script>

<template>
  <SharedPageHero
    eyebrow="Sécurité du taxi moto"
    title="Votre sécurité, notre priorité"
    lead="Casque, veste, gants et protection anti-pluie sont fournis à chaque passager, et nos chauffeurs sont des professionnels expérimentés."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Équipements' }, { label: 'Sécurité' }]"
  >
    <template #aside>
      <SharedHeroCard
        eyebrow="Fourni à chaque passager"
        title="Votre équipement"
        :rows="heroRows"
        :link="{ to: '/booking', label: 'Réserver une course' }"
      />
    </template>
  </SharedPageHero>
    <EquipmentsSecurity />
    <SharedSectionReviews />
    <SharedSectionPageFaq title="Sécurité du taxi moto" :items="securityFaq" sand />
    <SharedSectionSupport>
      <template #title>Une question sur nos équipements&nbsp;?</template>
    </SharedSectionSupport>
  </template>
  
  <style lang="scss" scoped>
  

  @media (max-width: 960px) {
    
    .title {
      color: var(--white, #fff);
      font-size: 35px;
    }
  }
  </style>
  