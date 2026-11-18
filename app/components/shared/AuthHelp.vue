<template>
  <!-- Aide humaine sous les cartes de connexion / inscription / mot de passe -->
  <p class="auth-help">
    <span class="auth-help__route" aria-hidden="true" />
    Besoin d’aide&#8239;? Appelez-nous au
    <a href="tel:+33681937825" class="auth-help__phone">06&nbsp;81&nbsp;93&nbsp;78&nbsp;25</a>
    <span class="auth-help__hours">du lundi au samedi, de 7h00 à 20h00</span>
  </p>
</template>

<style lang="scss" scoped>
.auth-help {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 6px;
  max-width: 470px;
  margin: var(--space-3) auto 0;
  font-size: 14px;
  line-height: 1.6;
  text-align: center;
  color: var(--color-text-muted);
}

// Petit tracé point – route – point (signature du site)
.auth-help__route {
  width: 28px;
  height: 7px;
  margin-right: 4px;
  background:
    radial-gradient(circle, var(--color-brand) 2.5px, transparent 3px) left center / 7px 7px no-repeat,
    radial-gradient(circle, var(--color-accent) 2.5px, transparent 3px) right center / 7px 7px no-repeat,
    linear-gradient(var(--color-accent), var(--color-accent)) center / 14px 1px no-repeat;
}

.auth-help__phone {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-brand);
}

.auth-help__hours {
  flex-basis: 100%;
  margin-top: -8px;
}
</style>
