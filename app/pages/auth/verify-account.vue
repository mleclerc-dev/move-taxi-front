<script setup lang="ts">
definePageMeta({
  middleware: ["unverified"],
});

const { user } = useUser();
const { verifyAccount, sendVerificationCode } = useAuth();

const code = ref<string>("");
const formErrors = ref<any>({});

const phoneNumber = computed(() => {
  if (user.value?.phone_number) {
    return (
      user.value?.phone_number.substring(0, 2) +
      " ** ** ** " +
      user.value?.phone_number.substring(user.value?.phone_number.length - 2)
    );
  }

  return null;
});

const submit = async () => {
  try {
    formErrors.value = {};

    await verifyAccount(code.value);
  } catch (error: any) {
    formErrors.value = error?.errors;
    code.value = "";
  }
};

onMounted(() => sendVerificationCode());
</script>

<template>
  <section class="verify-account">
    <v-row class="align-center">
      <v-col cols="12">
        <v-card max-width="470" class="pa-5 mx-auto">
          <v-card-title><h2>Validation</h2></v-card-title>
          <hr class="mt-2 mb-4 mx-4" />
          <v-card-text v-if="formErrors?.code">
            <v-alert
              variant="outlined"
              type="error"
              color="primary"
              border="top"
            >
              Le code de vérification est invalide.
            </v-alert>
          </v-card-text>
          <v-card-subtitle>
            Afin de confirmer votre numéro de téléphone et valider votre
            inscription, nous avons envoyé un code de confirmation au numéro
            suivant:
          </v-card-subtitle>
          <v-card-text class="d-flex align-center justify-center">
            <span class="phone-number">
              {{ phoneNumber }}
            </span>
          </v-card-text>
          <v-card-subtitle class="text-center">
            Veuillez le rentrer ci-dessous pour finaliser l'inscription
          </v-card-subtitle>
          <v-card-text class="pt-0">
            <v-form @submit.prevent="submit()" class="pt-0">
              <v-row>
                <v-col cols="12">
                  <v-otp-input v-model="code"></v-otp-input>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-btn
                    type="submit"
                    :disabled="code.length !== 6"
                    flat
                    block
                    class="btn btn-primary py-6"
                    >Finalisation</v-btn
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
.verify-account {
  background: linear-gradient(
      (0deg, rgba(0, 0, 0, 0.37) 0%, rgba(0, 0, 0, 0.37) 100%)
    ),
    url("/images/auth/banner.webp");
  min-height: 100vh;
  background-size: cover;
  background-position: 50% 100%;
  z-index: 1;
  display: flex;

  .phone-number {
    color: var(--gray-900, #18181b);
    text-align: center;
    /* text-3xl/Bold */
    font-family: "Barlow", sans-serif;
    font-size: 30px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }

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
      font-size: 15px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
