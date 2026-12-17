/**
 * Traduction du site : le français du code source sert de clé, l'anglais est dans app/i18n/en.json.
 * Une phrase absente du catalogue reste affichée en français (voir npm run i18n:check).
 */
export interface TranslationCatalog {
  exact: Record<string, string>;
  // Phrases avec des parties variables : « Forfait {0} TTC » → « {0} fixed fare, VAT included »
  patterns: [string, string][];
  // Textes identiques en anglais (noms propres, valeurs techniques)
  ignored?: string[];
}

export type Translate = <T>(value: T) => T;

/** Clé commune : espaces insécables, apostrophes et retours à la ligne ne changent pas la phrase. */
export const translationKey = (text: string): string =>
  text
    .replace(/[   ]/g, " ")
    .replace(/'/g, "’")
    .replace(/\s+/g, " ")
    .trim();

/** Montants au format anglais : « 1 250,50 € » → « €1,250.50 ». */
const englishPrices = (text: string): string =>
  text.replace(/(?<![\d.,])(\d{1,3}(?:[\s  ]\d{3})*|\d+)(?:,(\d{1,2}))?[\s  ]*€/g, (_, whole: string, cents?: string) => {
    const amount = whole.replace(/[\s  ]/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return `€${amount}${cents ? `.${cents.padEnd(2, "0")}` : ""}`;
  });

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createTranslator = (catalog: TranslationCatalog): Translate => {
  const exact = new Map(Object.entries(catalog.exact).map(([fr, en]) => [translationKey(fr), en]));
  const englishValues = new Set(exact.values());
  const patterns = catalog.patterns
    .map(([fr, en]) => ({
      source: translationKey(fr),
      en,
      regex: new RegExp(`^${escapeRegExp(translationKey(fr)).replace(/\\\{(\d)\\\}/g, "(?<v$1>.*?)")}$`),
    }))
    .sort((a, b) => b.source.length - a.source.length);
  const cache = new Map<string, string>();

  const translateText = (key: string): string => {
    const known = exact.get(key);

    if (known !== undefined) {
      return known;
    }

    if (englishValues.has(key)) {
      return key;
    }

    for (const { regex, en } of patterns) {
      const match = key.match(regex);

      if (match?.groups) {
        const groups = match.groups;

        return en.replace(/\{(\d)\}/g, (_, index: string) => {
          const part = groups[`v${index}`] ?? "";
          const core = part.trim();

          return core ? part.replace(core, translateText(core)) : part;
        });
      }
    }

    return key;
  };

  const translateString = (value: string): string => {
    if (!/\p{L}|€/u.test(value)) {
      return value;
    }

    const cached = cache.get(value);

    if (cached !== undefined) {
      return cached;
    }

    const key = translationKey(value);
    const translated = translateText(key);
    // Une phrase inconnue garde sa forme d'origine ; seuls ses montants sont adaptés
    const body = translated === key ? value.trim() : translated;
    // En anglais, pas d'espace avant la ponctuation (« … aussi : » → « … too: »)
    const start = /^[:;,.!?]/.test(body) ? "" : (value.match(/^\s*/)?.[0] ?? "");
    const end = value.match(/\s*$/)?.[0] ?? "";
    const result = `${start}${englishPrices(body)}${value.trim() ? end : ""}`;

    cache.set(value, result);

    return result;
  };

  const translate = <T>(value: T): T => {
    if (typeof value === "string") {
      return translateString(value) as T;
    }

    if (Array.isArray(value)) {
      return value.map((item) => translate(item)) as T;
    }

    return value;
  };

  return translate;
};
