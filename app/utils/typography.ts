/**
 * Typographie française : apostrophe courbe (’) et espaces insécables, pour que le « ? » (ou « ! », « : », « ; », « » »)
 * ne se retrouve jamais seul en début de ligne, ni le « « » seul en fin de ligne.
 * S’applique au texte saisi dans l’administration (FAQ, etc.), y compris s’il contient du HTML :
 * seuls les espaces situés hors des balises sont remplacés.
 */
export const frenchSpacing = (html: string | null | undefined): string =>
  String(html ?? "")
    .split(/(<[^>]*>)/)
    .map((part) =>
      part.startsWith("<")
        ? part
        : part
            // Apostrophe typographique (’) plutôt que droite ('), y compris dans les contenus de l’administration
            .replace(/(?<=\p{L})(?:'|&#39;|&#x27;)(?=\p{L})/gu, "’")
            .replace(/(?:\s|&nbsp;)+([?!:;»])/g, " $1")
            .replace(/«(?:\s|&nbsp;)+/g, "« ")
    )
    .join("");
