<script setup lang="ts">
// Instantanés réels de nos courses (photos et vidéos des chauffeurs) : lieux vérifiés d’après la géolocalisation des fichiers
type Tile = {
  area: string;
  place: string;
  image: string;
  alt: string;
  video?: string;
};

const tiles: Tile[] = [
  {
    area: "a",
    place: "Quai de Seine, face à Notre-Dame",
    image: "/images/gallery/quai-notre-dame.webp",
    video: "/videos/quai-notre-dame.mp4",
    alt: "Goldwing Move Taxi Moto sur les pavés d’un quai de Seine, Notre-Dame en arrière-plan",
  },
  {
    area: "b",
    place: "Opéra Garnier",
    image: "/images/gallery/opera-garnier.webp",
    alt: "Taxi moto Move à l’arrêt face à l’Opéra Garnier",
  },
  {
    area: "c",
    place: "Molitor, Paris 16e",
    image: "/images/gallery/molitor.webp",
    alt: "Taxi moto Move devant la façade jaune du Molitor au lever du soleil",
  },
  {
    area: "d",
    place: "Quartier de la Madeleine",
    image: "/images/gallery/quartier-madeleine.webp",
    video: "/videos/quartier-madeleine.mp4",
    alt: "Goldwing Move Taxi Moto garée devant une boutique de bagages, quartier de la Madeleine",
  },
  {
    area: "e",
    place: "Les Invalides",
    image: "/images/gallery/invalides.webp",
    alt: "Goldwing Move Taxi Moto devant le dôme des Invalides",
  },
  {
    area: "f",
    place: "Le Marais, à l’aube",
    image: "/images/gallery/marais-aube.webp",
    alt: "Taxi moto Move dans une rue du Marais éclairée par les réverbères, tôt le matin",
  },
];
</script>

<template>
  <section class="section gallery" aria-labelledby="gallery-title">
    <v-container>
      <div v-reveal class="gallery__header">
        <div>
          <p class="eyebrow">Sur la route</p>
          <h2 id="gallery-title" class="title">Nos Goldwing, partout dans Paris</h2>
          <p class="gallery__lead">
            Aéroports, gares, beaux quartiers&nbsp;: nos chauffeurs sillonnent la capitale chaque jour.
            Quelques instantanés de nos courses.
          </p>
        </div>
        <v-btn
          href="https://instagram.com/move_taximoto"
          target="_blank"
          rel="noopener noreferrer"
          class="btn gallery__instagram"
          variant="text"
          prepend-icon="mdi-instagram"
        >
          Suivre @move_taximoto
          <span class="d-sr-only">sur Instagram (nouvel onglet)</span>
        </v-btn>
      </div>

      <ul class="gallery__grid">
        <li
          v-for="(tile, index) in tiles"
          :key="tile.area"
          v-reveal="index * 80"
          class="gallery__tile"
          :style="{ gridArea: tile.area }"
        >
          <figure class="gallery__figure">
            <!-- Vidéo : l’affiche sert d’image (même cadrage) ; sinon photo redimensionnée à la tuile -->
            <template v-if="tile.video">
              <SharedAmbientVideo
                class="gallery__video"
                :src="tile.video"
                :poster="tile.image"
                :label="`la vidéo : ${tile.place}`"
              />
              <span class="d-sr-only">{{ tile.alt }}</span>
            </template>
            <NuxtImg
              v-else
              class="gallery__image"
              :src="tile.image"
              :alt="tile.alt"
              format="webp"
              width="800"
              height="1000"
              sizes="xs:50vw md:25vw lg:300px"
              loading="lazy"
            />
            <figcaption class="gallery__caption">
              <v-icon icon="mdi-map-marker-outline" size="16" aria-hidden="true" />
              {{ tile.place }}
            </figcaption>
          </figure>
        </li>
      </ul>
    </v-container>
  </section>
</template>

<style lang="scss" scoped>
.gallery__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

.gallery__lead {
  margin-top: var(--space-2);
  max-width: 52ch;
  font-size: 17px;
  line-height: 1.7;
  color: var(--color-text-muted);
}

// Mosaïque : vidéos en colonnes hautes, photos empilées entre elles
.gallery__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-areas:
    "a b"
    "a c"
    "e d"
    "f d";
  grid-auto-rows: clamp(170px, 46vw, 260px);
  gap: 12px;
  padding: 0;
  list-style: none;

  @media (min-width: 840px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-areas:
      "a b c d"
      "a e f d";
    grid-auto-rows: clamp(200px, 19vw, 270px);
    gap: var(--space-2);
  }
}

.gallery__tile {
  min-width: 0;
}

.gallery__figure {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-sand);
  box-shadow: var(--shadow-card);

  // Voile bas : légende blanche lisible sur ciel comme sur pavés
  &::after {
    content: "";
    position: absolute;
    inset: 45% 0 0;
    background: linear-gradient(180deg, rgba(22, 19, 15, 0) 0%, rgba(22, 19, 15, 0.72) 100%);
    pointer-events: none;
  }
}

.gallery__image {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  transition: transform 700ms var(--ease-out);
}

@media (hover: hover) {
  .gallery__tile:hover .gallery__image {
    transform: scale(1.04);
  }
}

// Bouton pause en haut à droite : la légende occupe le bas de la tuile
.gallery__video {
  --ambient-toggle-top: 12px;
  --ambient-toggle-bottom: auto;
}

.gallery__caption {
  position: absolute;
  inset: auto 14px 12px;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  color: #fff;
  text-shadow: 0 1px 2px rgba(22, 19, 15, 0.4);

  .v-icon {
    flex: none;
    color: var(--color-accent);
  }
}
</style>
