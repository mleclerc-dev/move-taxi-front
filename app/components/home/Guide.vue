<script setup lang="ts">
/**
 * « Taxi moto à Paris : l’essentiel » : les questions qu’un visiteur se pose avant de réserver,
 * avec une réponse dès la première phrase (reprise telle quelle par les moteurs et les assistants).
 * Prix calculés depuis les tarifs publiés ; engagements repris des conditions et des pages du site.
 */
const { prices } = usePrice();
const { durationScale } = usePriceHighlights();

// Forfaits publiés (aéroports, gares, quartiers d’affaires), liés à leur page
const fixedRaces = computed(() =>
  listFixedRaces(prices.value).map((race) => ({
    label:
      race.from_location.trim().toLowerCase() === "paris"
        ? `Paris – ${shortPlace(race.to_location)}`
        : `${race.from_location} – ${shortPlace(race.to_location)}`,
    amount: formatEuros(Number(race.amount)),
    to: racePagePath(race) ?? "/booking",
  }))
);
const firstHour = computed(() => durationScale.value[0] ?? null);
</script>

<template>
  <section class="section section--sand guide" aria-labelledby="guide-title">
    <v-container class="guide__grid">
      <div v-reveal class="guide__intro">
        <p class="eyebrow">Le guide</p>
        <h2 id="guide-title" class="title">Taxi moto à Paris&nbsp;: l’essentiel</h2>
        <p class="lead">
          Un taxi moto est une moto conduite par un chauffeur professionnel, qui transporte un passager.
          À Paris, c’est le moyen d’arriver à l’heure à l’aéroport, à la gare ou à un rendez-vous quand
          la circulation bloque les voitures.
        </p>
        <v-btn to="/booking" class="btn btn-primary" flat append-icon="mdi-arrow-right">Estimer ma course</v-btn>
      </div>

      <div class="guide__articles">
        <article v-reveal class="guide__article">
          <h3>Combien coûte un taxi moto à Paris&nbsp;?</h3>
          <p v-if="fixedRaces.length">
            Les trajets les plus demandés sont au forfait, à prix fixe&nbsp;:
            <template v-for="(race, index) in fixedRaces" :key="race.to">
              <NuxtLink :to="race.to" class="link-trace">{{ race.label }}</NuxtLink>
              pour {{ race.amount }}&nbsp;TTC{{ index < fixedRaces.length - 1 ? ", " : "." }}
            </template>
          </p>
          <p>
            <template v-if="firstHour">La mise à disposition d’un chauffeur commence à {{ formatEuros(firstHour.amount) }}&nbsp;TTC l’heure.</template>
            Les autres trajets sont calculés selon la distance. Le montant s’affiche avant de confirmer&nbsp;; seuls la nuit, le dimanche, les jours fériés et une réservation de
            dernière minute entraînent une majoration, jamais cumulée.
            <NuxtLink to="/pricing" class="link-trace">Voir tous les tarifs</NuxtLink>.
          </p>
        </article>

        <article v-reveal class="guide__article">
          <h3>Taxi moto, taxi ou VTC&nbsp;: que choisir&nbsp;?</h3>
          <p>
            En voiture, la durée d’un trajet dépend des bouchons. À moto, votre chauffeur se faufile dans
            les ralentissements&nbsp;: l’heure d’arrivée est plus fiable, surtout aux heures de pointe et sur
            les autoroutes qui mènent aux aéroports.
          </p>
          <p>
            En contrepartie, la moto transporte un seul passager, avec un bagage cabine d’environ 10&nbsp;kg et
            un petit sac. Pour voyager à plusieurs ou avec une grosse valise, la voiture reste plus adaptée.
          </p>
        </article>

        <article v-reveal class="guide__article">
          <h3>Le taxi moto est-il sûr&nbsp;?</h3>
          <p>
            Nos chauffeurs conduisent à Paris depuis plus de 10&nbsp;ans et nos Honda Goldwing 1800 sont
            contrôlées chaque année. Chaque passager reçoit un casque homologué avec intercom, une veste,
            des gants et un gilet airbag, ainsi qu’une protection contre la pluie.
            <NuxtLink to="/equipments/security" class="link-trace">Nos équipements de sécurité</NuxtLink>.
          </p>
        </article>

        <article v-reveal class="guide__article">
          <h3>Faut-il avoir déjà fait de la moto&nbsp;?</h3>
          <p>
            Non. La Goldwing offre une selle passager large et ergonomique, et votre chauffeur vous équipe
            et vous installe avant le départ. Vous n’avez rien à faire pendant le trajet, sinon profiter de
            Paris&nbsp;: l’intercom du casque vous permet de parler avec votre chauffeur.
            <NuxtLink to="/equipments/vehicles" class="link-trace">Découvrir nos motos</NuxtLink>.
          </p>
        </article>

        <article v-reveal class="guide__article">
          <h3>Comment réserver un taxi moto&nbsp;?</h3>
          <p>
            En ligne, 24&nbsp;h/24&nbsp;: choisissez le trajet, la date et l’heure, le prix s’affiche aussitôt.
            Pour un vol ou un train, indiquez son numéro&nbsp;: votre chauffeur suit les horaires en temps réel.
            Vous recevez une confirmation par e-mail, puis un SMS avec le nom du chauffeur et la plaque de la
            moto à son arrivée. L’annulation est gratuite jusqu’à 1&nbsp;heure avant.
          </p>
          <p>
            Par téléphone, au <a href="tel:+33681937825" class="link-trace">06&nbsp;81&nbsp;93&nbsp;78&nbsp;25</a>,
            du lundi au samedi de 7&nbsp;h à 20&nbsp;h.
          </p>
        </article>

        <article v-reveal class="guide__article">
          <h3>Pour les entreprises</h3>
          <p>
            Un chauffeur peut rester à votre disposition à l’heure, à la demi-journée ou à la journée pour
            enchaîner les rendez-vous, avec paiement par virement.
            <NuxtLink to="/mise-a-disposition-taxi-moto" class="link-trace">La mise à disposition</NuxtLink>
            et
            <NuxtLink to="/business" class="link-trace">l’offre entreprises</NuxtLink>
            détaillent les formules.
          </p>
        </article>
      </div>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
// Intro à gauche (collée en haut au défilement sur ordinateur), réponses à droite
.guide__grid {
  display: grid;
  gap: var(--space-6);

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: var(--space-8);
    align-items: start;
  }
}

.guide__intro {
  .lead {
    margin-block: var(--space-3) var(--space-4);
    max-width: 46ch;
  }

  @media (min-width: 1024px) {
    position: sticky;
    top: 112px;
  }
}

.guide__articles {
  display: grid;
  gap: 0;
}

.guide__article {
  padding-block: var(--space-4);
  border-top: 1px solid var(--color-border);

  &:first-child {
    padding-top: 0;
    border-top: 0;
  }

  h3 {
    font-family: var(--font-display);
    font-size: clamp(22px, 2vw, 26px);
    font-weight: 400;
    line-height: 1.3;
    color: var(--color-ink);
  }

  p {
    margin-top: var(--space-2);
    max-width: 65ch;
    line-height: 1.75;
    color: var(--color-text-muted);
  }

  a {
    color: var(--color-brand);
    font-weight: 500;
  }
}
</style>
