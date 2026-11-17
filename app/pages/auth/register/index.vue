<script setup lang="ts">
definePageMeta({
  middleware: ["guest"],
});

useHead({
  title: "Move taxi - Service de moto taxi à Paris - Inscription",
});

interface Register {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number: string;
}

const { register } = useAuth();
const config = useRuntimeConfig();
const router = useRouter();

const formErrors = ref<any>({});
const visiblePassword = ref<boolean>(false);
const acceptTos = ref<boolean>(false);
const registerUser: Register = reactive({
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  phone_number: "",
});

const submit = async () => {
  try {
    formErrors.value = {};

    await register(registerUser);

    router.push(config.public.homeUrl);
  } catch (error: any) {
    formErrors.value = error?.errors;
  }
};
</script>

<template>
  <section class="register">
    <v-row class="align-center">
      <v-col cols="12">
        <v-card max-width="500" class="pa-5 mx-auto">
          <v-card-title><h1 class="card-heading">Création du compte</h1></v-card-title>
          <hr class="mt-2 mb-4 mx-4" />
          <v-card-text>
            <v-form @submit.prevent="submit()" class="py-2">
              <v-row>
                <v-col cols="12" lg="6">
                  <v-text-field
                    v-model="registerUser.last_name"
                    autocomplete="family-name"
                    :error-messages="formErrors?.last_name"
                    label="Nom *"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
                <v-col cols="12" lg="6">
                  <v-text-field
                    v-model="registerUser.first_name"
                    autocomplete="given-name"
                    :error-messages="formErrors?.first_name"
                    label="Prénom *"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="registerUser.email"
                    type="email"
                    autocomplete="email"
                    :error-messages="formErrors?.email"
                    append-inner-icon="mdi-email-outline"
                    label="Votre adresse email *"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="registerUser.password"
                    autocomplete="new-password"
                    :error-messages="formErrors?.password"
                    :type="visiblePassword ? 'text' : 'password'"
                    :append-inner-icon="
                      visiblePassword
                        ? 'mdi-eye-off-outline'
                        : 'mdi-eye-outline'
                    "
                    @click:append-inner="visiblePassword = !visiblePassword"
                    label="Votre mot de passe *"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="registerUser.phone_number"
                    type="tel"
                    autocomplete="tel"
                    :error-messages="formErrors?.phone_number"
                    append-inner-icon="mdi-phone-outline"
                    label="Numéro de téléphone *"
                    variant="solo"
                    flat
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-row>
                    <v-col class="pt-0" cols="1">
                      <v-checkbox
                        v-model="acceptTos"
                        color="primary"
                        variant="solo"
                        flat
                      />
                    </v-col>
                    <v-col class="pt-4" cols="11">
                      <span class="accept-tos">
                        Move taxi moto collecte vos données pour la création et
                        la gestion de votre compte. En savoir plus sur
                        <NuxtLink target="_blank" rel="noopener noreferrer" to="/files/rgpd.pdf"
                          >la protection de vos données</NuxtLink
                        >. En continuant votre inscription, vous acceptez
                        <NuxtLink target="_blank" rel="noopener noreferrer" to="/files/cgu.pdf"
                          >nos conditions générales d'utilisations</NuxtLink
                        >.
                      </span>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <v-btn
                    type="submit"
                    :disabled="!acceptTos"
                    flat
                    block
                    class="btn btn-primary py-6"
                    >Je m'inscris</v-btn
                  >
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="12">
                  <span class="redirect-login"
                    ><NuxtLink to="/auth/login"
                      >J'ai déjà un compte</NuxtLink
                    ></span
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
.register {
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

    .accept-tos {
      color: var(--blue-gray-700, #334155);
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;

      a {
        color: var(--brand-900, #571019);
        text-align: justify;
        font-family: "Barlow", sans-serif;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%;
      }
    }

    .v-card-subtitle {
      color: var(--gray-900, #18181b);
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }

    .redirect-login {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      align-self: stretch;

      a {
        color: var(--blue-gray-600, #475569);
        text-align: justify;
        font-family: "Barlow", sans-serif;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 150%;
      }
    }
  }
}
</style>
