/**
 * Espaces insécables de la typographie française : le « ? » (ou « ! », « : », « ; », « » »)
 * ne se retrouve jamais seul en début de ligne, ni le « « » seul en fin de ligne.
 * S'applique au texte saisi dans l'administration (FAQ, etc.), y compris s'il contient du HTML :
 * seuls les espaces situés hors des balises sont remplacés.
 */
export const frenchSpacing = (html: string | null | undefined): string =>
  String(html ?? "")
    .split(/(<[^>]*>)/)
    .map((part) =>
      part.startsWith("<")
        ? part
        : part
            .replace(/(?:\s|&nbsp;)+([?!:;»])/g, " $1")
            .replace(/«(?:\s|&nbsp;)+/g, "« ")
    )
    .join("");
