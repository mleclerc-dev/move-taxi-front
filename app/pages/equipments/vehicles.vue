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

// FAQ véhicules : confort et capacité de la Honda Goldwing, tels que présentés sur le site
const vehiclesFaq = [
  {
    question: "Pourquoi une Honda Goldwing ?",
    answer:
      "C’est une moto de grand tourisme pensée pour le passager : selle large et ergonomique, carénage et pare-brise réglable qui limitent le vent et le bruit, et une grande stabilité grâce à son moteur six cylindres à plat de 1 833 cm³. Le trajet est plus confortable que sur un scooter ou une moto classique.",
  },
  {
    question: "Combien de passagers par moto ?",
    answer: "Un seul passager, installé à l’arrière, derrière le chauffeur.",
  },
  {
    question: "Où ranger mon bagage ?",
    answer:
      "Dans les coffres de la Goldwing : un bagage cabine d’environ 10 kg et un petit sac ou une mallette d’ordinateur voyagent avec vous. Pour une valise plus volumineuse, appelez-nous avant de réserver.",
  },
  {
    question: "Puis-je écouter de la musique pendant le trajet ?",
    answer:
      "Oui : la Goldwing dispose d’enceintes pour le passager, et l’intercom du casque vous permet aussi de parler avec votre chauffeur.",
  },
  {
    question: "La moto est-elle adaptée aux longs trajets ?",
    answer:
      "Oui. La selle ergonomique soutient le passager même sur les trajets vers les aéroports, et le carénage protège du vent. Pour une journée de rendez-vous, la mise à disposition vous garde la même moto et le même chauffeur.",
  },
];
</script>

<template>
  <SharedPageHero
    eyebrow="Nos motos taxi"
    title="Des Honda Goldwing pour votre confort"
    lead="Installé confortablement à l’arrière de nos Goldwing, profitez d’un trajet fluide et serein jusqu’à destination."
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
  <EquipmentsOurService />
  <HomeStatement />
  <SharedSectionPageFaq title="Nos Honda Goldwing" :items="vehiclesFaq" sand />
  <SharedSectionSupport>
    <template #title>
      Vous avez des questions sur nos services&nbsp;?
    </template></SharedSectionSupport
  >
</template>

