<script setup lang="ts">
definePageMeta({
  middleware: ["guest"],
});

useHead({
  title: "Connexion",
});
</script>

<template>
  <section class="login auth-scene">
    <v-row class="align-center">
      <v-col cols="12">
        <SharedAuthLoginCard />
        <SharedAuthHelp />
      </v-col>
    </v-row>
  </section>
</template>

<style lang="scss" scoped>
.login {
  min-height: calc(100svh - 80px);
  z-index: 1;
  display: flex;
}
</style>
