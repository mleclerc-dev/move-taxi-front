<script setup lang="ts">
const members = [
  {
    name: "Chloé Guillemare",
    role: "Présidente",
    photo: "/images/about/team-1.webp",
    linkedin: "https://www.linkedin.com/in/chlo%C3%A9-guillemare-0b867413b",
    quote:
      "Ma passion pour l’entrepreneuriat a toujours été guidée par un désir profond de résoudre les problèmes de mobilité. Avec Move Taxi Moto, mon objectif est simple\u00A0: offrir aux citadins une alternative de transport rapide et pratique.",
  },
  {
    name: "Nicolas Leclerc",
    role: "Directeur général",
    photo: "/images/about/team-2.webp",
    linkedin: "https://www.linkedin.com/in/nicolas-lclc",
    quote:
      "Je suis un entrepreneur passionné par le monde de la moto et fervent défenseur de la mobilité urbaine efficace. Mon parcours m’a conduit à réaliser mon rêve\u00A0: créer une société de moto taxi qui réinvente la façon dont nous nous déplaçons en ville.",
  },
];
</script>

<template>
  <section class="section section--sand team">
    <v-container>
      <div v-reveal class="team__header">
        <p class="eyebrow">Notre équipe</p>
        <h2 class="title">Les fondateurs</h2>
      </div>
      <ul class="team__grid">
        <li v-for="(member, index) in members" :key="member.name" v-reveal="index * 150" class="member">
          <NuxtImg
            class="member__photo"
            :src="member.photo"
            :alt="`${member.name}, ${member.role.toLowerCase()} de Move Taxi Moto`"
            width="130"
            height="162"
            format="webp"
            loading="lazy"
          />
          <div>
            <blockquote class="member__quote">« {{ member.quote }} »</blockquote>
            <div class="member__identity">
              <div>
                <h3 class="member__name">{{ member.name }}</h3>
                <p class="member__role">{{ member.role }}</p>
              </div>
              <a
                :href="member.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="member__linkedin"
                :aria-label="`LinkedIn de ${member.name}`"
              >
                <v-icon icon="mdi-linkedin" size="22" aria-hidden="true" />
              </a>
            </div>
          </div>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.team__header {
  margin-bottom: var(--space-6);
}

.team__grid {
  display: grid;
  gap: var(--space-3);
  padding: 0;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.member {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: var(--space-3);
  align-items: start;
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  background: #fff;
  border: 1px solid var(--color-border);

  @media (min-width: 600px) {
    grid-template-columns: 130px 1fr;
  }
}

.member__photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.member__quote {
  margin: 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
}

.member__identity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
}

.member__name {
  font-size: 22px;
}

.member__role {
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-brand);
}

.member__linkedin {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  color: var(--color-text);

  &:hover {
    border-color: var(--color-brand);
    color: var(--color-brand);
  }
}
</style>
