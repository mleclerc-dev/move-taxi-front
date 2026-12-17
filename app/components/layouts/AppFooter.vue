<script setup lang="ts">
const year = new Date().getFullYear();

const columns = [
  {
    title: "Services",
    links: [
      { label: "Move aéroport", to: "/pricing#airport" },
      { label: "Move gare", to: "/pricing#train-station" },
      { label: "Mise à disposition", to: "/mise-a-disposition-taxi-moto" },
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

const { open: openConsent } = useConsent();

const legalLinks = [
  { label: "CGU", href: "/files/cgu.pdf" },
  { label: "Politique de cookies", href: "/files/rgpd.pdf" },
  { label: "Mentions légales", href: "/files/mentions-legales.pdf" },
];

// Copie du numéro (retour visuel 2 s)
const phoneCopied = ref(false);
let copiedTimer: ReturnType<typeof setTimeout> | undefined;

const copyPhone = async () => {
  try {
    await navigator.clipboard.writeText("06 81 93 78 25");
    phoneCopied.value = true;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (phoneCopied.value = false), 2000);
  } catch {
    // Presse-papiers indisponible : le lien d’appel reste utilisable
  }
};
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
          <p>Service de taxi moto à Paris et dans toute l’Île-de-France.</p>
          <div class="site-footer__social">
            <a href="https://www.linkedin.com/company/move-taxi-moto/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Move Taxi Moto">
              <v-icon icon="mdi-linkedin" size="22" aria-hidden="true" />
            </a>
            <a href="https://instagram.com/move_taximoto" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Move Taxi Moto">
              <v-icon icon="mdi-instagram" size="22" aria-hidden="true" />
            </a>
          </div>
          <!-- Installation de l'application : seulement si le navigateur le permet (ou iPhone / iPad) -->
          <ClientOnly>
            <SharedInstallApp variant="link" class="site-footer__install" />
          </ClientOnly>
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
              <!-- Sur ordinateur, appeler n’est pas toujours possible : copie du numéro avec confirmation -->
              <button type="button" class="site-footer__copy" @click="copyPhone">
                <v-icon :icon="phoneCopied ? 'mdi-check' : 'mdi-content-copy'" size="16" aria-hidden="true" />
                <span>{{ phoneCopied ? "Numéro copié" : "Copier le numéro" }}</span>
              </button>
              <span class="site-footer__sr-status" role="status">{{ phoneCopied ? "Numéro copié dans le presse-papiers" : "" }}</span>
            </li>
            <li>
              <a
                href="https://wa.me/33681937825"
                target="_blank"
                rel="noopener noreferrer"
                class="site-footer__whatsapp"
                aria-label="Écrire sur WhatsApp au 06 81 93 78 25"
              >
                <v-icon icon="mdi-whatsapp" size="20" aria-hidden="true" />
                Écrire sur WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Mot de la fin : l'accroche du site, en grand, comme une signature au bas d'une lettre -->
      <div class="site-footer__signoff">
        <p class="site-footer__tagline">Traversez Paris, <em>sans subir le trafic.</em></p>
        <NuxtLink to="/booking" class="site-footer__cta">
          Réserver une course
          <v-icon icon="mdi-arrow-right" size="18" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="site-footer__bottom">
        <p>© {{ year }} Move Taxi Moto</p>
        <nav aria-label="Informations légales">
          <ul>
            <li v-for="link in legalLinks" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener noreferrer" class="link-trace">{{ link.label }}</a>
            </li>
            <li>
              <!-- Rouvre le bandeau pour modifier son choix à tout moment (CNIL) -->
              <button type="button" class="footer__cookies link-trace" @click="openConsent()">Gérer les cookies</button>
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

  // Colonnes de liens deux par deux sur tablette, toutes alignées sur ordinateur
  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: 1.3fr repeat(3, minmax(0, 1fr));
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

.site-footer__install {
  margin-top: var(--space-2);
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
  gap: 0;
  line-height: 1.6;
}

// Cibles d'au moins 44 px de haut (mobile), sans changer l'espacement visuel
.site-footer__column a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-text);
}

.site-footer__phone {
  font-family: var(--font-display);
  font-size: 24px;
  color: var(--color-brand) !important;
  font-variant-numeric: tabular-nums;
}

.site-footer__whatsapp {
  gap: 8px;
  font-weight: 600;
  transition: color var(--duration) var(--ease-out);

  &:hover {
    color: var(--color-brand) !important;
  }
}

.site-footer__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 13px;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: color var(--duration) var(--ease-out);

  &:hover {
    color: var(--color-brand);
  }
}

.site-footer__sr-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  // Copyright aligné sur la ligne des liens légaux (zones tactiles de 44 px)
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-8);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-size: 14px;

  ul {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--space-3);
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }
}

// Bouton « Gérer les cookies » : même apparence que les liens légaux voisins
.footer__cookies {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.site-footer__signoff {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.site-footer__tagline {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(30px, 4.6vw, 56px);
  line-height: 1.05;
  letter-spacing: -0.015em;
  color: var(--color-text);

  em {
    font-style: normal;
    color: var(--color-brand);
  }
}

.site-footer__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-brand);
  border-bottom: 1px solid currentColor;

  .v-icon {
    transition: transform var(--duration) var(--ease-out);
  }

  &:hover .v-icon {
    transform: translateX(4px);
  }
}
</style>
