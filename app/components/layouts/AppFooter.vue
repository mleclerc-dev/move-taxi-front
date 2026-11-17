<template>
  <v-footer>
    <v-container class="d-md-inline-flex justify-center align-center">
      <NuxtLink class="d-flex justify-center align-center" to="/">
        <img class="mb-5" width="150" src="/images/logo.svg" alt="Move Taxi Moto" />
      </NuxtLink>
      <v-spacer />
      <nav aria-label="my-5 nav-footer">
        <ul class="d-md-inline-flex">
          <li class="text-center"><a target="_blank" rel="noopener noreferrer" href="/files/cgu.pdf">CGU</a></li>
          <li class="text-center">
            <a target="_blank" rel="noopener noreferrer" href="/files/rgpd.pdf">Politique de cookie</a>
          </li>
          <li class="text-center">
            <a target="_blank" rel="noopener noreferrer" href="/files/mentions-legales.pdf"
              >Mentions légales</a
            >
          </li>
          <li class="text-center">
            <NuxtLink to="/equipments/security">Équipements</NuxtLink>
          </li>
        </ul>
      </nav>
      <span class="d-flex d-md-inline-flex my-5 social-links">
        <a
          class="px-2"
          href="https://www.linkedin.com/company/move-taxi-moto/"
          target="_blank" rel="noopener noreferrer"
          ><img width="25" src="/images/icons/linkedin.svg" alt="LinkedIn de Move Taxi Moto"
        /></a>
        <a href="https://instagram.com/move_taximoto" target="_blank" rel="noopener noreferrer"
          ><img
            width="28"
            src="/images/icons/instagram.svg"
            alt="Instagram de Move Taxi Moto"
        /></a>
      </span>
    </v-container>
  </v-footer>
</template>

<style lang="scss" scoped>
footer.v-footer {
  border-top: 1px solid var(--gray-800, #27272a);

  .social-links {
    font-family: "Barlow Condensed", sans-serif;
    color: var(--gray-800, #27272a);
    font-size: 18px;
    font-weight: 300;
    align-items: center;
    justify-content: center;
    line-height: 150%;
    text-transform: uppercase;
  }

  ul {
    gap: 20px;

    li > a {
      font-family: "Barlow Condensed", sans-serif;
      color: var(--gray-800, #27272a);
      font-size: 18px;
      font-weight: 300;
      line-height: 150%;
      text-transform: uppercase;
      padding: 5px 0;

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
  }
}
</style>
