// The site's three sections and where things live. Shared by the header, sidebar, search and the
// Markdown endpoints.

export const SECTIONS = [
  { id: "desktop", label: "Desktop", href: "/desktop" },
  { id: "mobile", label: "Mobile", href: "/mobile" },
  { id: "developers", label: "Developers", href: "/developers" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/** The section a path belongs to, or null for the home page and the like. */
export function sectionOf(path: string): (typeof SECTIONS)[number] | null {
  const first = path.replace(/^\/+/, "").split("/")[0];
  return SECTIONS.find((s) => s.id === first) ?? null;
}

/** A page's URL path from its content id: "desktop/go-live/destinations" → "/desktop/go-live/destinations". */
export const pathOf = (id: string) => "/" + id.replace(/\/index$/, "").replace(/^index$/, "");

export const SITE = "https://docs.lightair.app";
export const REPO = "https://github.com/Lightair-Project/lightair-docs-site";
