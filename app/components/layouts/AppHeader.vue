<script setup lang="ts">
const props = withDefaults(defineProps<{ overlay?: boolean }>(), { overlay: false });

const drawer = ref<boolean>(false);

// Header transparent tant que l'on est en haut d'une page à hero sombre
const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 24);

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

const isTransparent = computed(() => props.overlay && !scrolled.value && !drawer.value);

const route = useRoute();

const { isAuthenticated } = useAuth();

const PHONE_NUMBER = "+33681937825";
const PHONE_LABEL = "06 81 93 78 25";

const isActiveEquipmentMenu = computed((): boolean =>
  route.path.startsWith("/equipments")
);

const accountLink = computed(() =>
  isAuthenticated.value
    ? { to: "/account/home", label: "Mon compte" }
    : { to: "/auth/login", label: "Connexion" }
);

const navigationItems = [
  { title: "Accueil", href: "/" },
  { title: "Business", href: "/business" },
  { title: "Tarifs", href: "/pricing" },
  {
    title: "Équipements",
    children: [
      { title: "Véhicules", href: "/equipments/vehicles" },
      { title: "Sécurité", href: "/equipments/security" },
    ],
  },
  { title: "À propos", href: "/about" },
];

// Installation de l'application (PWA), proposée lorsque le navigateur le permet
const { $pwa } = useNuxtApp();
// $pwa est un objet réactif : ses propriétés se lisent sans « .value »
// (avec « .value », la condition valait toujours faux et le lien d'installation n'apparaissait jamais)
const canInstallApp = computed(() => Boolean($pwa?.showInstallPrompt && !$pwa?.isPWAInstalled));
const installApp = () => $pwa?.install();

// Referme le menu mobile à chaque navigation
watch(
  () => route.fullPath,
  () => (drawer.value = false)
);
</script>

<template>
  <v-app-bar flat height="80" class="site-header" :class="{ 'site-header--transparent': isTransparent }">
    <v-container class="site-header__inner">
      <NuxtLink class="site-header__logo" to="/" aria-label="Move Taxi Moto, accueil">
        <img src="/images/logo.svg" width="150" height="48" alt="Move Taxi Moto" />
      </NuxtLink>

      <nav aria-label="Navigation principale" class="site-nav">
        <ul>
          <li v-for="navItem in navigationItems" :key="navItem.title">
            <v-menu v-if="navItem.children" location="bottom start" offset="12">
              <template #activator="{ props, isActive }">
                <button
                  type="button"
                  class="site-nav__link"
                  :class="{ active: isActiveEquipmentMenu }"
                  :aria-expanded="isActive"
                  v-bind="props"
                >
                  {{ navItem.title }}
                  <v-icon size="16" icon="mdi-chevron-down" aria-hidden="true" />
                </button>
              </template>
              <v-list class="site-nav__submenu" density="comfortable">
                <v-list-item
                  v-for="child in navItem.children"
                  :key="child.href"
                  :to="child.href"
                  :title="child.title"
                />
              </v-list>
            </v-menu>
            <NuxtLink v-else class="site-nav__link" active-class="active" exact-active-class="active" :to="navItem.href">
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
        <!-- Action secondaire (contour), séparée du menu ; « Réserver » reste l'action principale -->
        <span class="site-header__divider" aria-hidden="true" />
        <NuxtLink class="site-header__account" :to="accountLink.to">
          <v-icon icon="mdi-account-circle-outline" size="18" aria-hidden="true" />
          <span class="site-header__account-label">{{ accountLink.label }}</span>
        </NuxtLink>
        <v-btn to="/booking" class="btn btn-primary site-header__cta" flat>Réserver</v-btn>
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
    <nav aria-label="Navigation principale (mobile)">
      <ul class="mobile-menu__list">
        <template v-for="navItem in navigationItems" :key="navItem.title">
          <template v-if="navItem.children">
            <li v-for="child in navItem.children" :key="child.href">
              <NuxtLink :to="child.href" active-class="active">{{ child.title }}</NuxtLink>
            </li>
          </template>
          <li v-else>
            <NuxtLink :to="navItem.href" exact-active-class="active">{{ navItem.title }}</NuxtLink>
          </li>
        </template>
      </ul>
    </nav>
    <div class="mobile-menu__footer">
      <a class="site-header__phone" :href="`tel:${PHONE_NUMBER}`">
        <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
        {{ PHONE_LABEL }}
      </a>
      <v-btn :to="accountLink.to" class="btn" variant="text" block prepend-icon="mdi-account-circle-outline">{{ accountLink.label }}</v-btn>
      <v-btn to="/booking" class="btn btn-primary" flat block>Réserver une course</v-btn>
      <v-btn
        v-if="canInstallApp"
        class="btn"
        variant="text"
        block
        prepend-icon="mdi-cellphone-arrow-down"
        @click="installApp"
      >
        Installer l'application
      </v-btn>
    </div>
  </v-navigation-drawer>
</template>
