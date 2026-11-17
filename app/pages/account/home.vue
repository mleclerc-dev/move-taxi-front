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

fetchOrders();
</script>

<template>
  <v-container class="account-page">
    <AccountPageHeader
      eyebrow="Espace client"
      :title="user?.first_name ? `Bonjour ${user.first_name}` : 'Mes courses'"
      lead="Retrouvez vos courses à venir et l'historique de vos trajets."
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
        <v-icon icon="mdi-calendar-blank-outline" size="32" aria-hidden="true" />
        <p>Aucune course prévue pour le moment.</p>
        <v-btn to="/booking" class="btn" variant="text">Réserver une course</v-btn>
      </div>
    </section>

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

.account-section__title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: var(--space-3);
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
  gap: 8px;
  padding: var(--space-4);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text-muted);
}
</style>
