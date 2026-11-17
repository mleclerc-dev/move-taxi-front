/**
 * Plugin PostCSS : allège vuetify/styles/utilities.css (240 Ko, 4 000 classes)
 * en ne gardant que les classes utilitaires réellement présentes dans le code du site,
 * plus celles que les composants Vuetify posent eux-mêmes à l'exécution (SAFELIST).
 *
 * N'agit que sur le fichier utilities de Vuetify : les autres feuilles ne sont pas touchées.
 * Une classe utilitaire ajoutée dans un template est automatiquement conservée au prochain build.
 */
import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SOURCES = ["app/**/*.{vue,ts}", "api/**/*.{vue,ts}"];

// Classes posées par les composants Vuetify eux-mêmes (props rounded, elevation, border, color…),
// relevées dans node_modules/vuetify/lib/{components,composables}
const SAFELIST = [
  /^rounded/,
  /^elevation-/,
  /^border/,
  /^pl-1$/,
  /^d-sr-only/,
  /^hidden-/,
  /^text-(high-emphasis|medium-emphasis|disabled|white|black|transparent|uppercase|truncate)$/,
  /^bg-(white|black|transparent)$/,
];

let used;
const usedTokens = () => {
  if (used) return used;
  used = new Set();
  for (const pattern of SOURCES) {
    for (const file of globSync(pattern, { cwd: ROOT, exclude: (f) => f.includes("node_modules") })) {
      for (const token of readFileSync(ROOT + file, "utf8").match(/[\w:-]+/g) ?? []) used.add(token);
    }
  }
  return used;
};

const keep = (className) => usedTokens().has(className) || SAFELIST.some((re) => re.test(className));

export default () => ({
  postcssPlugin: "purge-vuetify-utilities",
  Once(root) {
    // Vite traite aussi la variante « utilities.css?inline&used » (styles intégrés au HTML)
    const file = root.source?.input?.file ?? "";
    if (!/vuetify[\\/]lib[\\/]styles[\\/]utilities\.css(\?|$)/.test(file)) return;

    root.walkRules((rule) => {
      const selectors = rule.selectors.filter((selector) => {
        const classes = [...selector.matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].replace(/\\/g, ""));
        return classes.length === 0 || classes.some(keep);
      });
      if (selectors.length) rule.selectors = selectors;
      else rule.remove();
    });

    // Supprime les @media / @layer devenus vides
    root.walkAtRules((atRule) => {
      if (atRule.nodes && atRule.nodes.length === 0) atRule.remove();
    });
  },
});
export const postcss = true;
