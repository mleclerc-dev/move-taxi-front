<script setup lang="ts">
const { prices } = usePrice();
</script>

<template>
  <section id="informations" class="section section--sand price-detail">
    <v-container>
      <div v-reveal class="price-detail__header">
        <p class="eyebrow">Bon à savoir</p>
        <h2 class="title">Informations utiles</h2>
      </div>

      <div class="price-detail__grid">
        <article v-reveal class="info-card">
          <h3 class="info-card__title">Hors forfaits</h3>
          <dl class="info-card__list">
            <div>
              <dt>Kilomètre supplémentaire</dt>
              <dd>{{ prices.setting_prices?.additional_kilometer }}&nbsp;€</dd>
            </div>
            <div>
              <dt>Heure supplémentaire</dt>
              <dd>{{ prices.setting_prices?.additional_hour }}&nbsp;€</dd>
            </div>
          </dl>
        </article>

        <article v-reveal="100" class="info-card">
          <h3 class="info-card__title">Majorations</h3>
          <dl class="info-card__list">
            <div>
              <dt>Nuit (de 21h à 7h)</dt>
              <dd>+{{ prices.setting_prices?.night_surcharge_rate }}&nbsp;%</dd>
            </div>
            <div>
              <dt>Réservation 1h avant la prise en charge</dt>
              <dd>+{{ prices.setting_prices?.late_booking_surcharge_rate }}&nbsp;%</dd>
            </div>
            <div>
              <dt>Samedi, dimanche et jours fériés</dt>
              <dd>+{{ prices.setting_prices?.weekend_holiday_surcharge_rate }}&nbsp;%</dd>
            </div>
          </dl>
          <p class="info-card__note">
            Majorations non cumulables. Retard de 10 minutes offert puis 1&nbsp;€ / min,
            sauf attentes aéroports et gares.
          </p>
        </article>

        <article v-reveal="200" class="info-card">
          <h3 class="info-card__title">Paiement</h3>
          <ul class="info-card__bullets">
            <li>Paiement CB sur place, espèces ou virement pour l'offre Business</li>
            <li>Tarifs hors taxe, transport de personnes soumis à une TVA de 10&nbsp;%</li>
            <li>Transport de colis : contactez-nous pour en savoir plus</li>
          </ul>
        </article>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
/* Cible de la barre d'ancres de la page tarifs : même calage que les sections d'offres (cf. Offers.vue) */
#informations {
  scroll-margin-top: calc(57px + var(--space-2) - var(--section-padding));
}

.price-detail__header {
  margin-bottom: var(--space-6);
}

.price-detail__grid {
  display: grid;
  gap: var(--space-3);

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.info-card {
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
}

.info-card__title {
  margin-bottom: var(--space-3);
  font-size: 26px;
}

.info-card__list {
  margin: 0;

  div {
    display: flex;
    justify-content: space-between;
    gap: var(--space-2);
    padding-block: 12px;
    border-bottom: 1px solid var(--color-border);
  }

  dt {
    color: var(--color-text-muted);
  }

  dd {
    margin: 0;
    font-weight: 600;
    color: var(--color-brand);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
}

.info-card__note {
  margin-top: var(--space-2);
  font-size: 14px;
  line-height: 1.6;
  color: var(--color-text-muted);
}

.info-card__bullets {
  display: grid;
  gap: 12px;
  padding: 0;

  li {
    position: relative;
    padding-left: 20px;
    line-height: 1.6;
    color: var(--color-text);

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0.65em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--color-accent);
    }
  }
}
</style>
