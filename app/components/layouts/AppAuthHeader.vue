<script setup lang="ts">
const drawer = ref<boolean>(false);
const route = useRoute();
const { user } = useUser();
const { logout } = useAuth();

const PHONE_NUMBER = "+33681937825";
const PHONE_LABEL = "06 81 93 78 25";

const navigationItems = [
  { title: "Mes courses", href: "/account/home" },
  { title: "Paramètres", href: "/account/settings" },
  { title: "FAQ", href: "/account/faq" },
];

const fullName = computed(() => [user.value?.first_name, user.value?.last_name].filter(Boolean).join(" "));

watch(
  () => route.fullPath,
  () => (drawer.value = false)
);
</script>

<template>
  <v-app-bar flat height="80" class="site-header">
    <v-container class="site-header__inner">
      <NuxtLink class="site-header__logo" to="/" aria-label="Move Taxi Moto, accueil">
        <img src="/images/logo.svg" width="150" height="48" alt="Move Taxi Moto" />
      </NuxtLink>

      <nav aria-label="Espace client" class="site-nav">
        <ul>
          <li v-for="navItem in navigationItems" :key="navItem.href">
            <NuxtLink class="site-nav__link" active-class="active" :to="navItem.href">
              {{ navItem.title }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="site-header__actions">
        <a class="site-header__phone" :href="`tel:${PHONE_NUMBER}`">
          <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
          {{ PHONE_LABEL }}
        </a>
        <LayoutsLanguageSwitch />
        <v-btn to="/booking" class="btn btn-primary" flat>Réserver</v-btn>
        <v-menu location="bottom end" offset="12">
          <template #activator="{ props }">
            <button type="button" class="site-nav__link account-menu" v-bind="props">
              <span class="account-menu__avatar" aria-hidden="true">{{ user?.first_name?.charAt(0) }}</span>
              {{ fullName }}
              <v-icon icon="mdi-chevron-down" size="16" aria-hidden="true" />
            </button>
          </template>
          <v-list class="site-nav__submenu" density="comfortable">
            <v-list-item to="/account/settings" prepend-icon="mdi-account-cog-outline" title="Mon profil" />
            <v-list-item prepend-icon="mdi-logout" title="Déconnexion" @click="logout()" />
          </v-list>
        </v-menu>
      </div>

      <v-app-bar-nav-icon
        class="site-header__burger"
        aria-label="Ouvrir le menu"
        :aria-expanded="drawer"
        @click="drawer = !drawer"
      />
    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="right" width="320" :order="-1" class="mobile-menu">
    <div class="mobile-menu__header">
      <img src="/images/logo.svg" width="120" height="38" alt="" />
      <v-btn icon="mdi-close" variant="text" aria-label="Fermer le menu" @click="drawer = false" />
    </div>
    <nav aria-label="Espace client (mobile)">
      <ul class="mobile-menu__list">
        <li v-for="navItem in navigationItems" :key="navItem.href">
          <NuxtLink :to="navItem.href" active-class="active">{{ navItem.title }}</NuxtLink>
        </li>
      </ul>
    </nav>
    <div class="mobile-menu__footer">
      <a class="site-header__phone" :href="`tel:${PHONE_NUMBER}`">
        <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
        {{ PHONE_LABEL }}
      </a>
      <v-btn to="/booking" class="btn btn-primary" flat block>Réserver une course</v-btn>
      <LayoutsLanguageSwitch />
      <v-btn class="btn" variant="text" block prepend-icon="mdi-logout" @click="logout()">Déconnexion</v-btn>
    </div>
  </v-navigation-drawer>
</template>

<style lang="scss" scoped>
.account-menu {
  gap: 10px;
  text-transform: none;
  letter-spacing: 0;
  font-size: 15px;
}

.account-menu__avatar {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-brand-soft);
  color: var(--color-brand);
  font-family: var(--font-display);
  font-size: 16px;
  text-transform: uppercase;
}
</style>
