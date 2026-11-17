<script setup lang="ts">
definePageMeta({
  middleware: ["guest"],
});

useHead({
  title: "Move taxi - Service de moto taxi à Paris - Connexion",
});
</script>

<template>
  <section class="login">
    <v-row class="align-center">
      <v-col cols="12">
        <SharedAuthLoginCard />
      </v-col>
    </v-row>
  </section>
</template>

<style lang="scss" scoped>
.login {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.37) 0%, rgba(0, 0, 0, 0.37) 100%)
    ),
    url("/images/auth/banner.webp");
  min-height: 100vh;
  background-size: cover;
  background-position: 50% 100%;
  z-index: 1;
  display: flex;
}
</style>
