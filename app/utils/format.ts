export const formatNumber = (value: number) => {
  return new Intl.NumberFormat("fr-FR", { maximumSignificantDigits: 2 }).format(
    value
  );
};

export const formatMoney = (value: number) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
};