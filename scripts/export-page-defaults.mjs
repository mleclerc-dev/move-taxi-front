#!/usr/bin/env node
/**
 * Exporte vers l'API les textes par défaut des pages de forfait (français et anglais), pour les
 * pré-remplir dans l'administration. À relancer après une modification de destinationGuide.ts
 * ou du catalogue anglais : npm run pages:defaults
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUTPUT = join(ROOT, "../api/resources/data/destination-page-defaults.json");
const require = createRequire(join(ROOT, "package.json"));
const { build } = require("esbuild");

const bundle = await build({
  stdin: {
    contents: 'export * from "./app/utils/destinationGuide"; export * from "./app/utils/translate";',
    resolveDir: ROOT,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
  logLevel: "error",
});
const { GUIDE_PLACES, createTranslator, destinationGuide } = await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`
);
const translate = createTranslator(JSON.parse(readFileSync(join(ROOT, "app/i18n/en.json"), "utf8")));

// Valeurs témoins : elles traversent les modèles de traduction, puis redeviennent des marqueurs
const TO = "Zzarrivee";
const FROM = "Zzdepart";
const PRICE = "99 €";
const markers = (text) =>
  text.replaceAll(TO, "{to}").replaceAll(FROM, "{from}").replaceAll(PRICE, "{prix}").replaceAll("€99", "{prix}");

const version = (guide, text) => ({
  intro: markers(text(guide.intro)),
  tips: guide.place.map((tip) => ({ icon: tip.icon, title: markers(text(tip.title)), text: markers(text(tip.text)) })),
  questions: guide.faq.map((item) => ({ question: markers(text(item.question)), answer: markers(text(item.answer)) })),
});
const bilingual = (guide) => ({ fr: version(guide, (value) => value), en: version(guide, translate) });

const followed = (word) => `Numéro de ${word} suivi, casque et gilet airbag fournis. Réservation en ligne 24 h/24.`;
const SEO = {
  title_from_paris: `Taxi moto ${TO} : forfait ${PRICE} TTC`,
  title_route: `Taxi moto ${FROM} – ${TO} : ${PRICE}`,
  description_from_paris_airport: `Taxi moto entre Paris et ${TO} : forfait de ${PRICE} TTC. ${followed("vol")}`,
  description_from_paris_train: `Taxi moto entre Paris et ${TO} : forfait de ${PRICE} TTC. ${followed("train")}`,
  description_route_airport: `Taxi moto de ${FROM} à ${TO} : forfait de ${PRICE} TTC. ${followed("vol")}`,
  description_route_train: `Taxi moto de ${FROM} à ${TO} : forfait de ${PRICE} TTC. ${followed("train")}`,
};
// Le trajet « de A à B » n’a pas de modèle de traduction générique : formulation anglaise explicite
const routeInEnglish = (text) => text.replace("de {from} à {to}", "from {from} to {to}");
const seo = (text) =>
  Object.fromEntries(Object.entries(SEO).map(([key, value]) => [key, routeInEnglish(markers(text(value)))]));

const defaults = {
  places: Object.fromEntries(GUIDE_PLACES.map((place) => [place, bilingual(destinationGuide(place, "airport"))])),
  fallback: {
    airport: bilingual(destinationGuide(TO, "airport")),
    "train-station": bilingual(destinationGuide(TO, "train-station")),
  },
  seo: { fr: Object.fromEntries(Object.entries(SEO).map(([key, value]) => [key, markers(value)])), en: seo(translate) },
};

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, `${JSON.stringify(defaults, null, 1)}\n`);
console.log(`${GUIDE_PLACES.length} lieux exportés vers ${OUTPUT}`);
