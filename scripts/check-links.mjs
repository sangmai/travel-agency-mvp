/**
 * Every internal link must point at the canonical address.
 *
 * `trailingSlash: true` gives each page exactly one address, the one ending in
 * a slash — and that is what the canonical tags and the sitemap declare. The
 * links did not: all thirty-eight of them pointed at the bare form, which
 * answers 301. Visitors paid a round trip on every click, and Google was handed
 * twenty-eight redirecting addresses by the site itself, then reported them
 * back as "Page with redirect".
 *
 * The fix was mechanical and so is the regression: one href written without its
 * slash puts the fault back, and nothing would have failed. This runs on the
 * built HTML rather than the source, so it also covers addresses assembled from
 * the content files, which is where the next one would come from.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");

function pages(dir) {
  const res = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "_next") res.push(...pages(p));
    } else if (e.name.endsWith(".html")) res.push(p);
  }
  return res;
}

/* A fragment or a query already names something other than a page, and an
   address carrying an extension is a file, not a route.

   /.well-known/ is exempt for a stronger reason than convenience: those URIs
   are spelled by their specification, not by us. RFC 9727 names the catalogue
   /.well-known/api-catalog, and a trailing slash would be a different address
   that no client will ask for. The rule here guards against 301s on pages; a
   well-known URI is not a page. */
const aCorriger = (href) =>
  href.startsWith("/") &&
  href !== "/" &&
  !href.endsWith("/") &&
  !href.startsWith("/.well-known/") &&
  !/[#?]/.test(href) &&
  !/\.[a-z0-9]+$/i.test(href);

/* Les href ne sont pas le seul endroit où le site donne des adresses à un
   moteur. Le JSON-LD en donne aussi — fil d'Ariane, @id, url — et c'est par là
   que la faute est revenue après avoir été corrigée sur les href : douze
   adresses redirigeantes signalées par Search Console, dont « /blog » répété
   sur les vingt-huit articles par le fil d'Ariane.

   On balaie donc aussi les adresses absolues du domaine, où qu'elles soient
   dans la page. Les ancres (#) et les fichiers (extension) sont écartés par la
   même règle que les href. */
const SITE = JSON.parse(
  readFileSync(path.join(ROOT, "content", "site.json"), "utf8"),
).url.replace(/\/$/, "");

const fautes = new Map();
for (const f of pages(OUT)) {
  const html = readFileSync(f, "utf8");
  const page = f.replace(OUT, "").replace(/\/index\.html$/, "/") || "/";
  const noter = (adresse) => {
    if (!fautes.has(adresse)) fautes.set(adresse, new Set());
    fautes.get(adresse).add(page);
  };

  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    if (aCorriger(m[1])) noter(m[1]);
  }

  /* Adresses absolues : on retire le domaine et on applique la même règle. */
  /* La contre-oblique est exclue de la classe : le payload RSC de Next encode
     les guillemets en \", et sans cette exclusion chaque adresse en ressort
     suffixée d'une contre-oblique — ce qui lui fait aussi perdre son
     extension, et un .jpg finit signalé comme une page. */
  const abs = new RegExp(
    SITE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(/[^\"'\\s<>\\\\]*)",
    "g",
  );
  for (const m of html.matchAll(abs)) {
    if (aCorriger(m[1])) noter(`${SITE}${m[1]}`);
  }
}

if (fautes.size) {
  console.error(
    `liens : ${fautes.size} adresse(s) interne(s) sans barre finale — chacune coûte une redirection 301 :`,
  );
  for (const [href, pages] of fautes) {
    console.error(`  ${href}  →  sur ${[...pages].slice(0, 3).join(", ")}`);
  }
  process.exit(1);
}

console.log(`liens : ${pages(OUT).length} pages, toutes les adresses internes sont canoniques`);
