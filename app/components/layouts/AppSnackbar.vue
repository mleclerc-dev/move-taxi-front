<script setup lang="ts">
const { snackbar, setSnackbar } = useSnackbar();

const closeSnackbar = () => {
  setSnackbar({
    show: false,
    type: snackbar.value?.type,
    description: snackbar.value?.description,
  });
};
</script>

<template>
  <v-snackbar
    v-model="snackbar.show"
    :color="snackbar.type"
    :timeout="5000"
  >
    <div class="text-body-large text--white">
      {{ snackbar.description }}
    </div>
    <template #actions>
      <v-btn color="white" icon="mdi-close" aria-label="Fermer" @click="closeSnackbar()"></v-btn>
    </template>
  </v-snackbar>
</template>
