<script lang="ts" setup>
definePageMeta({
  middleware: ["verified"],
  layout: "auth",
});

const { user, updateUser, updateUserPassword } = useUser();
const { helmetSizes, jacketSizes } = useEquipment();
const { setSnackbar } = useSnackbar();

const formErrors = ref({});
const userProfile = reactive(user.value);
const visiblePassword = reactive({
  current_password: false,
  password: false,
  password_confirmation: false,
});
let userPassword = reactive({
  current_password: "",
  password: "",
  password_confirmation: "",
});

const submitUpdateUser = async () => {
  try {
    await updateUser(userProfile);
    setSnackbar({
      show: true,
      description: "Votre compte a bien été mis à jour",
    });
    formErrors.value = {};
  } catch (error) {
    formErrors.value = error?.errors || {};
  }
};

const submitUpdateUserPassword = async () => {
  try {
    await updateUserPassword(userPassword);
    setSnackbar({
      show: true,
      description: "Votre mot de passe a bien été mis à jour",
    });
    formErrors.value = {};
    userPassword = {
      current_password: "",
      password: "",
      password_confirmation: "",
    };
  } catch (error) {
    formErrors.value = error?.errors || {};
  }
};
</script>

<template>
  <v-container class="account-page">
    <AccountPageHeader
      eyebrow="Espace client"
      title="Paramètres du compte"
      lead="Vos coordonnées, vos tailles d'équipement et votre mot de passe."
    />
    <section class="account-panel general">
      <h2>Informations générales</h2>
      <v-form @submit.prevent="submitUpdateUser()" class="mt-5">
        <v-row>
          <v-col cols="12" lg="6">
            <v-text-field
              v-model="userProfile.last_name"
              :error-messages="formErrors.last_name"
              label="Nom *"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="6">
            <v-text-field
              v-model="userProfile.first_name"
              :error-messages="formErrors.first_name"
              label="Prénom *"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userProfile.phone_number"
              :error-messages="formErrors.phone_number"
              label="Numéro de téléphone *"
              append-inner-icon="mdi-phone-outline"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userProfile.email"
              :error-messages="formErrors.email"
              label="Adresse email *"
              append-inner-icon="mdi-email-outline"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userProfile.company"
              :error-messages="formErrors.company"
              label="Raison sociale"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userProfile.vat"
              :error-messages="formErrors.vat"
              label="Numéro de TVA intracommunautaire"
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-textarea
              v-model="userProfile.address"
              :error-messages="formErrors.address"
              label="Adresse de facturation"
              variant="solo"
              flat
            ></v-textarea>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" lg="6">
            <v-select
              v-model="userProfile.helmet_size"
              :error-messages="formErrors.helmet_size"
              :items="helmetSizes"
              label="Taille de casque"
              variant="solo"
              flat
            ></v-select>
          </v-col>
          <v-col cols="12" lg="6">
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
        <v-row class="mt-3">
          <v-col cols="12">
            <v-btn type="submit" flat class="btn btn-primary"
              >Mettre à jour</v-btn
            >
          </v-col>
        </v-row>
      </v-form>
    </section>
    <section class="account-panel password">
      <h2>Mot de passe</h2>
      <v-form @submit.prevent="submitUpdateUserPassword()" class="mt-5">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userPassword.current_password"
              :error-messages="formErrors.current_password"
              label="Mot de passe actuel *"
              :type="visiblePassword.current_password ? 'text' : 'password'"
              :append-inner-icon="
                visiblePassword.current_password
                  ? 'mdi-eye-off-outline'
                  : 'mdi-eye-outline'
              "
              @click:append-inner="
                visiblePassword.current_password =
                  !visiblePassword.current_password
              "
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="userPassword.password"
              :error-messages="formErrors.password"
              label="Nouveau mot de passe *"
              :type="visiblePassword.password ? 'text' : 'password'"
              :append-inner-icon="
                visiblePassword.password
                  ? 'mdi-eye-off-outline'
                  : 'mdi-eye-outline'
              "
              @click:append-inner="
                visiblePassword.password = !visiblePassword.password
              "
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              label="Confirmation du nouveau mot de passe *"
              v-model="userPassword.password_confirmation"
              :error-messages="formErrors.password_confirmation"
              :type="
                visiblePassword.password_confirmation ? 'text' : 'password'
              "
              :append-inner-icon="
                visiblePassword.password_confirmation
                  ? 'mdi-eye-off-outline'
                  : 'mdi-eye-outline'
              "
              @click:append-inner="
                visiblePassword.password_confirmation =
                  !visiblePassword.password_confirmation
              "
              variant="solo"
              flat
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row class="mt-3">
          <v-col cols="12">
            <v-btn type="submit" class="btn btn-primary">Mettre à jour</v-btn>
          </v-col>
        </v-row>
      </v-form>
    </section>
  </v-container>
</template>

<style style="scss">
section.general,
section.password {
  max-width: 1080px;
  margin: 0 auto;
  padding: 50px;

  h2 {
    color: var(--gray-900, #18181b);
    /* text-xl/Medium */
    font-family: var(--font-display);
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }
}
</style>

<style lang="scss" scoped>
.account-page {
  padding-bottom: var(--space-12);
}

.account-panel {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;

  & + & {
    margin-top: var(--space-4);
  }
}
</style>
