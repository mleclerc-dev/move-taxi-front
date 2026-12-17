<script setup lang="ts">
// Chaque valeur est appuyée par un fait vérifiable ailleurs sur le site (FAQ, sécurité, tarifs)
const values = [
  { label: "Rapidité, sûreté et compétence", proof: "Vol ou train suivi en temps réel" },
  { label: "Des chauffeurs polis et compétents", proof: "Plus de 10 ans de conduite à Paris" },
  { label: "Un voyage sûr et sécurisé", proof: "Casque, veste, gants et gilet airbag fournis" },
  { label: "Une flotte récente et entretenue", proof: "Honda Goldwing 1800, contrôlées chaque année" },
  { label: "Un budget maîtrisé et 100\u00A0% transparent", proof: "Prix affiché avant de confirmer" },
];
</script>

<template>
  <section class="section about-intro">
    <v-container class="about-intro__grid">
      <div v-reveal>
        <p class="eyebrow">Notre vision</p>
        <h2 class="title">Votre partenaire de confiance en Île-de-France</h2>
        <p class="lead">
          Bienvenue chez Move, votre partenaire de confiance pour des déplacements rapides
          et professionnels en moto-taxi en Île-de-France.
        </p>
        <p class="about-intro__text">
          Notre vision de la profession est guidée par l’innovation, la sécurité et
          l’efficacité, et nous sommes fiers de mettre en place des normes élevées pour
          redéfinir l’expérience du transport personnel.
        </p>
      </div>
      <ul v-reveal="150" class="about-intro__values">
        <li v-for="value in values" :key="value.label">
          <v-icon icon="mdi-check" size="20" aria-hidden="true" />
          <span>
            {{ value.label }}
            <small class="about-intro__proof">{{ value.proof }}</small>
          </span>
        </li>
      </ul>
    </v-container>

    <!-- Citation : extrait filmé par nos chauffeurs (pluie d’automne, tablier de protection en place) à gauche -->
    <v-container class="about-intro__story">
      <figure v-reveal class="about-intro__media">
        <div class="about-intro__frame">
          <SharedAmbientVideo
            src="/videos/pluie-automne.mp4"
            poster="/images/about/pluie-automne.webp"
            label="la vidéo d’une Goldwing sous la pluie d’automne"
          />
        </div>
        <figcaption>
          <v-icon icon="mdi-weather-pouring" size="16" aria-hidden="true" />
          Par tous les temps&nbsp;: tablier de protection et vêtements de pluie fournis
        </figcaption>
      </figure>
      <div v-reveal="120" class="about-intro__quote">
        <!-- L’eyebrow porte déjà le filet « point – route – point » : pas de second ornement -->
        <p class="eyebrow">Notre promesse</p>
        <!-- Accroche courte en grand, le développement en texte courant -->
        <p class="about-intro__quote-title">Un service de première classe, à chaque trajet.</p>
        <p class="about-intro__quote-sub">
          Que vous voyagiez avec nous chaque semaine ou pour la première fois, chaque course compte
          autant&nbsp;: un chauffeur ponctuel, une Honda Goldwing entretenue et un équipement complet,
          même sous la pluie.
        </p>
        <p class="about-intro__quote-sub">
          Nos chauffeurs et notre service client sont là pour que chaque trajet se passe sans stress,
          confortablement et en sécurité.
        </p>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.about-intro__grid {
  display: grid;
  gap: var(--space-6);
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: var(--space-8);
  }
}

.about-intro .lead {
  margin-top: var(--space-3);
}

.about-intro__text {
  margin-top: var(--space-2);
  max-width: 60ch;
  line-height: 1.7;
  color: var(--color-text-muted);
}

.about-intro__values {
  display: grid;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  background: #fff;
  border: 1px solid var(--color-border);

  li {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding-block: 14px;
    font-size: 17px;

    & + li {
      border-top: 1px solid var(--color-border);
    }

    .v-icon {
      flex-shrink: 0;
      margin-top: 3px;
      color: var(--color-brand);
    }
  }
}

// Citation centrée, ouverte par l'ornement « point – route – point »
// Récit : vidéo portrait à gauche, citation à droite (empilées sur mobile)
.about-intro__story {
  display: grid;
  gap: var(--space-6);
  align-items: center;
  margin-top: var(--space-12);

  @media (min-width: 840px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: var(--space-8);
  }
}

.about-intro__media {
  position: relative;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;

  .about-intro__frame {
    position: relative;
    overflow: hidden;
    aspect-ratio: 4 / 5;
    border-radius: var(--radius-lg);
    background: var(--color-sand);
    box-shadow: var(--shadow-raised);
  }

  figcaption {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--color-text-muted);

    .v-icon {
      flex: none;
      color: var(--color-accent-strong);
    }
  }
}

.about-intro__quote {
  max-width: 56ch;

  .eyebrow {
    margin-bottom: var(--space-2);
  }

  // Accroche : grande sans écraser la vidéo voisine
  .about-intro__quote-title {
    font-family: var(--font-display);
    font-size: clamp(26px, 2.4vw, 32px);
    line-height: 1.25;
    color: var(--color-ink);
    text-wrap: balance;
  }

  .about-intro__quote-sub {
    margin-top: var(--space-2);
    font-size: 17px;
    line-height: 1.75;
    color: var(--color-text-muted);
  }
}

.about-intro__proof {
  display: block;
  margin-top: 2px;
  font-size: 14px;
  color: var(--color-text-muted);
}
</style>
