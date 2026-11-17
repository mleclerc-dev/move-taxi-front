/**
 * Redirection 301 des URL terminées par « / » vers leur forme canonique (/pricing/ → /pricing),
 * pour éviter deux URL indexables pour une même page.
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);

  if (url.pathname.length > 1 && url.pathname.endsWith("/") && !url.pathname.startsWith("/_")) {
    return sendRedirect(event, url.pathname.replace(/\/+$/, "") + url.search, 301);
  }
});
