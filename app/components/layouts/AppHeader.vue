<script setup lang="ts">
const drawer = ref<boolean>(false);

const route = useRoute();

const { isAuthenticated } = useAuth();

const isActiveEquipmentMenu = computed((): boolean =>
  route.matched.some(({ path }) => path.startsWith("/equipments"))
);

const navigationItems = ref<Array<any>>([
  {
    title: "Accueil",
    href: "/",
  },
  {
    title: "Business",
    href: "/business",
  },
  {
    title: "Tarifs",
    href: "/pricing",
  },
  {
    title: "Equipements",
    href: "/equipments",
  },
  {
    title: "À propos",
    href: "/about",
  },
]);
</script>

<template>
  <v-app-bar fixed flat color="white" height="80">
    <v-container class="d-inline-flex align-center">
      <NuxtLink class="mr-5 flex-shrink-0" to="/">
        <v-img width="150" src="/images/logo.svg" alt="Move Taxi Moto" />
      </NuxtLink>
      <v-spacer />
      <nav
        aria-label="main-navigation"
        class="main-nav d-none d-md-flex d-lg-flex"
      >
        <ul>
          <li v-for="navItem in navigationItems">
            <template v-if="navItem.title == 'Equipements'">
              <v-menu>
                <template v-slot:activator="{ props }">
                  <a
                    href="#"
                    :class="{ active: isActiveEquipmentMenu }"
                    @click.prevent
                    v-bind="props"
                    >Equipements
                  </a>
                </template>
                <v-list class="mt-3">
                  <v-list-item>
                    <NuxtLink to="/equipments/vehicles" activeClass="active">
                      Véhicules
                    </NuxtLink>
                  </v-list-item>
                  <v-list-item>
                    <NuxtLink to="/equipments/security" activeClass="active">
                      Sécurité
                    </NuxtLink>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
            <template v-else>
              <NuxtLink activeClass="active" :href="navItem.href">
                {{ navItem.title }}
              </NuxtLink>
            </template>
          </li>
        </ul>
      </nav>
      <v-spacer />
      <span class="phone-action">
        <a href="tel:+33681937825">
          <v-btn
            class="mr-2"
            color="primary"
            density="compact"
            icon="mdi-phone-outline"
            variant="outlined"
            size="small"
          ></v-btn>
          <span class="phone-number">(+33) 6 81 93 78 25</span>
        </a>
      </span>
      <v-spacer />
      <nav aria-label="actions" class="actions">
        <template v-if="isAuthenticated">
          <v-btn to="/auth/login" class="d-none d-sm-flex btn"
            >Mon compte</v-btn
          >
        </template>
        <template v-else>
          <v-btn to="/auth/login" class="d-none d-md-flex btn">Connexion</v-btn>
        </template>
        <v-btn to="/booking" class="d-none d-md-flex btn btn-primary"
          >Réserver</v-btn
        >
      </nav>
      <v-spacer />
      <span class="d-flex d-md-none d-lg-none">
        <v-app-bar-nav-icon
          aria-label="Ouvrir le menu"
          @click="drawer = !drawer"
          color="primary"
        ></v-app-bar-nav-icon>
      </span>
    </v-container>
  </v-app-bar>
  <v-navigation-drawer
    app
    style="height: 500px"
    v-model="drawer"
    temporary
    location="top"
  >
    <nav class="mobile-nav" aria-label="main-navigation">
      <v-list class="text-center">
        <template v-for="navItem in navigationItems">
          <template v-if="navItem.title == 'Equipements'">
            <v-list-item>
              <NuxtLink to="/equipments/vehicles" activeClass="text-active">
                Véhicules
              </NuxtLink>
            </v-list-item>
            <v-list-item>
              <NuxtLink to="/equipments/security" activeClass="text-active">
                Sécurité
              </NuxtLink>
            </v-list-item>
          </template>
          <template v-else>
            <v-list-item>
              <NuxtLink activeClass="text-primary" :href="navItem.href">
                {{ navItem.title }}
              </NuxtLink>
            </v-list-item>
          </template>
        </template>
        <div class="my-5">
          <span class="phone-action">
            <v-btn
              class="mr-2"
              color="primary"
              density="compact"
              icon="mdi-phone-outline"
              variant="outlined"
              size="small"
            ></v-btn>
            <span class="phone-number">(+33) 6 81 93 78 25</span>
          </span>
        </div>
        <div class="my-5">
          <v-btn
            style="max-width: 200px"
            to="/auth/login"
            flat
            class="btn text-center mx-auto"
            >{{ isAuthenticated ? "Mon compte" : "Connexion" }}</v-btn
          >
        </div>
        <div class="my-5">
          <v-btn
            style="max-width: 200px"
            to="/booking"
            class="btn text-center mx-auto btn-primary"
            >Réserver</v-btn
          >
        </div>
      </v-list>
    </nav>
  </v-navigation-drawer>
</template>

<style lang="scss">
header {
  nav.main-nav {
    align-items: center;

    ul {
      display: inline-flex;
      align-items: center;
      gap: 30px;
    }
  }
  nav.actions {
    display: flex;
    gap: 10px;
  }
}

nav a,
.v-list-item__content a {
  font-family: "Barlow Condensed", sans-serif;
  color: var(--gray-800, #27272a);
  font-size: 18px;
  font-weight: 300;
  display: inline-block;
  position: relative;
  white-space: nowrap;
  line-height: 150%;
  text-transform: uppercase;

  &::after,
  &.active::after {
    content: "";
    position: absolute;
    width: 50%;
    transform: scaleX(0);
    height: 1px;
    bottom: -4px;
    left: 0;
    background-color: var(--gray-800, #27272a);
    transform-origin: bottom right;
    transition: transform 0.25s ease-out;
  }

  &.active::after,
  &:hover::after {
    transform: scaleX(1);
    transform-origin: bottom left;
  }
}

// Numéro affiché uniquement lorsque la largeur permet de tout aligner sur une ligne
.phone-action {
  display: none;
  align-items: center;
  white-space: nowrap;

  @media (min-width: 1280px) {
    display: inline-flex;
  }

  .phone-number {
    color: var(--gray-800, #27272a);
    font-family: "Barlow", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 150%; /* 21px */
    letter-spacing: 2.8px;
    text-transform: uppercase;
  }
}
.v-btn--icon .v-icon {
  --v-icon-size-multiplier: 0.85;
}
</style>
