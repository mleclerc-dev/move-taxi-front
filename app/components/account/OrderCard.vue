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

// Date affichée en français (ex : jeudi 19 novembre 2026), sans dépendance
const date = computed(() =>
  new Date(`${String(props.order.race_date).substring(0, 10)}T12:00:00`).toLocaleDateString("fr-FR", {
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
</script>

<template>
  <article class="order-card">
    <header class="order-card__header">
      <span class="order-card__status" :class="`order-card__status--${status.tone}`">
        <v-icon :icon="status.icon" size="16" aria-hidden="true" />
        {{ status.label }}
      </span>
      <span v-if="order.order_number" class="order-card__number">N° {{ order.order_number }}</span>
    </header>

    <div class="order-card__route">
      <template v-if="isDisposal">
        <p class="order-card__place">Mise à disposition · {{ order.race_duration }} h</p>
        <p class="order-card__sub">Départ : {{ order.departure }}</p>
      </template>
      <template v-else>
        <p class="order-card__place">{{ order.departure }}</p>
        <v-icon icon="mdi-arrow-down" size="18" class="order-card__arrow" aria-label="vers" />
        <p class="order-card__place">{{ order.arrival || "—" }}</p>
      </template>
    </div>

    <dl class="order-card__meta">
      <div>
        <dt>Date</dt>
        <dd>{{ date }}</dd>
      </div>
      <div>
        <dt>Heure</dt>
        <dd>{{ time }}</dd>
      </div>
      <div v-if="order.ticket_number">
        <dt>Train / vol</dt>
        <dd>{{ order.ticket_number }}</dd>
      </div>
      <div>
        <dt>Montant TTC</dt>
        <dd class="order-card__amount">{{ amount }}</dd>
      </div>
    </dl>
  </article>
</template>

<style lang="scss" scoped>
.order-card {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
}

.order-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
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
  gap: 4px;
}

.order-card__place {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.3;
}

.order-card__sub {
  color: var(--color-text-muted);
}

.order-card__arrow {
  color: var(--color-accent);
}

.order-card__meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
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
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
}

.order-card__amount {
  color: var(--color-brand);
}
</style>
