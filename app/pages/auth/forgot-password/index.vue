<script lang="ts" setup>

useHead({
  title: "Mot de passe oublié",
});

const formErrors = ref<any>({});
const email = ref<string>("");

const { forgotPassword } = useAuth();
const { setSnackbar } = useSnackbar();

const submit = async () => {
  try {
    formErrors.value = {};

    await forgotPassword(email.value);

    setSnackbar({
      show: true,
      description:
        "Un lien de réinitialisation de mot de passe a été envoyé sur votre boite email.",
    });

    email.value = "";
  } catch (error: any) {
    formErrors.value = error?.errors;
  }
};
</script>

<template>
  <section class="forgot-password auth-scene">
    <v-row class="align-center">
      <v-col cols="12">
        <v-card max-width="470" class="auth-card mx-auto">
          <v-card-title
            ><h1 class="card-heading">Récupération de votre mot de passe</h1></v-card-title
          >
          <hr class="mt-2 mb-4 mx-4" />
          <v-card-subtitle>
            Afin de récupérer votre mot de passe, merci d’indiquer <br />
            votre adresse email.
          </v-card-subtitle>
          <v-card-text>
            <v-form @submit.prevent="submit()" class="py-5">
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="email"
                    append-inner-icon="mdi-email-outline"
                    label="Votre adresse email *"
                    variant="solo"
                    :error-messages="formErrors?.email"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-btn type="submit" flat block class="btn btn-primary py-6"
                    >Réinitialiser</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
        </v-card>
        <SharedAuthHelp />
      </v-col>
    </v-row>
  </section>
</template>

<style lang="scss" scoped>
.forgot-password {
  min-height: calc(100svh - 80px);
  z-index: 1;
  display: flex;

  .v-card {
    background: var(--beige-100, #f2eeef);
    z-index: 2;

    .v-card-title {
      color: var(--gray-900, #18181b);
      font-family: var(--font-display);
      font-size: 18px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .v-card-subtitle {
      color: var(--gray-900, #18181b);
      /* text-base/Regular */
      font-family: var(--font-sans);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
