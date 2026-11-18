<script setup lang="ts">

useSeoMeta({
  title: "Qui sommes-nous ? Chauffeurs moto à Paris",
  description: "Découvrez Move Taxi Moto : une équipe de chauffeurs moto professionnels pour vos déplacements rapides et sûrs à Paris et en Île-de-France. Réservez en ligne.",
  ogTitle: "Qui sommes-nous ? Chauffeurs moto à Paris",
  ogDescription: "Découvrez Move Taxi Moto : une équipe de chauffeurs moto professionnels pour vos déplacements rapides et sûrs à Paris et en Île-de-France. Réservez en ligne.",
});

// Repères clés affichés en pied de hero
const heroHighlights = [
  { icon: "mdi-account-tie-hat-outline", label: "Chauffeurs professionnels" },
  { icon: "mdi-clock-fast", label: "Plus de 10 ans de conduite à Paris" },
  { icon: "mdi-map-marker-path", label: "Paris et Île-de-France" },
];

// Fiche du hero : nos engagements (mêmes engagements que sur l’accueil)
const heroRows = [
  { label: "Maîtrise", detail: "Prix forfaitaires connus dès la commande" },
  { label: "Rapidité", detail: "Une connaissance fine de la circulation parisienne" },
  { label: "Sécurité", detail: "Chauffeurs professionnels, équipements fournis" },
];
</script>

<template>
  <SharedPageHero
    eyebrow="À propos de Move Taxi Moto"
    title="Le service avant tout"
    lead="Offrir aux citadins une alternative de transport rapide et pratique&nbsp;: c’est l’ambition qui guide Move Taxi Moto et chacun de nos chauffeurs."
    :highlights="heroHighlights"
    :breadcrumbs="[{ label: 'À propos' }]"
  >
    <template #aside>
      <SharedHeroCard
        eyebrow="Nos engagements"
        title="Ce qui nous guide"
        :rows="heroRows"
        :link="{ to: '/booking', label: 'Réserver une course' }"
      />
    </template>
  </SharedPageHero>
  <AboutServices />
  <AboutTeam />
  <SharedSectionReviews />
  <SharedSectionMoveProposal
    title="Nos services"
  ></SharedSectionMoveProposal>
  <SharedSectionSupport
    ><template #title>
      Vous avez des questions sur nos services&nbsp;?
    </template></SharedSectionSupport
  >
</template>

