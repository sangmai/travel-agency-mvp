/**
 * Two decisions the quote endpoint makes about a submission, kept free of
 * imports so they can be tested without a Worker.
 */

/**
 * The traveller count is an `<input type="number">`: no browser can submit
 * letters in it. Half of the first sixteen rows of the lead table had a first
 * name there — scripts that fill every field and leave the honeypot alone.
 */
export const estRobot = (voyageurs: string) => !/^\d{0,2}$/.test(voyageurs);

/**
 * The page a request really came from.
 *
 * Pages without a form send the visitor to `/#devis`, so the Referer said "/"
 * for all of them. The layout script adds the page seen just before; it is only
 * believed when the form was sent from the home page. It comes from the client,
 * hence the strict shape: a path, never a query string.
 */
export function pageOrigine(referer: string | null, precedente: string): string {
  let page = "/";
  try {
    page = new URL(referer ?? "").pathname;
  } catch {
    /* Missing or unreadable Referer: "/" is an honest fallback. */
  }
  const valable = /^\/[a-z0-9\/-]{1,118}$/.test(precedente) && !precedente.startsWith("/merci");
  return page === "/" && valable ? precedente : page;
}
