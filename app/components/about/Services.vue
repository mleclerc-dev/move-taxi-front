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
          Notre vision de la profession est guidée par l'innovation, la sécurité et
          l'efficacité, et nous sommes fiers de mettre en place des normes élevées pour
          redéfinir l'expérience du transport personnel.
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

    <v-container>
      <div v-reveal class="about-intro__quote">
        <span class="about-intro__ornament" aria-hidden="true" />
        <p>
          Chaque trajet est une opportunité de vous offrir un service exceptionnel. Que vous
          soyez un voyageur fréquent ou occasionnel, vous méritez un service de première
          classe à chaque fois que vous montez à bord de nos moto-taxis.
        </p>
        <p class="about-intro__quote-sub">
          Notre équipe de chauffeurs professionnels et notre support client sont là pour
          vous garantir un voyage sans stress, confortable et sûr.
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
.about-intro__quote {
  max-width: 880px;
  margin: var(--space-12) auto 0;
  text-align: center;

  p {
    margin-inline: auto;
    max-width: 34ch;
    font-family: var(--font-display);
    font-size: clamp(26px, 3vw, 38px);
    line-height: 1.3;
    color: var(--color-ink);
  }

  .about-intro__quote-sub {
    max-width: 56ch;
    margin-top: var(--space-3);
    font-family: var(--font-sans);
    font-size: 17px;
    line-height: 1.7;
    color: var(--color-text-muted);
  }
}

.about-intro__ornament {
  position: relative;
  display: block;
  width: 96px;
  height: 8px;
  margin: 0 auto var(--space-4);
  background:
    radial-gradient(circle at 4px 50%, var(--color-brand) 3.5px, transparent 4px),
    radial-gradient(circle at calc(100% - 4px) 50%, var(--color-accent) 3.5px, transparent 4px),
    linear-gradient(var(--color-accent), var(--color-accent)) center / calc(100% - 16px) 1px no-repeat;
}
.about-intro__proof {
  display: block;
  margin-top: 2px;
  font-size: 14px;
  color: var(--color-text-muted);
}
</style>
