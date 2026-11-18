<script setup lang="ts">
const equipments = [
  {
    icon: "/images/icons/helmet.svg",
    title: "Casque homologué",
    text: "Dernières avancées technologiques, protection maximale, ventilation optimale et intercom intégré pour échanger avec votre pilote.",
  },
  {
    icon: "/images/icons/jacket.svg",
    title: "Vêtements de protection",
    text: "Des matériaux haut de gamme résistants aux intempéries, avec doublures amovibles et ventilation ajustable pour votre confort.",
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
      <div v-reveal class="equipment__media">
        <NuxtImg
          src="/images/equipments/security/security.webp"
          alt="Casque, veste et protections fournis par Move Taxi Moto"
          format="webp"
          sizes="xs:100vw md:50vw lg:560px"
          loading="lazy"
        />
        <p class="equipment__tag">
          <v-icon icon="mdi-shield-check-outline" size="18" aria-hidden="true" />
          Fournis à chaque course
        </p>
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
          <li v-for="(item, index) in equipments" :key="item.title" v-reveal="index * 100" class="equipment-item">
            <img :src="item.icon" alt="" width="40" height="40" class="equipment-item__icon" />
            <div>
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

.equipment__media img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-raised);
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
.equipment__media {
  position: relative;
}

.equipment__tag {
  position: absolute;
  top: 16px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(250, 247, 244, 0.95);
  box-shadow: 0 4px 14px rgba(22, 19, 15, 0.16);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-brand);
}
</style>
