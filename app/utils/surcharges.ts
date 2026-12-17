/**
 * Majorations réglées dans l’administration : chacune en pourcentage du prix (« +30 % »)
 * ou en montant fixe TTC (« +20 € »). Le calcul suit celui de la réservation.
 */
export type SurchargeKey = "night" | "late_booking" | "weekend_holiday";

export const surchargeRate = (settings: any, key: SurchargeKey): number =>
  Number(settings?.[`${key}_surcharge_rate`]) || 0;

export const surchargeIsAmount = (settings: any, key: SurchargeKey): boolean =>
  settings?.[`${key}_surcharge_mode`] === "amount";

/** « +30 % » ou « +20 € » ; en anglais « +30% » (le montant en euros est converti par la traduction) */
export const surchargeLabel = (settings: any, key: SurchargeKey, english = false): string =>
  surchargeIsAmount(settings, key)
    ? `+${formatEuros(surchargeRate(settings, key))}`
    : english
      ? `+${surchargeRate(settings, key)}%`
      : `+${surchargeRate(settings, key)} %`;

/** Prix TTC majoré, arrondi au centime */
export const withSurcharge = (base: number, settings: any, key: SurchargeKey): number =>
  Math.round(
    (surchargeIsAmount(settings, key)
      ? base + surchargeRate(settings, key)
      : base * (1 + surchargeRate(settings, key) / 100)) * 100
  ) / 100;
