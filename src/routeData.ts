// Starlight route middleware. With `build.format: "file"`, Starlight writes canonical, og:url,
// sidebar and previous/next links ending in ".html"; the site serves every page without it, and
// ".html" redirects, so the links name the page's own URL.
import { defineRouteMiddleware, type StarlightRouteData } from "@astrojs/starlight/route-data";

/** "/desktop.html#x" → "/desktop#x"; other sites' links are left alone. */
const clean = (href: string) => (href.startsWith("/") ? href.replace(/\.html(?=$|[?#])/, "").replace(/^\/index(?=$|[?#])/, "/") : href);

function cleanSidebar(entries: StarlightRouteData["sidebar"]) {
  for (const e of entries) {
    if (e.type === "group") cleanSidebar(e.entries);
    else e.href = clean(e.href);
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  // The docs' home is "/", not "/index.html".
  context.locals.starlightRoute.siteTitleHref = "/";
  const { sidebar, pagination } = context.locals.starlightRoute;
  cleanSidebar(sidebar);
  for (const link of [pagination.prev, pagination.next]) if (link) link.href = clean(link.href);
  for (const tag of context.locals.starlightRoute.head) {
    for (const key of ["href", "content"] as const) {
      const value = tag.attrs?.[key];
      if (typeof value === "string" && value.startsWith("https://docs.lightair.app/") && value.endsWith(".html")) {
        // The home page is "/", not "/index", which redirects there.
        tag.attrs![key] = value.slice(0, -".html".length).replace(/^(https:\/\/docs\.lightair\.app\/)index$/, "$1");
      }
    }
  }
});
