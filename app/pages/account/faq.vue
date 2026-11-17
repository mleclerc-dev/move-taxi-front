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
  <SharedSectionQuestions />
  <SharedSectionSupport
    ><template #title>
      Vous ne trouvez pas de réponses dans nos FAQ&nbsp;?<br />
      N'hésitez pas à nous appeler
    </template></SharedSectionSupport
  >
</template>
