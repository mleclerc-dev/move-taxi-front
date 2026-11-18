<script lang="ts" setup>

useSeoMeta({
  title: "Nos motos taxi : Honda Goldwing",
  description: "Voyagez en taxi moto à bord de nos Honda Goldwing : selle ergonomique, carénage, enceintes passager et protection pluie. Le confort haut de gamme à Paris.",
  ogTitle: "Nos motos taxi : Honda Goldwing",
  ogDescription: "Voyagez en taxi moto à bord de nos Honda Goldwing : selle ergonomique, carénage, enceintes passager et protection pluie. Le confort haut de gamme à Paris.",
});

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-seat-recline-extra", label: "Selle ergonomique et carénage" },
  { icon: "mdi-speaker", label: "Enceintes passager" },
  { icon: "mdi-weather-pouring", label: "Protection pluie fournie" },
];

// Fiche du hero : confort passager de la Honda Goldwing
const heroRows = [
  { label: "Selle ergonomique", detail: "Un soutien optimal, même sur les longs trajets" },
  { label: "Carénage et pare-brise réglable", detail: "Moins de turbulences et de bruit du vent" },
  { label: "Enceintes passager", detail: "Une qualité audio de premier ordre" },
  { label: "Jupe de protection", detail: "Contre la pluie, le vent et les débris de la route" },
];
</script>

<template>
  <SharedPageHero
    eyebrow="Nos motos taxi"
    title="Des Honda Goldwing pour votre confort"
    lead="Installé confortablement à l'arrière de nos Goldwing, profitez d'un trajet fluide et serein jusqu'à destination."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'Équipements' }, { label: 'Véhicules' }]"
  >
    <template #aside>
      <SharedHeroCard
        eyebrow="Notre flotte"
        title="Honda Goldwing 1800"
        :rows="heroRows"
        :link="{ to: '/equipments/security', label: 'Nos équipements de sécurité' }"
      />
    </template>
  </SharedPageHero>
  <EquipmentsVehicles />
  <HomeStatement />
  <SharedSectionMoveProposal
    title="Nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport>
    <template #title>
      Vous avez des questions sur nos services&nbsp;?
    </template></SharedSectionSupport
  >
</template>

