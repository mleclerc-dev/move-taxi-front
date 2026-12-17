import type { TranslationCatalog, Translate } from "~/utils/translate";

const SITE_URL = "https://www.movetaxi.fr";

// Métadonnées traduites sur les pages anglaises (titres, descriptions, partage)
const TRANSLATED_META = new Set([
  "description",
  "og:title",
  "og:description",
  "og:image:alt",
  "twitter:title",
  "twitter:description",
  "twitter:image:alt",
]);
// Champs techniques des données structurées : jamais traduits
const STRUCTURED_DATA_SKIP = new Set([
  "@context", "@id", "@type", "image", "logo", "telephone", "email", "sameAs", "priceCurrency",
  "addressCountry", "postalCode", "streetAddress", "dayOfWeek", "opens", "closes", "latitude", "longitude", "alternateName",
]);

const translateStructuredData = (value: unknown, tr: Translate, key = ""): unknown => {
  if (key === "inLanguage") {
    return "en";
  }

  if (STRUCTURED_DATA_SKIP.has(key)) {
    return value;
  }

  // Liens des données structurées : vers la version anglaise de la page (l'entreprise garde son URL racine)
  if ((key === "url" || key === "item") && typeof value === "string") {
    const path = value.startsWith(SITE_URL) ? value.slice(SITE_URL.length) || "/" : null;

    return path && (key === "item" || path !== "/") ? `${SITE_URL}${localizePath(path, true)}` : value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => translateStructuredData(item, tr, key));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([childKey, child]) => [childKey, translateStructuredData(child, tr, childKey)])
    );
  }

  return typeof value === "string" ? tr(value) : value;
};

export default defineNuxtPlugin({
  name: "move:translations",
  async setup() {
    // Le changement de langue recharge la page : la langue est fixe pendant toute sa durée de vie
    const english = isEnglishPath(useRequestURL().pathname);
    let tr: Translate = (value) => value;

    if (english) {
      const catalog = (await import("~/i18n/en.json")).default as unknown as TranslationCatalog;
      tr = createTranslator(catalog);

      const headInstance = injectHead();

      headInstance.hooks?.hook("tags:resolve", ({ tags }: { tags: any[] }) => {
        for (const tag of tags) {
          if (tag.tag === "title" && typeof tag.textContent === "string") {
            tag.textContent = tag.textContent.split(" | ").map((part: string) => tr(part)).join(" | ");
          } else if (tag.tag === "meta") {
            const name = tag.props?.name ?? tag.props?.property;

            if (name === "og:locale") {
              tag.props.content = "en_GB";
            } else if (TRANSLATED_META.has(name) && typeof tag.props.content === "string") {
              tag.props.content = tr(tag.props.content);
            }
          } else if (tag.tag === "script" && tag.props?.type === "application/ld+json" && typeof tag.innerHTML === "string") {
            try {
              tag.innerHTML = JSON.stringify(translateStructuredData(JSON.parse(tag.innerHTML), tr)).replace(/</g, "\\u003c");
            } catch {
              // Bloc illisible : conservé tel quel
            }
          }
        }
      });

      // Navigations écrites dans le code (router.push("/booking")) : la langue de la page est conservée
      addRouteMiddleware(
        "keep-locale",
        (to) => {
          if (!isEnglishPath(to.path)) {
            return navigateTo({ path: localizePath(to.path, true), query: to.query, hash: to.hash }, { replace: true });
          }
        },
        { global: true }
      );
    }

    return {
      provide: {
        tr,
        lp: <T>(to: T): T => localizePath(to, english),
        isEnglish: english,
      },
    };
  },
});
