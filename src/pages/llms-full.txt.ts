// The whole site as one Markdown file, in sidebar order, for AI agents.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { ordered, docMarkdown, methodMarkdown, textResponse } from "../lib/markdown";
import { pathOf } from "../lib/site";

export const GET: APIRoute = async () => {
  const docs = new Map((await getCollection("docs")).map((d) => [pathOf(d.id), d]));
  const methods = new Map((await getCollection("methods")).map((m) => [`/developers/remote-api/${m.id}`, m]));
  const parts: string[] = [];
  for (const s of await ordered()) {
    for (const g of s.groups) {
      for (const p of g.pages) {
        const d = docs.get(p.url);
        const m = methods.get(p.url);
        if (d) parts.push(await docMarkdown(d));
        else if (m) parts.push(methodMarkdown(m));
      }
    }
  }
  return textResponse(`# Lightair Docs, every page\n\n${parts.join("\n---\n\n")}`);
};
