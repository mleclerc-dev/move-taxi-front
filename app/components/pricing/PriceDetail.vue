<script setup lang="ts">
const { prices } = usePrice();
const { firstAirportRace } = usePriceHighlights();

// Exemple de calcul avec les tarifs réels : un forfait aéroport réservé pour un samedi
const VAT_RATE = 0.1;
const example = computed(() => {
  const race = firstAirportRace.value;
  const rate = Number(prices.value?.setting_prices?.weekend_holiday_surcharge_rate);
  if (!race || !rate) return null;
  const base = Number(race.amount);
  const withSurcharge = Math.round(base * (1 + rate / 100) * 100) / 100;
  return {
    route: `${race.from_location} – ${race.to_location}`,
    base: formatEuros(base),
    rate,
    total: formatEuros(withSurcharge),
    totalTtc: formatEuros(Math.round(withSurcharge * (1 + VAT_RATE) * 100) / 100),
  };
});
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
              <dd>{{ prices.setting_prices?.additional_kilometer }}&nbsp;€&nbsp;<small>HT</small></dd>
            </div>
            <div>
              <dt>Heure supplémentaire</dt>
              <dd>{{ prices.setting_prices?.additional_hour }}&nbsp;€&nbsp;<small>HT</small></dd>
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
            <li>Paiement CB sur place, espèces ou virement pour l’offre Business</li>
            <li>Tarifs hors taxe, transport de personnes soumis à une TVA de 10&nbsp;%</li>
            <li>Transport de colis : contactez-nous pour en savoir plus</li>
          </ul>
        </article>
      </div>

      <!-- Exemple chiffré : rend les majorations concrètes (montants issus de l’administration) -->
      <div v-if="example" v-reveal class="price-example">
        <p class="price-example__label">
          <v-icon icon="mdi-information-outline" size="18" aria-hidden="true" />
          Exemple&nbsp;: forfait {{ example.route }}, réservé pour un samedi
        </p>
        <ol class="price-example__steps">
          <li>
            <span>Forfait</span>
            <strong>{{ example.base }} <small>HT</small></strong>
          </li>
          <li aria-hidden="true" class="price-example__op">+</li>
          <li>
            <span>Week-end</span>
            <strong>+{{ example.rate }}&nbsp;%</strong>
          </li>
          <li aria-hidden="true" class="price-example__op">=</li>
          <li class="price-example__total">
            <span>Total</span>
            <strong>{{ example.total }} <small>HT</small></strong>
            <em>soit {{ example.totalTtc }} TTC</em>
          </li>
        </ol>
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

.info-card__list dd small {
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-muted);
}

// Exemple chiffré : bandeau sous les trois cartes
.price-example {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px dashed var(--color-accent);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.6);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
  }
}

.price-example__label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: var(--color-text);

  .v-icon {
    color: var(--color-accent-strong);
  }
}

.price-example__steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-variant-numeric: tabular-nums;

  li:not(.price-example__op) {
    display: grid;
    gap: 2px;
  }

  span {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  strong {
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 400;
    line-height: 1.1;
    color: var(--color-text);

    small {
      font-family: var(--font-sans);
      font-size: 11px;
      color: var(--color-text-muted);
    }
  }
}

.price-example__op {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--color-accent-strong);

  // Mobile : le total passe sur sa propre ligne, le « = » devient inutile
  &:nth-child(4) {
    @media (max-width: 599.98px) {
      display: none;
    }
  }
}

.price-example__total {
  padding-left: 16px;
  border-left: 1px solid var(--color-border);

  @media (max-width: 599.98px) {
    flex-basis: 100%;
    padding: 12px 0 0;
    border-top: 1px solid var(--color-border);
    border-left: 0;
  }

  strong {
    color: var(--color-brand) !important;
  }

  em {
    font-size: 13px;
    font-style: normal;
    color: var(--color-text-muted);
  }
}
</style>
