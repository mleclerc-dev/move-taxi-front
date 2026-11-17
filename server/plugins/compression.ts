import { brotliCompressSync, constants, gzipSync } from "node:zlib";

/**
 * Compression des pages HTML rendues par le serveur (le serveur Node de Nitro n'en fait pas).
 * Brotli si le navigateur l'accepte, sinon gzip. Les fichiers statiques sont déjà pré-compressés
 * au build (nitro.compressPublicAssets). Sans effet si un proxy compresse déjà en amont.
 */
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("beforeResponse", (event, response) => {
    const body = response.body;
    const type = String(getResponseHeader(event, "content-type") ?? "");

    if (typeof body !== "string" || body.length < 1024 || !type.includes("text/html")) return;
    // Pages d'erreur : Nitro reconvertit le corps en texte, ce qui corromprait le flux compressé
    if (getResponseStatus(event) >= 400) return;
    // Rendu interne de la page d'erreur (/__nuxt_error, statut 200) : Nitro réinjecte ce corps
    // comme texte dans la vraie réponse 404 / 500, il ne doit donc pas être compressé
    if (event.path.startsWith("/__nuxt_error")) return;
    if (getResponseHeader(event, "content-encoding")) return;

    const accepted = getRequestHeader(event, "accept-encoding") ?? "";
    const encoding = accepted.includes("br") ? "br" : accepted.includes("gzip") ? "gzip" : null;
    if (!encoding) return;

    response.body =
      encoding === "br"
        ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })
        : gzipSync(body, { level: 6 });

    setResponseHeader(event, "content-encoding", encoding);
    appendResponseHeader(event, "vary", "Accept-Encoding");
    removeResponseHeader(event, "content-length");
  });
});
