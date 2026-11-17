<script setup lang="ts">
interface Credentials {
  email: string;
  password: string;
  remember: boolean;
}

const formErrors = ref({ credentials: null, email: null, password: null });
const visiblePassword = ref<boolean>(false);
const credentials: Credentials = reactive({
  email: "",
  password: "",
  remember: false,
});

const { login } = useAuth();
const config = useRuntimeConfig();
const router = useRouter();
const route = useRoute();

const submit = async () => {
  try {
    formErrors.value = { credentials: null, email: null, password: null };

    await login(credentials.email, credentials.password, credentials.remember);

    // Uniquement des chemins internes (pas de redirection vers un site externe)
    const redirect = route.query?.redirect;
    const isInternalPath =
      typeof redirect === "string" &&
      redirect.startsWith("/") &&
      !redirect.startsWith("//");

    router.push(isInternalPath ? redirect : config.public.homeUrl);
  } catch (error: any) {
    formErrors.value = error?.errors || {
      email: null,
      password: null,
      credentials: "Identifiants invalides",
    };
  }
};
</script>

<template>
  <v-card max-width="470" class="pa-5 mx-auto">
    <v-card-title><h1 class="card-heading">Connexion</h1></v-card-title>
    <v-card-subtitle
      >Pas encore membre ?
      <NuxtLink class="link" to="/auth/register"
        >Inscrivez-vous !</NuxtLink
      ></v-card-subtitle
    >
    <hr class="mt-2 mx-4" />
    <v-card-text>
      <template v-if="formErrors?.credentials">
        <v-alert variant="outlined" type="error" color="primary" border="top">
          Identifiants invalides
        </v-alert>
      </template>
      <v-form @submit.prevent="submit()" class="py-5">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="credentials.email"
              type="email"
              autocomplete="email"
              :error-messages="formErrors.email"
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
              v-model="credentials.password"
              autocomplete="current-password"
              :error-messages="formErrors.password"
              :append-inner-icon="
                visiblePassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'
              "
              :type="visiblePassword ? 'text' : 'password'"
              @click:append-inner="visiblePassword = !visiblePassword"
              label="Votre mot de passe *"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-checkbox
              color="primary"
              label="Se souvenir de moi"
              hide-details
              flat
            ></v-checkbox>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-btn type="submit" flat block class="btn btn-primary py-6"
              >Connexion</v-btn
            >
          </v-col>
          <v-col cols="12">
            <span class="forgot-password"
              ><NuxtLink to="/auth/forgot-password"
                >J'ai perdu mon mot de passe</NuxtLink
              ></span
            >
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style lang="scss" scoped>
.v-card {
  background: var(--beige-100, #f2eeef);
  z-index: 2;

  .v-alert--variant-plain,
  .v-alert--variant-outlined,
  .v-alert--variant-text,
  .v-alert--variant-tonal {
    background: white;

    .v-alert__content {
      font-family: "Barlow";
      font-weight: 500;
      font-size: 15px;
    }
  }

  .v-card-title {
    color: var(--gray-900, #18181b);
    font-family: "Gilda Display", sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  .v-card-subtitle {
    font-family: "Barlow", sans-serif;
    color: var(--blue-gray-700, #334155);
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: 150%;

    a.link {
      color: var(--brand-900, #571019);
      text-align: justify;
      font-family: "Barlow", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 150%;
    }
  }

  .forgot-password {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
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
</style>
