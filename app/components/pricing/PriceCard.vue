<script setup lang="ts">
type Props = {
  title: string;
  amount: number | string;
  image: string;
  imageAlt?: string;
  caption?: string;
};

const props = withDefaults(defineProps<Props>(), {
  imageAlt: "",
  caption: undefined,
});

const formattedAmount = computed(() =>
  Number(props.amount).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number(props.amount) % 1 === 0 ? 0 : 2,
  })
);
</script>

<template>
  <article class="price-card">
    <div class="price-card__media">
      <NuxtImg
        :src="image"
        :alt="imageAlt"
        format="webp"
        sizes="xs:100vw md:50vw lg:380px"
        loading="lazy"
      />
    </div>
    <div class="price-card__body">
      <h3 class="price-card__title">{{ title }}</h3>
      <p v-if="caption" class="price-card__caption">{{ caption }}</p>
      <p class="price-card__price">
        <span class="price-card__from">À partir de</span>
        <span class="price-card__amount">{{ formattedAmount }}</span>
        <span class="price-card__tax">HT</span>
      </p>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.price-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: #fff;
  transition:
    box-shadow var(--duration) var(--ease-out),
    transform var(--duration) var(--ease-out);

  &:hover {
    box-shadow: var(--shadow-raised);
    transform: translateY(-2px);

    img {
      transform: scale(1.04);
    }
  }
}

.price-card__media {
  overflow: hidden;
  aspect-ratio: 16 / 10;

  img {
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    transition: transform 600ms var(--ease-out);
  }
}

.price-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-3);
}

.price-card__title {
  font-size: 24px;
  line-height: 1.25;
}

.price-card__caption {
  font-size: 14px;
  color: var(--color-text-muted);
}

.price-card__price {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: auto;
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
  font-variant-numeric: tabular-nums;
}

.price-card__from {
  font-size: 13px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.price-card__amount {
  margin-left: auto;
  font-family: var(--font-display);
  font-size: 32px;
  line-height: 1;
  color: var(--color-brand);
}

.price-card__tax {
  font-size: 13px;
  color: var(--color-text-muted);
}
</style>
