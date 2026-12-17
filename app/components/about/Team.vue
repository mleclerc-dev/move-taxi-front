<script setup lang="ts">
const driver = {
  name: "Nicolas Leclerc",
  role: "Directeur général",
  linkedin: "https://www.linkedin.com/in/nicolas-lclc",
  quote:
    "Je suis un entrepreneur passionné par le monde de la moto et fervent défenseur de la mobilité urbaine efficace. Mon parcours m’a conduit à réaliser mon rêve\u00A0: créer une société de moto taxi qui réinvente la façon dont nous nous déplaçons en ville.",
};
</script>

<template>
  <section class="section section--sand team">
    <v-container>
      <div v-reveal class="team-feature">
        <NuxtImg
          class="team-feature__photo"
          src="/images/about/nicolas-chauffeur.webp"
          alt="Nicolas, chauffeur de Move Taxi Moto, en parka avec gants et casque à intercom"
          width="1024"
          height="1536"
          sizes="xs:100vw md:100vw lg:480px"
          format="webp"
          loading="lazy"
        />
        <div class="team-feature__body">
          <div>
            <p class="eyebrow">Notre équipe</p>
            <h2 class="title">Votre chauffeur, Nicolas</h2>
          </div>
          <blockquote class="member__quote">« {{ driver.quote }} »</blockquote>
          <div class="member__identity">
            <div>
              <p class="member__name">{{ driver.name }}</p>
              <p class="member__role">{{ driver.role }}</p>
            </div>
            <a
              :href="driver.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="member__linkedin"
              :aria-label="`LinkedIn de ${driver.name}`"
            >
              <v-icon icon="mdi-linkedin" size="22" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <!-- Assurance dédiée à l'activité (texte fourni par le client) : bandeau sombre, logo officiel en version claire -->
      <aside v-reveal class="team-insurance" aria-labelledby="team-insurance-title">
        <div class="team-insurance__body">
          <p class="team-insurance__eyebrow">Assurance</p>
          <h3 id="team-insurance-title" class="team-insurance__title">Une assurance dédiée à notre activité</h3>
          <p class="team-insurance__text">
            La sécurité et la tranquillité de nos passagers sont au cœur de nos priorités. Pour exercer notre activité
            de taxi moto avec sérieux, nous avons souscrit auprès de la Mutuelle des Motards une assurance adaptée,
            comprenant la responsabilité civile et la responsabilité civile professionnelle. Elle encadre notre activité
            et prévoit une couverture pour les dommages relevant des garanties souscrites, dans les conditions du contrat.
          </p>
        </div>
        <div class="team-insurance__proof">
          <p class="team-insurance__label">Assurés auprès de</p>
          <img
            src="/images/about/mutuelle-des-motards-clair.svg"
            alt="La Mutuelle des Motards"
            width="200"
            height="40"
            class="team-insurance__logo"
          />
          <ul class="team-insurance__covers">
            <li>
              <v-icon icon="mdi-shield-check-outline" size="18" aria-hidden="true" />
              Responsabilité civile
            </li>
            <li>
              <v-icon icon="mdi-shield-check-outline" size="18" aria-hidden="true" />
              Responsabilité civile professionnelle
            </li>
          </ul>
        </div>
      </aside>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.team-feature {
  display: grid;
  gap: var(--space-4);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: var(--space-8);
  }
}

.team-feature__photo {
  display: block;
  width: 100%;
  max-width: none;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  // Portrait en pied : cadré sur le visage et la tenue
  object-position: 50% 0;
  background: #f4efec;
  border-radius: var(--radius-lg);
}

.team-feature__body {
  display: grid;
  gap: var(--space-3);

  .title {
    margin: 0;
  }
}

.member__quote {
  margin: 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
}

.member__identity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
}

.member__name {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--color-text);
}

.member__role {
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-brand);
}

.member__linkedin {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  color: var(--color-text);

  &:hover {
    border-color: var(--color-brand);
    color: var(--color-brand);
  }
}
// Bandeau sombre (encre du site) : le logo de l'assureur, en version claire, s'y fond sans cadre
.team-insurance {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-6);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  background: var(--color-ink);
  color: var(--color-text-inverse);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: var(--space-8);
    align-items: center;
    padding: var(--space-6);
  }
}

.team-insurance__eyebrow,
.team-insurance__label {
  margin: 0 0 var(--space-1);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-accent);
}

.team-insurance__title {
  margin: 0 0 var(--space-2);
  font-family: var(--font-display);
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 400;
  line-height: 1.2;
  color: var(--color-text-inverse);
}

.team-insurance__text {
  max-width: 68ch;
  margin: 0;
  line-height: 1.75;
  color: var(--color-text-inverse-muted);
}

// Preuve : séparée du texte par un filet, à droite sur grand écran, en dessous sinon
.team-insurance__proof {
  padding-top: var(--space-3);
  border-top: 1px solid rgba(247, 243, 238, 0.16);

  @media (min-width: 1024px) {
    padding: 0 0 0 var(--space-6);
    border-top: 0;
    border-left: 1px solid rgba(247, 243, 238, 0.16);
  }
}

.team-insurance__logo {
  display: block;
  width: 190px;
  height: auto;
  margin: var(--space-2) 0 var(--space-3);
}

.team-insurance__covers {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    gap: 10px;
    align-items: center;
    font-size: 15px;
    color: var(--color-text-inverse);
  }

  .v-icon {
    flex-shrink: 0;
    color: var(--color-accent);
  }
}
</style>
