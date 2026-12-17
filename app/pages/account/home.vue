<script lang="ts" setup>
definePageMeta({
  middleware: ["verified"],
  layout: "auth",
});

const { orders, fetchOrders } = useOrder();

const { user } = useUser();

const pastOrders = computed(() => (orders.value ?? []).filter((order: any) => order.is_past === true));

// Prochaines courses : la plus proche en premier
const incomingOrders = computed(() =>
  (orders.value ?? [])
    .filter((order: any) => order.is_past === false)
    .sort((a: any, b: any) => `${a.race_date}${a.race_time}`.localeCompare(`${b.race_date}${b.race_time}`))
);

// Chargées avant le rendu (serveur compris) pour que la liste ne s’affiche pas vide puis se remplisse ;
// rechargées à chaque arrivée sur la page. Un échec laisse la page utilisable (liste vide).
await callOnce("account-orders", () => fetchOrders().catch(() => undefined), { mode: "navigation" });
</script>

<template>
  <v-container class="account-page">
    <AccountPageHeader
      eyebrow="Espace client"
      :title="user?.first_name ? `Bonjour ${user.first_name}` : 'Mes courses'"
      lead="Retrouvez vos courses à venir et l’historique de vos trajets."
    >
      <v-btn to="/booking" class="btn btn-primary" flat prepend-icon="mdi-plus">Nouvelle course</v-btn>
    </AccountPageHeader>

    <section class="account-section" aria-labelledby="incoming-title">
      <h2 id="incoming-title" class="account-section__title">
        Courses à venir <span class="account-section__count">{{ incomingOrders.length }}</span>
      </h2>
      <div v-if="incomingOrders.length" class="account-section__grid">
        <AccountOrderCard v-for="order in incomingOrders" :key="order.id" :order="order" />
      </div>
      <div v-else class="account-empty">
        <span class="account-empty__route" aria-hidden="true"><span></span></span>
        <p class="account-empty__title">Aucune course prévue pour le moment</p>
        <p>Estimez votre trajet en ligne : le tarif s’affiche avant de confirmer.</p>
        <v-btn to="/booking" class="btn btn-primary mt-2" flat>Réserver une course</v-btn>
      </div>
      <p v-if="incomingOrders.length" class="account-help">
        <v-icon icon="mdi-phone-outline" size="18" aria-hidden="true" />
        <span>
          Un changement de programme&nbsp;? Appelez-nous au
          <a href="tel:+33681937825">06&nbsp;81&nbsp;93&nbsp;78&nbsp;25</a>. L’annulation est gratuite jusqu’à 1&nbsp;h
          avant la prise en charge.
        </span>
      </p>
    </section>

    <!-- Clients qui ont déjà un compte : le bon moment pour proposer l'application -->
    <ClientOnly>
      <SharedInstallApp variant="card" class="account-install" />
    </ClientOnly>

    <section v-if="pastOrders.length" class="account-section" aria-labelledby="past-title">
      <h2 id="past-title" class="account-section__title">
        Historique <span class="account-section__count">{{ pastOrders.length }}</span>
      </h2>
      <div class="account-section__grid">
        <AccountOrderCard v-for="order in pastOrders" :key="order.id" :order="order" />
      </div>
    </section>
  </v-container>
</template>

<style lang="scss" scoped>
.account-page {
  padding-bottom: var(--space-12);
}

.account-section + .account-section {
  margin-top: var(--space-8);
}

// Encart « application » entre les courses à venir et l’historique
.account-install {
  margin-top: var(--space-6);

  + .account-section {
    margin-top: var(--space-8);
  }
}

.account-section__title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: var(--space-3);
  font-size: clamp(24px, 2.6vw, 30px);
}

.account-section__count {
  display: inline-grid;
  place-items: center;
  min-width: 28px;
  height: 28px;
  padding-inline: 8px;
  border-radius: 999px;
  background: var(--color-sand);
  font-family: var(--font-sans);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.account-section__grid {
  display: grid;
  gap: var(--space-3);

  @media (min-width: 840px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.account-empty {
  display: grid;
  justify-items: start;
  gap: 6px;
  padding: var(--space-4);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  color: var(--color-text-muted);
}

.account-empty__title {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.25;
  color: var(--color-ink);
}

// Signature point – route – point
.account-empty__route {
  display: flex;
  align-items: center;
  width: 72px;
  margin-bottom: 6px;

  &::before,
  &::after {
    content: "";
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-brand);
  }

  &::after {
    background: var(--color-accent);
  }

  span {
    flex: 1;
    border-top: 2px dotted var(--color-accent);
  }
}

.account-help {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: var(--space-3);
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-muted);

  .v-icon {
    flex: none;
    margin-top: 3px;
    color: var(--color-brand);
  }

  a {
    font-weight: 500;
    color: var(--color-brand);
    white-space: nowrap;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
</style>
