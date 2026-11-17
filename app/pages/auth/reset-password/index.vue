<script lang="ts" setup>
useHead({
  title: "Move taxi - Service de moto taxi à Paris - Réinitialisation du mot de passe",
});

const formErrors = ref<any>({});
const email = ref<string>("");
const password = ref<string>("");
const visiblePassword = ref<boolean>(false);
const passwordConfirmation = ref<string>("");
const visiblePasswordConfirmation = ref<boolean>(false);

const { resetPassword } = useAuth();
const { setSnackbar } = useSnackbar();
const route = useRoute();
const router = useRouter();

const submit = async () => {
  try {
    formErrors.value = {};

    await resetPassword(
      route.query?.token as string,
      email.value,
      password.value,
      passwordConfirmation.value
    );

    setSnackbar({
      show: true,
      description: "Votre mot de passe a bien été modifié",
    });

    setTimeout(() => router.push("/auth/login"), 1500);
  } catch (error: any) {
    formErrors.value = error?.errors;
  }
};
</script>

<template>
  <section class="reset-password">
    <v-row class="align-center">
      <v-col cols="12">
        <v-card max-width="470" class="pa-5 mx-auto">
          <v-card-title
            ><h2>Récupération de votre mot de passe</h2></v-card-title
          >
          <hr class="mt-2 mb-4 mx-4" />
          <v-card-subtitle>
            Afin de récupérer votre mot de passe, merci d’indiquer <br />
            votre adresse email ainsi qu'un nouveau mot de passe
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
                  <v-text-field
                    v-model="password"
                    label="Votre mot de passe *"
                    variant="solo"
                    :type="visiblePassword ? 'text' : 'password'"
                    :append-inner-icon="
                      visiblePassword
                        ? 'mdi-eye-off-outline'
                        : 'mdi-eye-outline'
                    "
                    @click:append-inner="visiblePassword = !visiblePassword"
                    :error-messages="formErrors?.password"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="passwordConfirmation"
                    label="Confirmation du mot de passe *"
                    variant="solo"
                    :type="visiblePasswordConfirmation ? 'text' : 'password'"
                    :append-inner-icon="
                      visiblePasswordConfirmation
                        ? 'mdi-eye-off-outline'
                        : 'mdi-eye-outline'
                    "
                    @click:append-inner="
                      visiblePasswordConfirmation = !visiblePasswordConfirmation
                    "
                    :error-messages="formErrors?.password_confirmation"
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
      </v-col>
    </v-row>
  </section>
</template>

<style lang="scss" scoped>
.reset-password {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.37) 0%, rgba(0, 0, 0, 0.37) 100%)
    ),
    url("/images/auth/banner.webp");
  min-height: 100vh;
  background-size: cover;
  background-position: 50% 100%;
  z-index: 1;
  display: flex;

  .v-card {
    background: var(--beige-100, #f2eeef);
    z-index: 2;

    .v-card-title {
      color: var(--gray-900, #18181b);
      font-family: "Gilda Display", sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .v-card-subtitle {
      color: var(--gray-900, #18181b);
      /* text-base/Regular */
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
