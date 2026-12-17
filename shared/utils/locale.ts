/**
 * Langues du site : le français reste à la racine (URL historiques inchangées), l'anglais sous /en.
 */
const ENGLISH_PATH = /^\/en(?=\/|\?|#|$)/;
// Fichiers et ressources statiques : jamais préfixés
const STATIC_PATH = /^\/(?:_|files\/|images\/|videos\/|icons\/|api\/)|\.[a-z0-9]{2,5}(?:[?#]|$)/i;

export const isEnglishPath = (path: string): boolean => ENGLISH_PATH.test(path);

/** Chemin sans le préfixe de langue (pour comparer une route, quelle que soit la langue). */
export const stripLocale = (path: string): string => path.replace(ENGLISH_PATH, "") || "/";

const localizeString = (path: string): string => {
  if (!path.startsWith("/") || path.startsWith("//") || isEnglishPath(path) || STATIC_PATH.test(path)) {
    return path;
  }

  return path === "/" ? "/en" : /^\/[?#]/.test(path) ? `/en${path.slice(1)}` : `/en${path}`;
};

/** Ajoute /en aux liens internes quand la page est en anglais (texte ou objet de route). */
export const localizePath = <T>(to: T, english: boolean): T => {
  if (!english) {
    return to;
  }

  if (typeof to === "string") {
    return localizeString(to) as T;
  }

  if (to && typeof to === "object" && typeof (to as { path?: unknown }).path === "string") {
    return { ...to, path: localizeString((to as unknown as { path: string }).path) };
  }

  return to;
};
