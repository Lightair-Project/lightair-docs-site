// Starlight route middleware. With `build.format: "file"`, Starlight writes canonical and og:url
// links ending in ".html"; the site serves every page without it, so the links name that URL.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

export const onRequest = defineRouteMiddleware((context) => {
  // The docs' home is "/", not "/index.html".
  context.locals.starlightRoute.siteTitleHref = "/";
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
