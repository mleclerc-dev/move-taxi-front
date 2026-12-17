<script setup lang="ts">

type Props = { order: any };

const props = defineProps<Props>();

const STATUSES: Record<string, { label: string; icon: string; tone: string }> = {
  ORDER_INIT: { label: "En attente de confirmation", icon: "mdi-progress-clock", tone: "pending" },
  ORDER_ACCEPTED: { label: "Confirmée", icon: "mdi-check-circle-outline", tone: "success" },
  ORDER_REFUSED: { label: "Refusée", icon: "mdi-close-circle-outline", tone: "danger" },
  ORDER_COMPLETED: { label: "Terminée", icon: "mdi-flag-checkered", tone: "neutral" },
  ORDER_ARCHIVED: { label: "Archivée", icon: "mdi-archive-outline", tone: "neutral" },
};

const status = computed(
  () =>
    STATUSES[props.order.current_workflow?.code] ?? {
      label: props.order.current_workflow?.name ?? "—",
      icon: "mdi-information-outline",
      tone: "neutral",
    }
);

// Date affichée dans la langue de la page (ex : jeudi 19 novembre 2026), sans dépendance
const dateLocale = useNuxtApp().$isEnglish ? "en-GB" : "fr-FR";
const timeLink = useNuxtApp().$isEnglish ? "at" : "à";
const date = computed(() =>
  new Date(`${String(props.order.race_date).substring(0, 10)}T12:00:00`).toLocaleDateString(dateLocale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
);
const time = computed(() => props.order.race_time?.substring(0, 5));
const amount = computed(() =>
  props.order.amount
    ? Number(props.order.amount).toLocaleString("fr-FR", { style: "currency", currency: "EUR" })
    : "—"
);
const isDisposal = computed(() => props.order.race_type === "duration");

// Repère « Dans 4 jours » pour les courses à venir (calculé sur les dates, sans l’heure)
const countdown = computed(() => {
  if (props.order.is_past) return null;

  const day = new Date(`${String(props.order.race_date).substring(0, 10)}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((day.getTime() - today.getTime()) / 86_400_000);

  if (days < 0) return null;
  if (days === 0) return "Aujourd’hui";
  if (days === 1) return "Demain";
  return `Dans ${days} jours`;
});
</script>

<template>
  <article class="order-card" :class="{ 'order-card--past': order.is_past }">
    <header class="order-card__header">
      <span class="order-card__status" :class="`order-card__status--${status.tone}`">
        <v-icon :icon="status.icon" size="16" aria-hidden="true" />
        {{ status.label }}
      </span>
      <span v-if="order.order_number" class="order-card__number">N°&nbsp;{{ order.order_number }}</span>
    </header>

    <!-- Trajet : point – route – point (signature du site) -->
    <div class="order-card__route">
      <p v-if="isDisposal" class="order-card__kind">Mise à disposition · {{ order.race_duration }}&nbsp;h</p>
      <ol class="order-card__stops">
        <li>
          <span class="d-sr-only">Départ :</span>
          <span data-no-i18n>{{ order.departure }}</span>
        </li>
        <li v-if="!isDisposal">
          <span class="d-sr-only">Arrivée :</span>
          <span data-no-i18n>{{ order.arrival || "—" }}</span>
        </li>
      </ol>
      <p v-if="order.ticket_number" class="order-card__ticket">
        <v-icon icon="mdi-ticket-outline" size="16" aria-hidden="true" />
        Train / vol&nbsp;: <span data-no-i18n>{{ order.ticket_number }}</span>
      </p>
    </div>

    <dl class="order-card__meta">
      <div class="order-card__when">
        <dt>Prise en charge</dt>
        <dd>
          <span class="order-card__date">{{ date }}</span> {{ timeLink }} {{ time }}
          <span v-if="countdown" class="order-card__countdown">{{ countdown }}</span>
        </dd>
      </div>
      <div class="order-card__price">
        <dt>Montant TTC</dt>
        <dd class="order-card__amount">{{ amount }}</dd>
      </div>
    </dl>
  </article>
</template>

<style lang="scss" scoped>
.order-card {
  display: grid;
  // En-tête, trajet (prend la place disponible), pied : cartes alignées dans une même rangée
  grid-template-rows: auto 1fr auto;
  gap: var(--space-3);
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  transition:
    box-shadow var(--duration) var(--ease-out),
    transform var(--duration) var(--ease-out);

  @media (min-width: 600px) {
    padding: var(--space-4);
  }

  &:hover {
    box-shadow: var(--shadow-card);
    transform: translateY(-2px);
  }

  // Historique : même fond blanc pour rester lisible, montant en retrait par rapport aux courses à venir
  &--past {
    .order-card__amount {
      color: var(--color-text);
    }
  }
}

.order-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1) var(--space-2);
}

.order-card__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;

  &--pending {
    background: #fdf3e2;
    color: #7a4b00;
  }

  &--success {
    background: #e6f2ea;
    color: #1d5c34;
  }

  &--danger {
    background: var(--color-brand-soft);
    color: var(--color-brand);
  }

  &--neutral {
    background: var(--color-sand);
    color: var(--color-text-muted);
  }
}

.order-card__number {
  font-size: 13px;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
}

.order-card__route {
  display: grid;
  align-content: start;
  gap: var(--space-1);
}

.order-card__kind {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-accent-strong);
}

.order-card__stops {
  position: relative;
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0 0 0 26px;
  list-style: none;
  font-family: var(--font-display);
  font-size: clamp(19px, 2vw, 22px);
  line-height: 1.3;
  color: var(--color-ink);

  li {
    position: relative;
    overflow-wrap: anywhere;
  }

  // Arrêts : départ bordeaux, arrivée dorée
  li::before {
    content: "";
    position: absolute;
    top: 0.5em;
    left: -26px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--color-brand);
  }

  li:nth-child(2)::before {
    background: var(--color-accent);
  }

  // Route en pointillés entre les deux arrêts
  li + li::after {
    content: "";
    position: absolute;
    left: -22.5px;
    bottom: calc(100% - 0.5em + 5px);
    height: calc(14px + 0.8em);
    border-left: 2px dotted var(--color-accent);
  }
}

.order-card__ticket {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-size: 14px;
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
}

.order-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-2);
  margin: 0;
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);

  dt {
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-text-muted);
  }

  dd {
    margin: 4px 0 0;
    font-variant-numeric: tabular-nums;
  }
}

.order-card__date {
  display: inline-block; // nécessaire pour ::first-letter
  font-weight: 500;
  color: var(--color-ink);

  &::first-letter {
    text-transform: uppercase;
  }
}

.order-card__countdown {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--color-sand);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
}

.order-card__price {
  text-align: right;

  // Mobile : le montant occupe sa propre ligne, libellé à gauche et valeur à droite
  @media (max-width: 599px) {
    display: flex;
    flex: 1 1 100%;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2);
    padding-top: var(--space-2);
    border-top: 1px dashed var(--color-border);

    dd {
      margin: 0;
    }
  }
}

.order-card__amount {
  font-family: var(--font-display);
  font-size: 24px;
  line-height: 1.1;
  color: var(--color-brand);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .order-card {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}
</style>
