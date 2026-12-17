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

// Retour de la connexion avec Google
const GOOGLE_MESSAGES: Record<string, string> = {
  google_denied: "La connexion avec Google a été annulée.",
  google_email: "Votre compte Google ne fournit pas d’adresse e-mail vérifiée.",
  google_failed: "La connexion avec Google a échoué. Réessayez ou utilisez votre e-mail.",
  google_unavailable: "La connexion avec Google n’est pas disponible pour le moment.",
};
const googleError = computed(() => GOOGLE_MESSAGES[String(route.query.error ?? "")] ?? null);
const googleLink = computed(() => route.query.google === "link");
const nextPath = computed(() => {
  const redirect = route.query.redirect;

  return typeof redirect === "string" && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : undefined;
});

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
  <v-card max-width="470" class="auth-card mx-auto">
    <v-card-title><h1 class="card-heading">Connexion</h1></v-card-title>
    <v-card-subtitle
      >Pas encore membre&nbsp;?
      <NuxtLink class="link" to="/auth/register"
        >Inscrivez-vous&nbsp;!</NuxtLink
      ></v-card-subtitle
    >
    <hr class="mt-2 mx-4" />
    <v-card-text>
      <v-alert v-if="googleError" class="mb-2" variant="outlined" type="error" color="primary" border="top" role="alert">
        {{ googleError }}
      </v-alert>
      <v-alert v-else-if="googleLink" class="mb-2" variant="outlined" type="info" color="primary" border="top">
        Un compte existe déjà avec cette adresse e-mail. Connectez-vous une fois avec votre mot de passe pour le relier à Google.
      </v-alert>
      <SharedAuthGoogleButton v-if="!googleLink" :next="nextPath" />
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
                >J’ai perdu mon mot de passe</NuxtLink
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
      font-family: var(--font-sans);
      font-weight: 500;
      font-size: 15px;
    }
  }

  .v-card-title {
    color: var(--gray-900, #18181b);
    font-family: var(--font-display);
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }

  .v-card-subtitle {
    font-family: var(--font-sans);
    color: var(--color-text-muted);
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;

    a.link {
      color: var(--brand-900, #571019);
      text-align: justify;
      font-family: var(--font-sans);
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
      color: var(--color-text-muted);
      text-decoration: underline;
      text-decoration-color: var(--color-border);
      text-underline-offset: 4px;
      transition:
        color var(--duration) var(--ease-out),
        text-decoration-color var(--duration) var(--ease-out);

      &:hover {
        color: var(--color-brand);
        text-decoration-color: currentColor;
      }

      text-align: justify;
      font-family: var(--font-sans);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 150%;
    }
  }
}
</style>
