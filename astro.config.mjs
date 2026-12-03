// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { readFileSync, existsSync } from "node:fs";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
import rehypeKeys from "./src/lib/rehype-keys.mjs";
import { STRUCTURE } from "./src/lib/structure.mjs";

/** The Remote API's methods, grouped as the sidebar lists them. */
function methodGroups() {
  const file = new URL("./src/data/remote-api.json", import.meta.url);
  if (!existsSync(file)) return [];
  /** @type {{ id: string, group: string }[]} */
  const methods = JSON.parse(readFileSync(file, "utf8"));
  /** @type {Map<string, string[]>} */
  const groups = new Map();
  for (const m of methods) groups.set(m.group, [...(groups.get(m.group) ?? []), m.id]);
  return [...groups].map(([label, ids]) => ({
    label,
    collapsed: true,
    items: ids.map((id) => ({ label: id, link: `/developers/remote-api/${id}`, attrs: { class: "method" } })),
  }));
}

/** A sidebar group listing one folder.
 * @param {string} label
 * @param {string} directory */
const group = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: "https://docs.lightair.app",
  // Pages are files (install.html), served at /install: one URL per page, no trailing slash.
  // A page's Markdown is the same URL with .md on the end.
  trailingSlash: "never",
  build: { format: "file" },
  image: { responsiveStyles: false },
  markdown: { rehypePlugins: [rehypeKeys] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      fallbacks: ["system-ui", "sans-serif"],
      optimizedFallbacks: true,
      display: "swap",
      options: { variants: [{ src: ["./src/assets/fonts/inter-latin-wght-normal.woff2"], weight: "100 900", style: "normal" }] },
    },
    {
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      fallbacks: ["ui-monospace", "monospace"],
      optimizedFallbacks: true,
      display: "swap",
      options: { variants: [{ src: ["./src/assets/fonts/jetbrains-mono-latin-500-normal.woff2"], weight: "500", style: "normal" }] },
    },
  ],
  integrations: [
    starlight({
      title: "Lightair Docs",
      description: "How to use Lightair Desktop, Lightair Live and Lightair Editor, and how to build on Lightair.",
      logo: {
        dark: "./src/assets/brand/lightair-lockup-white.svg",
        light: "./src/assets/brand/lightair-lockup-ink.svg",
        alt: "Lightair",
        replacesTitle: true,
      },
      favicon: "/favicon.svg",
      editLink: { baseUrl: "https://github.com/Lightair-Project/lightair-docs-site/edit/main/" },
      customCss: ["./src/styles/docs.css"],
      components: {
        Head: "./src/components/Head.astro",
        Header: "./src/components/Header.astro",
        Search: "./src/components/Search.astro",
        Sidebar: "./src/components/Sidebar.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Footer: "./src/components/Footer.astro",
        MobileMenuFooter: "./src/components/MobileMenuFooter.astro",
      },
      // Three sections. The header switches between them and the sidebar shows only the
      // current one (components/Sidebar.astro).
      sidebar: STRUCTURE.map((section) => ({
        label: section.label,
        items: [
          { label: "Overview", link: `/${section.id}` },
          ...section.groups.map((g) => (g.dir === "remote-api" ? { label: g.label, items: methodGroups() } : group(g.label, g.dir))),
        ],
      })),
      routeMiddleware: "./src/routeData.ts",
      lastUpdated: false,
      pagination: true,
    }),
    sitemap(),
  ],
});
