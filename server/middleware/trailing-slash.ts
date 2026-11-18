/**
 * Forme canonique des URL de pages, en 301 pour qu'une seule adresse soit indexée :
 * - sans barre finale (/pricing/ → /pricing) ;
 * - en minuscules (/PRICING → /pricing).
 * Les fichiers (avec extension), les ressources internes (/_nuxt, /_ipx…) et l'API ne sont pas concernés.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const path = url.pathname;

  if (path.startsWith("/_") || path.startsWith("/api/") || /\.[a-z0-9]+$/i.test(path)) return;

  let canonical = path.length > 1 ? path.replace(/\/+$/, "") : path;
  canonical = canonical.toLowerCase();

  if (canonical !== path) {
    return sendRedirect(event, canonical + url.search, 301);
  }
});
