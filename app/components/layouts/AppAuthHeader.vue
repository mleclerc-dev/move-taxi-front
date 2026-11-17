<script setup lang="ts">
const drawer = ref<boolean>(false);

const { user } = useUser();
const { logout } = useAuth();

const navigationItems = ref<Array<any>>([
  {
    title: "Courses",
    href: "/account/home",
  },
  {
    title: "Paramètres",
    href: "/account/settings",
  },
  {
    title: "FAQ",
    href: "/account/faq",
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
            <NuxtLink activeClass="active" :href="navItem.href">
              {{ navItem.title }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <v-spacer />
      <span class="phone-action d-none d-sm-none d-md-flex">
        <a href="tel:+33681937825">
          <v-btn
            class="mr-1"
            color="primary"
            density="compact"
            icon="mdi-phone"
            size="small"
          ></v-btn>
          <span class="phone-number">(+33) 6 81 93 78 25</span>
        </a>
      </span>
      <v-spacer />
      <v-btn to="/booking" class="btn btn-primary d-none d-sm-none d-lg-flex"
        >Réserver</v-btn
      >
      <v-spacer class="d-none d-sm-none d-lg-flex" />
      <span class="account d-none d-sm-none d-lg-flex">
        <v-menu>
          <template v-slot:activator="{ props }">
            <a href="#" class="menu" @click.prevent v-bind="props">
              {{ user?.first_name }} {{ user?.last_name }}
              <v-icon icon="mdi-chevron-down"></v-icon>
            </a>
          </template>
          <v-list class="mt-3">
            <v-list-item>
              <a @click.prevent="logout()"> Déconnexion </a>
            </v-list-item>
          </v-list>
        </v-menu>
      </span>
      <v-spacer class="d-none d-sm-none d-lg-flex" />
      <span class="d-flex d-md-none d-lg-none">
        <v-app-bar-nav-icon
          @click="drawer = !drawer"
          color="primary"
        ></v-app-bar-nav-icon>
      </span>
    </v-container>
  </v-app-bar>
  <v-navigation-drawer
    app
    style="height: 260px"
    v-model="drawer"
    temporary
    location="top"
  >
    <nav class="mobile-nav" aria-label="main-navigation">
      <v-list class="text-center">
        <template v-for="navItem in navigationItems">
          <v-list-item>
            <NuxtLink activeClass="text-primary" :href="navItem.href">
              {{ navItem.title }}
            </NuxtLink>
          </v-list-item>
        </template>
        <v-list-item>
          <NuxtLink to="/booking">Réserver</NuxtLink>
        </v-list-item>
        <v-list-item>
          <a @click.prevent="logout()"> Déconnexion </a>
        </v-list-item>
      </v-list>
    </nav>
  </v-navigation-drawer>
</template>

<style lang="scss" scoped>
header {
  nav.main-nav {
    display: flex;
    align-items: center;

    ul {
      display: inline-flex;
      align-items: flex-start;
      gap: 30px;
    }
  }

  .phone-action {
    display: inline-flex;
    align-items: center;

    .phone-number {
      color: var(--gray-800, #27272a);
      font-family: "Barlow", sans-serif;
      font-size: 14px;
      padding: 5px;
      font-style: normal;
      font-weight: 600;
      line-height: 150%; /* 21px */
      letter-spacing: 2.8px;
      text-transform: uppercase;
    }
  }

  span.account {
    display: flex;
    gap: 10px;

    a {
      color: var(--brand-900, #571019);
      /* menu/default */
      font-family: "Barlow Condensed", sans-serif;
      font-size: 18px;
      font-style: normal;
      font-weight: 300;
      line-height: 150%; /* 24px */
      text-transform: uppercase;
    }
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
</style>
