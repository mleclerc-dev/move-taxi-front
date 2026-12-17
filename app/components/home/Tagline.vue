<template>
  <!-- Phrase d'accroche du client, en grand, juste sous le bandeau des trajets -->
  <section class="section home-tagline">
    <v-container>
      <span class="home-tagline__route" aria-hidden="true" />
      <h2 v-reveal class="home-tagline__text">
        <span class="home-tagline__first">Votre rendez-vous est à l’heure.</span>
        <em>Votre moto taxi aussi</em>&nbsp;: équipement fourni et prix fixe annoncé dès la réservation.
      </h2>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.home-tagline {
  padding-bottom: var(--space-6);
  text-align: center;
}

// Signature point – route – point
.home-tagline__route {
  display: block;
  width: 88px;
  height: 7px;
  margin: 0 auto var(--space-3);
  background:
    radial-gradient(circle, var(--color-brand) 3px, transparent 3.5px) left center / 7px 7px no-repeat,
    radial-gradient(circle, var(--color-accent) 3px, transparent 3.5px) right center / 7px 7px no-repeat,
    linear-gradient(var(--color-accent), var(--color-accent)) center / calc(100% - 12px) 1px no-repeat;
}

.home-tagline__text {
  max-width: 1140px;
  margin-inline: auto;
  font-family: var(--font-display);
  font-size: clamp(30px, 4.3vw, 58px);
  font-weight: 400;
  line-height: 1.18;
  letter-spacing: -0.015em;
  color: var(--color-text);
  text-wrap: balance;

  // Première phrase sur sa propre ligne dès la tablette
  .home-tagline__first {
    @media (min-width: 600px) {
      display: block;
    }
  }

  em {
    font-style: normal;
    color: var(--color-brand);

    // « Votre moto taxi aussi » reste d’un seul tenant (sauf sur petit écran)
    @media (min-width: 600px) {
      white-space: nowrap;
    }
  }
}
</style>
