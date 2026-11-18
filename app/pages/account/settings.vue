<script lang="ts" setup>
import type User from "~~/api/models/User";
definePageMeta({
  middleware: ["verified"],
  layout: "auth",
});

const { user, updateUser, updateUserPassword } = useUser();
const { helmetSizes, jacketSizes } = useEquipment();
const { setSnackbar } = useSnackbar();

const formErrors = ref<Record<string, any>>({});
// Copie de travail : la saisie ne modifie pas le profil affiché ailleurs (en-tête) tant qu'il n'est pas enregistré
const userProfile = reactive({ ...toRaw(user.value) } as User);
const savingProfile = ref(false);
const savingPassword = ref(false);
const visiblePassword = reactive({
  current_password: false,
  password: false,
  password_confirmation: false,
});
const userPassword = reactive({
  current_password: "",
  password: "",
  password_confirmation: "",
});

// Erreur sans détail par champ (réseau, serveur) : on prévient quand même l'utilisateur
const handleError = (error: any) => {
  formErrors.value = error?.errors || {};

  if (!error?.errors) {
    setSnackbar({ show: true, type: "error", description: "La mise à jour a échoué, veuillez réessayer." });
  }
};

const submitUpdateUser = async () => {
  savingProfile.value = true;

  try {
    await updateUser(userProfile);
    // Resynchronise le formulaire avec les valeurs renvoyées par le serveur
    Object.assign(userProfile, toRaw(user.value));
    setSnackbar({
      show: true,
      description: "Votre compte a bien été mis à jour",
    });
    formErrors.value = {};
  } catch (error) {
    handleError(error);
  } finally {
    savingProfile.value = false;
  }
};

const submitUpdateUserPassword = async () => {
  savingPassword.value = true;

  try {
    await updateUserPassword(userPassword);
    setSnackbar({
      show: true,
      description: "Votre mot de passe a bien été mis à jour",
    });
    formErrors.value = {};
    // Vide les champs en conservant l'objet réactif (un remplacement casserait la liaison au formulaire)
    Object.assign(userPassword, { current_password: "", password: "", password_confirmation: "" });
  } catch (error) {
    handleError(error);
  } finally {
    savingPassword.value = false;
  }
};

const passwordFields = [
  { key: "current_password", label: "Mot de passe actuel *", autocomplete: "current-password" },
  { key: "password", label: "Nouveau mot de passe *", autocomplete: "new-password" },
  { key: "password_confirmation", label: "Confirmation du nouveau mot de passe *", autocomplete: "new-password" },
] as const;
</script>

