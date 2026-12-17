/**
 * Feuilles de style bloquantes intégrées à la page.
 *
 * Nuxt intègre déjà les styles des composants rendus (features.inlineStyles), mais garde en <link>
 * quelques petits fichiers partagés avec des composants affichés seulement côté navigateur
 * (boutons, menus, overlays Vuetify…). Sur mobile, chacun retarde le premier affichage d'un
 * aller-retour réseau. Ici, ces <link> sont remplacés au rendu par leur contenu, à la même place
 * (l'ordre de la cascade est conservé). Les fichiers /_nuxt sont immuables (nom haché) : leur
 * contenu est lu une fois puis gardé en mémoire.
 *
 * Seuls les fichiers de moins de MAX_INLINE_BYTES (non compressés ; 2 à 5 Ko une fois la page compressée)
 * sont intégrés ; un fichier plus lourd ou illisible garde son <link>.
 */
const MAX_INLINE_BYTES = 40 * 1024;
const LINK_RE = /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="(\/_nuxt\/[^"]+\.css)"[^>]*>/g;

// null : fichier trop lourd ou illisible, le <link> est conservé
const cache = new Map<string, Promise<string | null>>();

const load = (href: string) => {
  if (!cache.has(href)) {
    cache.set(
      href,
      $fetch<string>(href, { responseType: "text" })
        .then((css) => (css.length <= MAX_INLINE_BYTES && !css.includes("</style") ? css : null))
        .catch(() => {
          cache.delete(href);
          return null;
        })
    );
  }
  return cache.get(href)!;
};

export default defineNitroPlugin((nitroApp) => {
  if (import.meta.dev) return;

  nitroApp.hooks.hook("render:html", async (html) => {
    for (let index = 0; index < html.head.length; index++) {
      const chunk = html.head[index]!;
      const hrefs = [...chunk.matchAll(LINK_RE)].map((match) => match[1]!);
      if (!hrefs.length) continue;

      const contents = await Promise.all(hrefs.map(load));
      let position = 0;
      html.head[index] = chunk.replace(LINK_RE, (tag) => {
        const css = contents[position++];
        return css ? `<style>${css}</style>` : tag;
      });
    }
  });
});
