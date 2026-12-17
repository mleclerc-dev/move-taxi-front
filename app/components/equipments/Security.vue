<script setup lang="ts">
type Season = "winter" | "summer";

// Tenue prêtée selon la saison ; le casque et le gilet airbag sont les mêmes toute l'année
const seasons = [
  {
    value: "winter" as Season,
    icon: "mdi-snowflake",
    label: "Tenue d’hiver",
    photos: [
      {
        src: "/images/equipments/security/tenue-hiver-gilet-airbag.webp",
        alt: "Passagère en tenue d’hiver : parka longue, gilet airbag, gants et casque modulable fermé",
      },
    ],
    clothing: {
      title: "Parka longue et gants",
      text: "Une parka chaude à capuche, qui descend jusqu’à mi-cuisse et se porte par-dessus vos vêtements, avec des gants pour garder les mains au chaud.",
    },
  },
  {
    value: "summer" as Season,
    icon: "mdi-white-balance-sunny",
    label: "Tenue d’été",
    photos: [
      {
        src: "/images/equipments/security/tenue-ete.webp",
        alt: "Passagère en tenue d’été : blouson ventilé, gilet airbag, gants et casque modulable ouvert",
      },
    ],
    clothing: {
      title: "Blouson ventilé et gants",
      text: "Un blouson léger en maille aérée, qui laisse passer l’air tout en vous protégeant, avec des gants renforcés.",
    },
  },
];

// Saison en cours à Paris (hiver d'octobre à mars), calculée au rendu serveur puis reprise telle quelle
const season = useState<Season>("equipment-season", () => {
  const month = Number(new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Europe/Paris" }).format(new Date()));
  return month >= 10 || month <= 3 ? "winter" : "summer";
});

const equipments = [
  {
    icon: "/images/icons/helmet.svg",
    title: "Casque homologué",
    text: "Dernières avancées technologiques, protection maximale, ventilation optimale et intercom intégré pour échanger avec votre pilote.",
  },
  {
    icon: "/images/icons/jacket.svg",
    // Les deux tenues sont dans la page (SEO, sans JS) : seule celle de la saison choisie est affichée
    seasonal: true,
  },
  {
    icon: "/images/icons/airbag.svg",
    title: "Gilet airbag",
    text: "Il détecte les chutes et déploie aussitôt un coussin d’air protecteur autour du torse, du cou et du dos.",
  },
];
</script>

<template>
  <section class="section security">
    <v-container class="security__grid">
      <div v-reveal>
        <p class="eyebrow">Des chauffeurs expérimentés</p>
        <h2 class="title">Votre sécurité est notre priorité absolue</h2>
        <p class="lead">
          Pour l’assurer, nous avons mis en place une série de mesures rigoureuses, avant,
          pendant et après chaque trajet.
        </p>
      </div>
      <ul v-reveal="120" class="security__measures">
        <li>
          <v-icon icon="mdi-account-tie-hat-outline" size="24" aria-hidden="true" />
          <p>
            <strong>Plus de 10 ans de conduite à Paris</strong> et dans ses environs&nbsp;: nos
            chauffeurs sont experts du transport de passagers.
          </p>
        </li>
        <li>
          <v-icon icon="mdi-wrench-check-outline" size="24" aria-hidden="true" />
          <p>
            <strong>Des contrôles annuels stricts</strong> garantissent le bon état de
            fonctionnement de nos motos.
          </p>
        </li>
        <li>
          <v-icon icon="mdi-lifebuoy" size="24" aria-hidden="true" />
          <p>
            <strong>Des protocoles d’urgence</strong> pour une tranquillité d’esprit totale tout
            au long du trajet.
          </p>
        </li>
      </ul>
    </v-container>
  </section>

  <section class="section section--sand equipment">
    <v-container class="equipment__grid">
      <div>
        <div class="equipment__bar">
          <fieldset class="season-switch">
            <legend class="season-switch__legend">Choisir la tenue à afficher</legend>
            <label v-for="item in seasons" :key="item.value" class="season-switch__option">
              <input v-model="season" type="radio" name="equipment-season" :value="item.value" />
              <span>
                <v-icon :icon="item.icon" size="18" aria-hidden="true" />
                {{ item.label }}
              </span>
            </label>
          </fieldset>
          <p class="equipment__tag">
            <v-icon icon="mdi-shield-check-outline" size="18" aria-hidden="true" />
            Fournis à chaque course
          </p>
        </div>
        <div v-reveal class="equipment__media">
          <div
            v-for="item in seasons"
            v-show="season === item.value"
            :key="item.value"
            class="equipment__photos"
            :data-season="item.value"
          >
            <NuxtImg
              v-for="photo in item.photos"
              :key="photo.src"
              :src="photo.src"
              :alt="photo.alt"
              format="webp"
              sizes="xs:100vw md:100vw lg:560px"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div>
        <div v-reveal>
          <p class="eyebrow">Équipements fournis</p>
          <h2 class="title">Une protection optimale, sans compromis sur le confort</h2>
          <p class="lead">
            En tant que motards expérimentés, nous avons choisi des équipements haut de gamme
            qui allient qualité, durabilité et performances.
          </p>
        </div>
        <ul class="equipment__list">
          <li v-for="(item, index) in equipments" :key="item.icon" v-reveal="index * 100" class="equipment-item">
            <img :src="item.icon" alt="" width="40" height="40" class="equipment-item__icon" />
            <template v-if="item.seasonal">
              <div v-for="{ value, clothing } in seasons" v-show="season === value" :key="value" :data-season="value">
                <h3 class="equipment-item__title">{{ clothing.title }}</h3>
                <p class="equipment-item__text">{{ clothing.text }}</p>
              </div>
            </template>
            <div v-else>
              <h3 class="equipment-item__title">{{ item.title }}</h3>
              <p class="equipment-item__text">{{ item.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.security__grid,
.equipment__grid {
  display: grid;
  gap: var(--space-6);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--space-8);
  }
}

.security .lead,
.equipment .lead {
  margin-top: var(--space-3);
}

.security__measures {
  display: grid;
  gap: var(--space-2);
  padding: 0;

  li {
    display: flex;
    gap: var(--space-2);
    padding: var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: #fff;
    line-height: 1.6;

    .v-icon {
      flex-shrink: 0;
      color: var(--color-brand);
    }

    strong {
      font-weight: 600;
    }
  }
}

.equipment__bar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
}

