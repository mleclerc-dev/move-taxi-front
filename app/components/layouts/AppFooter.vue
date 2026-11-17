<script setup lang="ts">
const year = new Date().getFullYear();

const columns = [
  {
    title: "Services",
    links: [
      { label: "Move aéroport", to: "/pricing#airport" },
      { label: "Move gare", to: "/pricing#train-station" },
      { label: "Mise à disposition", to: "/pricing#disposal" },
      { label: "Business", to: "/business" },
    ],
  },
  {
    title: "Move Taxi Moto",
    links: [
      { label: "Tarifs", to: "/pricing" },
      { label: "Nos véhicules", to: "/equipments/vehicles" },
      { label: "Sécurité & équipements", to: "/equipments/security" },
      { label: "À propos", to: "/about" },
    ],
  },
];

const legalLinks = [
  { label: "CGU", href: "/files/cgu.pdf" },
  { label: "Politique de cookies", href: "/files/rgpd.pdf" },
  { label: "Mentions légales", href: "/files/mentions-legales.pdf" },
];
</script>

<template>
  <footer class="site-footer">
    <v-container>
      <!-- Signature « point – route – point » en ouverture du pied de page -->
      <div class="site-footer__route" aria-hidden="true" />

      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <NuxtLink to="/" aria-label="Move Taxi Moto, accueil">
            <img class="site-footer__logo" src="/images/logo.svg" width="150" height="48" alt="Move Taxi Moto" />
          </NuxtLink>
          <p>Service de taxi moto à Paris et dans toute l'Île-de-France.</p>
          <div class="site-footer__social">
            <a href="https://www.linkedin.com/company/move-taxi-moto/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Move Taxi Moto">
              <v-icon icon="mdi-linkedin" size="22" aria-hidden="true" />
            </a>
            <a href="https://instagram.com/move_taximoto" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Move Taxi Moto">
              <v-icon icon="mdi-instagram" size="22" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav v-for="column in columns" :key="column.title" :aria-label="column.title" class="site-footer__column">
          <h2 class="site-footer__heading">{{ column.title }}</h2>
          <ul>
            <li v-for="link in column.links" :key="link.to">
              <NuxtLink :to="link.to" class="link-trace">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="site-footer__column">
          <h2 class="site-footer__heading">Contact</h2>
          <ul>
            <li>
              <a href="tel:+33681937825" class="site-footer__phone">06 81 93 78 25</a>
            </li>
            <li>Du lundi au samedi<br />de 7h00 à 20h00</li>
          </ul>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© {{ year }} Move Taxi Moto</p>
        <nav aria-label="Informations légales">
          <ul>
            <li v-for="link in legalLinks" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener noreferrer" class="link-trace">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </v-container>
  </footer>
</template>

<style lang="scss">
// Pied de page clair : fond sable, texte encre (contrastes ≥ 4,5:1)
.site-footer {
  padding-top: var(--space-8);
  padding-bottom: var(--space-4);
  background: var(--color-sand);
  color: var(--color-text-muted);
  font-size: 15px;
  border-top: 1px solid var(--color-border);

  a {
    transition: color var(--duration) var(--ease-out);
  }

  a:hover {
    color: var(--color-brand);
  }
}

.site-footer__route {
  position: relative;
  height: 10px;
  margin-bottom: var(--space-6);

  // Filet en pointillés entre deux points (départ bordeaux, arrivée dorée)
  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 10px;
    right: 10px;
    border-top: 2px dotted var(--color-accent);
    transform: translateY(-50%);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 5px 50%, var(--color-brand) 4px, transparent 4.5px),
      radial-gradient(circle at calc(100% - 5px) 50%, var(--color-accent) 4px, transparent 4.5px);
  }
}

.site-footer__grid {
  display: grid;
  gap: var(--space-6);

  @media (min-width: 840px) {
    grid-template-columns: 1.4fr repeat(3, 1fr);
  }
}

.site-footer__logo {
  width: 150px;
  height: auto;
}

.site-footer__brand p {
  margin-top: var(--space-2);
  max-width: 30ch;
  line-height: 1.7;
}

.site-footer__social {
  display: flex;
  gap: var(--space-1);
  margin-top: var(--space-3);

  a {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: #fff;
    color: var(--color-text);
    transition:
      border-color var(--duration) var(--ease-out),
      color var(--duration) var(--ease-out),
      transform var(--duration) var(--ease-out);

    &:hover {
      border-color: var(--color-brand);
      color: var(--color-brand);
      transform: translateY(-2px);
    }
  }
}

.site-footer__heading {
  margin-bottom: var(--space-2);
  font-family: var(--font-sans) !important;
  font-size: 13px !important;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-accent-strong) !important;
}

.site-footer__column ul {
  display: grid;
  gap: 10px;
  line-height: 1.6;
}

.site-footer__column a {
  color: var(--color-text);
}

.site-footer__phone {
  font-family: var(--font-display);
  font-size: 24px;
  color: var(--color-brand) !important;
  font-variant-numeric: tabular-nums;
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-8);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: 14px;

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
}
</style>
