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

// Renvoi du code : limité à un envoi par minute côté interface
const { setSnackbar } = useSnackbar();
const RESEND_DELAY = 60;
const resendIn = ref(RESEND_DELAY);
const resending = ref(false);
let timer: ReturnType<typeof setInterval> | null = null;

const startCooldown = () => {
  resendIn.value = RESEND_DELAY;
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    resendIn.value -= 1;
    if (resendIn.value <= 0 && timer) clearInterval(timer);
  }, 1000);
};

const resend = async () => {
  resending.value = true;

  try {
    await sendVerificationCode();
    setSnackbar({ show: true, description: "Un nouveau code vient de vous être envoyé." });
    startCooldown();
  } catch {
    setSnackbar({ show: true, type: "error", description: "L’envoi du code a échoué, réessayez dans un instant." });
  } finally {
    resending.value = false;
  }
};

onMounted(async () => {
  startCooldown();

  // Un échec d’envoi (réseau, opérateur SMS) est signalé plutôt que laissé en erreur silencieuse
  try {
    await sendVerificationCode();
  } catch {
    setSnackbar({ show: true, type: "error", description: "L’envoi du code a échoué. Utilisez « Renvoyer le code » dans un instant." });
  }
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section class="verify-account auth-scene">
    <v-row class="align-center">
      <v-col cols="12">
        <v-card max-width="470" class="auth-card mx-auto">
          <v-card-title><h1 class="card-heading">Vérifiez votre numéro</h1></v-card-title>
          <hr class="mt-2 mb-4 mx-4" />
          <v-card-text class="verify-account__intro">
            <p>Pour finaliser votre inscription, saisissez le code à 6&nbsp;chiffres envoyé par SMS au&nbsp;:</p>
            <p class="phone-number">{{ phoneNumber }}</p>
          </v-card-text>
          <v-card-text class="pt-0">
            <v-form @submit.prevent="submit()">
              <label id="verify-code-label" class="d-sr-only">Code de vérification à 6 chiffres</label>
              <v-otp-input
                v-model="code"
                aria-labelledby="verify-code-label"
                :error="!!formErrors?.code"
                autofocus
              ></v-otp-input>
              <v-alert
                v-if="formErrors?.code"
                class="mt-2 mb-4"
                variant="tonal"
                type="error"
                density="compact"
                role="alert"
              >
                Le code de vérification est invalide.
              </v-alert>
              <v-btn type="submit" :disabled="code.length !== 6" flat block class="btn btn-primary py-6 mt-2">
                Valider mon compte
              </v-btn>
            </v-form>
            <p class="verify-account__resend">
              Vous n’avez rien reçu&nbsp;?
              <button type="button" :disabled="resendIn > 0 || resending" @click="resend()">
                {{ resendIn > 0 ? `Renvoyer le code dans ${resendIn} s` : "Renvoyer le code" }}
              </button>
            </p>
          </v-card-text>
        </v-card>
        <SharedAuthHelp />
      </v-col>
    </v-row>
  </section>
</template>

<style lang="scss" scoped>
.verify-account {
  min-height: calc(100svh - 80px);
  z-index: 1;
  display: flex;
}

.verify-account__intro {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text);
}

.phone-number {
  margin-top: var(--space-1);
  font-family: var(--font-display);
  font-size: 30px;
  line-height: 1.3;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: var(--color-ink);
}

.verify-account__resend {
  margin-top: var(--space-2);
  font-size: 15px;
  text-align: center;
  color: var(--color-text-muted);

  button {
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    background: none;
    font: inherit;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--color-brand);
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;

    &:disabled {
      color: var(--color-text-muted);
      text-decoration: none;
      cursor: default;
    }
  }
}
</style>
