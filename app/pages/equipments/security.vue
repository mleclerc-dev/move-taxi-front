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
  