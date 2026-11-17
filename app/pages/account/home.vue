<script lang="ts" setup>
import dayjs from "dayjs";
definePageMeta({
  middleware: ["verified"],
  layout: "auth",
});

const { orders, fetchOrders } = useOrder();

const pastOrders = computed(() => {
  return orders.value?.filter((order: any) => order.is_past === true);
});

const incomingOrders = computed(() => {
  return orders.value?.filter((order: any) => order.is_past === false);
});

fetchOrders();
</script>

<template>
  <v-container>
    <section class="coming-orders">
      <h2>Commandes à venir</h2>
      <template v-if="incomingOrders.length > 0">
        <template v-for="order in incomingOrders">
          <v-card flat class="mt-5 px-2 elevation-1" color="white">
            <v-card-text class="pt-0">
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-calendar-outline</v-icon
                  ><strong class="ml-4">Date</strong>
                  <div>
                    <span class="ml-10">{{
                      dayjs(order.race_date).format("DD/MM/YYYY")
                    }}</span>
                  </div>
                </v-col>
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-clock-outline</v-icon
                  ><strong class="ml-4">Horaire</strong>
                  <div>
                    <span class="ml-10">{{
                      order.race_time?.substring(0, 5)
                    }}</span>
                  </div>
                </v-col>
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-ticket-outline</v-icon>
                  <strong class="ml-4">Billet n°</strong>
                  <div>
                    <span class="ml-10">-</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-map-marker-outline</v-icon
                  ><strong class="ml-4">Départ</strong>
                  <div>
                    <span class="ml-10">{{ order.departure || "-" }}</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-flag-outline</v-icon
                  ><strong class="ml-4">Arrivée</strong>
                  <div>
                    <span class="ml-10">{{ order.arrival || "-" }}</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-currency-eur</v-icon
                  ><strong class="ml-4">Montant</strong>
                  <div>
                    <span class="ml-10">{{
                      order.amount ? `${order.amount} €` : "-"
                    }}</span>
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </template>
      </template>
      <template v-else>
        <v-card flat class="mt-5 py-5 elevation-1" color="white">
          <v-card-subtitle>
            <v-icon color="primary">mdi-information-outline</v-icon
            ><span class="ml-4">Vous n'avez pas de commandes à venir.</span>
          </v-card-subtitle>
        </v-card>
      </template>
    </section>
    <section class="past-orders">
      <h2>Commandes passées</h2>
      <template v-if="pastOrders.length > 0">
        <template v-for="order in pastOrders">
          <v-card flat class="mt-5 px-2 elevation-1" color="white">
            <v-card-text class="pt-0">
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-information-outline</v-icon
                  ><strong class="ml-4">Statut</strong>
                  <div>
                    <span class="ml-10">
                      {{ order.current_workflow?.name }}
                    </span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-calendar-outline</v-icon
                  ><strong class="ml-4">Date</strong>
                  <div>
                    <span class="ml-10">{{
                      dayjs(order.race_date).format("DD/MM/YYYY")
                    }}</span>
                  </div>
                </v-col>
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-clock-outline</v-icon
                  ><strong class="ml-4">Horaire</strong>
                  <div>
                    <span class="ml-10">{{
                      order.race_time?.substring(0, 5)
                    }}</span>
                  </div>
                </v-col>
                <v-col justify-content="center" cols="12" lg="4">
                  <v-icon color="primary">mdi-ticket-outline</v-icon>
                  <strong class="ml-4">Billet n°</strong>
                  <div>
                    <span class="ml-10">-</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-map-marker-outline</v-icon
                  ><strong class="ml-4">Départ</strong>
                  <div>
                    <span class="ml-10">{{ order.departure || "-" }}</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-flag-outline</v-icon
                  ><strong class="ml-4">Arrivée</strong>
                  <div>
                    <span class="ml-10">{{ order.arrival || "-" }}</span>
                  </div>
                </v-col>
              </v-row>
              <v-row class="mt-0">
                <v-col justify-content="center" cols="12">
                  <v-icon color="primary">mdi-currency-eur</v-icon
                  ><strong class="ml-4">Montant</strong>
                  <div>
                    <span class="ml-10">{{
                      order.amount ? `${order.amount} €` : "-"
                    }}</span>
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </template>
      </template>
      <template v-else>
        <v-card flat class="mt-5 py-5 elevation-1" color="white">
          <v-card-subtitle>
            <v-icon color="primary">mdi-information-outline</v-icon
            ><span class="ml-4">Vous n'avez pas de commandes passées.</span>
          </v-card-subtitle>
        </v-card>
      </template>
    </section>
  </v-container>
</template>

<style style="scss" scoped>
section.coming-orders,
section.past-orders {
  max-width: 1080px;
  margin: 0 auto;
  padding: 50px;

  h2 {
    color: var(--gray-900, #18181b);
    /* text-xl/Medium */
    font-family: "Gilda Display", sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
  }
}

.v-card-subtitle,
.v-card-text {
  color: var(--gray-900, #18181b);
  /* text-base/Regular */
  font-family: "Barlow", sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 150%;
}
</style>
