// The places in the app that pages name in `where`, for search's "In the app" results.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { pathOf, sectionOf } from "../lib/site";

export const GET: APIRoute = async () => {
  const out: { where: string; title: string; url: string; section: string }[] = [];
  for (const d of await getCollection("docs")) {
    const where = (d.data as { where?: string[] }).where ?? [];
    const url = pathOf(d.id);
    for (const w of where) out.push({ where: w, title: d.data.title, url, section: sectionOf(url)?.label ?? "" });
  }
  return new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json" } });
};