<template>
  <v-container class="account-page">
    <AccountPageHeader
      eyebrow="Espace client"
      title="Paramètres du compte"
      lead="Vos coordonnées, vos informations de facturation, vos tailles d'équipement et votre mot de passe."
    />

    <v-form class="settings-panel" @submit.prevent="submitUpdateUser()">
      <fieldset class="settings-group">
        <div class="settings-group__intro">
          <legend>Vos coordonnées</legend>
          <p>Pour vous identifier et vous joindre au sujet de vos courses.</p>
        </div>
        <div class="settings-group__fields">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.first_name"
                :error-messages="formErrors.first_name"
                label="Prénom *"
                autocomplete="given-name"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.last_name"
                :error-messages="formErrors.last_name"
                label="Nom *"
                autocomplete="family-name"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.phone_number"
                :error-messages="formErrors.phone_number"
                label="Numéro de téléphone *"
                type="tel"
                autocomplete="tel"
                append-inner-icon="mdi-phone-outline"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.email"
                :error-messages="formErrors.email"
                label="Adresse email *"
                type="email"
                autocomplete="email"
                append-inner-icon="mdi-email-outline"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
          </v-row>
        </div>
      </fieldset>

      <fieldset class="settings-group">
        <div class="settings-group__intro">
          <legend>Facturation</legend>
          <p>Facultatif. Ces informations figurent sur vos bons de commande et vos factures.</p>
        </div>
        <div class="settings-group__fields">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.company"
                :error-messages="formErrors.company"
                label="Raison sociale"
                autocomplete="organization"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="userProfile.vat"
                :error-messages="formErrors.vat"
                label="Numéro de TVA intracommunautaire"
                variant="solo"
                flat
              ></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-textarea
                v-model="userProfile.address"
                :error-messages="formErrors.address"
                label="Adresse de facturation"
                autocomplete="street-address"
                rows="3"
                auto-grow
                variant="solo"
                flat
              ></v-textarea>
            </v-col>
          </v-row>
        </div>
      </fieldset>

      <fieldset class="settings-group">
        <div class="settings-group__intro">
          <legend>Équipement</legend>
          <p>Vos tailles de casque et de veste.</p>
        </div>
        <div class="settings-group__fields">
          <v-row>
            <v-col cols="12" sm="6">
              <v-select
                v-model="userProfile.helmet_size"
                :error-messages="formErrors.helmet_size"
                :items="helmetSizes"
                label="Taille de casque"
                variant="solo"
                flat
              ></v-select>
            </v-col>
            <v-col cols="12" sm="6">
              <v-select
                v-model="userProfile.jacket_size"
                :error-messages="formErrors.jacket_size"
                :items="jacketSizes"
                label="Taille de veste"
                variant="solo"
                flat
              ></v-select>
            </v-col>
          </v-row>
        </div>
      </fieldset>

      <div class="settings-panel__actions">
        <v-btn type="submit" flat class="btn btn-primary" :loading="savingProfile">Enregistrer</v-btn>
      </div>
    </v-form>

    <v-form class="settings-panel" @submit.prevent="submitUpdateUserPassword()">
      <fieldset class="settings-group">
        <div class="settings-group__intro">
          <legend>Mot de passe</legend>
          <p>Saisissez votre mot de passe actuel pour en choisir un nouveau.</p>
        </div>
        <div class="settings-group__fields">
          <v-row>
            <v-col v-for="field in passwordFields" :key="field.key" cols="12">
              <v-text-field
                v-model="userPassword[field.key]"
                :error-messages="formErrors[field.key]"
                :label="field.label"
                :autocomplete="field.autocomplete"
                :type="visiblePassword[field.key] ? 'text' : 'password'"
                variant="solo"
                flat
              >
                <template #append-inner>
                  <v-btn
                    :icon="visiblePassword[field.key] ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                    :aria-label="visiblePassword[field.key] ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
                    :aria-pressed="visiblePassword[field.key]"
                    variant="text"
                    size="small"
                    @click="visiblePassword[field.key] = !visiblePassword[field.key]"
                  />
                </template>
              </v-text-field>
            </v-col>
          </v-row>
        </div>
      </fieldset>

      <div class="settings-panel__actions">
        <v-btn type="submit" flat class="btn btn-primary" :loading="savingPassword">Changer le mot de passe</v-btn>
      </div>
    </v-form>
  </v-container>
</template>

<style lang="scss" scoped>
.account-page {
  padding-bottom: var(--space-12);
}

.settings-panel {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;

  & + & {
    margin-top: var(--space-4);
  }
}

// Un groupe = un intitulé à gauche, ses champs à droite (empilés sur mobile)
.settings-group {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: var(--space-3);
  border: 0;
  min-width: 0;

  & + & {
    border-top: 1px solid var(--color-border);
  }

  @media (min-width: 840px) {
    grid-template-columns: minmax(0, 280px) minmax(0, 1fr);
    gap: var(--space-6);
    padding: var(--space-4);
  }
}

.settings-group__intro {
  legend {
    padding: 0;
    font-family: var(--font-display);
    font-size: 22px;
    line-height: 1.25;
    color: var(--color-ink);
  }

  p {
    margin-top: 6px;
    font-size: 15px;
    line-height: 1.55;
    color: var(--color-text-muted);
  }
}

.settings-group__fields {
  min-width: 0;
}

.settings-panel__actions {
  display: flex;
  justify-content: flex-end;
  padding: var(--space-2) var(--space-3);
  border-top: 1px solid var(--color-border);
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
  background: var(--color-cream);

  @media (min-width: 840px) {
    padding-inline: var(--space-4);
  }
}
</style>
