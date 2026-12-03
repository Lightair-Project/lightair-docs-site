// The index for AI agents (llmstxt.org): every page in sidebar order, linked as Markdown.
import type { APIRoute } from "astro";
import { ordered, textResponse } from "../lib/markdown";
import { SITE } from "../lib/site";

export const GET: APIRoute = async () => {
  const sections = await ordered();
  let out = `# Lightair Docs\n\n> How to use Lightair Desktop (macOS and Windows), Lightair Live and Lightair Editor (iPhone, iPad and Android), and how to build on Lightair: its Remote API, MCP server and packages.\n\n`;
  out += `Every page is Markdown at its URL plus .md. The whole site is one file at ${SITE}/llms-full.txt. Keys are written for macOS first, then Windows ("\`⌘K\` or \`Ctrl+K\` on Windows").\n`;
  for (const s of sections) {
    out += `\n## ${s.label}\n`;
    for (const g of s.groups) {
      if (!g.pages.length) continue;
      out += `\n### ${g.label}\n\n` + g.pages.map((p) => `- [${p.title}](${SITE}${p.url}.md): ${p.description}`).join("\n") + "\n";
    }
  }
  return textResponse(out);
};
