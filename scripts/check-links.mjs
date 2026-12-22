// After a build: every internal link in every page must reach a page, a file or a heading that
// exists, by the page's own URL (".html" redirects, and search engines follow every one). Run by `npm run build`; exits 1 and lists what's broken.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (name !== "pagefind" && name !== "_astro") walk(p); }
    else if (name.endsWith(".html")) files.push(p);
  }
})(dist);

/** The file a URL path is served from, or null. */
function target(path) {
  const clean = decodeURIComponent(path).replace(/\/$/, "") || "/";
  for (const c of [clean, `${clean}.html`, `${clean}/index.html`, clean === "/" ? "/index.html" : null]) {
    if (c && existsSync(join(dist, c)) && statSync(join(dist, c)).isFile()) return join(dist, c);
  }
  return null;
}

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

const broken = [];
for (const file of files) {
  const page = "/" + relative(dist, file).replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  const html = readFileSync(file, "utf8");
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const [path, hash] = href.split("#");
    const t = path ? target(path) : file;
    if (path.endsWith(".html")) { broken.push(`${page} → ${href} (link it without .html)`); continue; }
    if (!t) { broken.push(`${page} → ${href}`); continue; }
    if (hash && t.endsWith(".html") && !idsOf(t).has(decodeURIComponent(hash))) broken.push(`${page} → ${href} (no such heading)`);
  }
}
const unique = [...new Set(broken)].sort();
if (unique.length) {
  console.error(`Broken internal links (${unique.length}):\n` + unique.map((b) => "  " + b).join("\n"));
  process.exit(1);
}
console.log(`Links: every internal link in ${files.length} pages resolves.`);
