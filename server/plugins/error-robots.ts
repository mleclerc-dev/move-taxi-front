/**
 * Une page d'erreur (404, 500…) ne doit jamais être indexée : le module robots pose « index, follow »
 * sur toutes les réponses, y compris celles-ci. On aligne l'en-tête sur la balise noindex de error.vue.
 */
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("beforeResponse", (event) => {
    if (getResponseStatus(event) >= 400) {
      setResponseHeader(event, "X-Robots-Tag", "noindex, follow");
    }
  });
});
