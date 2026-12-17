<script setup lang="ts">
definePageMeta({
  middleware: ["verified"],
  layout: 'auth'
});
</script>

<template>
  <v-container>
    <AccountPageHeader
      eyebrow="Espace client"
      title="Questions fréquentes"
      lead="Les réponses aux questions les plus posées par nos passagers."
    />
  </v-container>
  <SharedSectionQuestions hide-intro />
  <SharedSectionSupport
    ><template #title>
      Vous ne trouvez pas votre réponse&nbsp;?<br />
      Contactez-nous
    </template></SharedSectionSupport
  >
</template>
