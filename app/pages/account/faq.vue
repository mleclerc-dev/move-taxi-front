<script setup lang="ts">
definePageMeta({
  middleware: ["verified"],
  layout: 'auth'
});
</script>

<template>
  <SharedSectionQuestions />
  <SharedSectionSupport
    ><template #title>
      Vous ne trouvez pas de réponses dans nos FAQ ?<br />
      N'hésitez pas à nous appeler
    </template></SharedSectionSupport
  >
</template>