// Boutons radio natifs (clavier et lecteurs d'écran), habillés en sélecteur à deux options
.season-switch {
  display: inline-flex;
  margin: 0;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: #fff;
}

.season-switch__legend,
.season-switch__option input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.season-switch__option {
  position: relative;
  cursor: pointer;

  span {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 999px;
    font-weight: 500;
    white-space: nowrap;
    color: var(--color-text-muted);
    transition:
      color var(--duration) var(--ease-out),
      background-color var(--duration) var(--ease-out);
  }

  &:hover span {
    color: var(--color-brand);
  }

  input:checked + span {
    background: var(--color-brand);
    color: #fff;
  }

  input:focus-visible + span {
    outline: 2px solid var(--color-brand);
    outline-offset: 3px;
  }
}

// Même hauteur pour les deux saisons : la page ne bouge pas quand on change de tenue
.equipment__photos {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 12px;
  aspect-ratio: 4 / 5;

  img {
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: cover;
    object-position: 48% 0;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-raised);
  }
}

.equipment__list {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-4);
  padding: 0;
}

.equipment-item {
  display: flex;
  gap: var(--space-2);
  align-items: flex-start;
}

.equipment-item__icon {
  flex-shrink: 0;
  padding: 8px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #fff;
}

.equipment-item__title {
  font-size: 22px;
}

.equipment-item__text {
  margin-top: 4px;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.equipment__tag {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-brand);
}
</style>
