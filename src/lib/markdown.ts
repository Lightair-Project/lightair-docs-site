// Every page as plain Markdown, for /<page>.md, /llms.txt and /llms-full.txt. A page reads the
// same as on the site: title, description, "In short", where it is in the app, then its body.
import { getCollection, type CollectionEntry } from "astro:content";
import { STRUCTURE } from "./structure.mjs";
import { spell, fixed } from "./rehype-keys.mjs";
import { SITE, pathOf } from "./site";

type Doc = CollectionEntry<"docs">;
type Method = CollectionEntry<"methods">;

const OVERVIEWS = new Set(["index", "desktop", "mobile", "developers"]);

/** <kbd>Mod+K</kbd> → "`⌘K` or `Ctrl+K` on Windows". */
function keys(md: string): string {
  return md.replace(/<kbd>([^<]+)<\/kbd>/g, (_, k: string) => {
    const s = spell(k);
    return s ? `\`${s.mac}\` or \`${s.win}\` on Windows` : `\`${fixed(k)}\``;
  });
}

/** MDX pages: drop imports, turn tabs into labelled blocks, drop other tags. */
function plain(md: string): string {
  return md
    .replace(/^import .*$/gm, "")
    .replace(/<TabItem[^>]*label="([^"]+)"[^>]*>/g, "**$1**\n")
    .replace(/<\/?(Tabs|TabItem|Steps|Aside|CardGrid|LinkCard|Card)[^>]*>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function head(title: string, url: string, description?: string, inShort?: string[], where?: string[]): string {
  let out = `# ${title}\n\nSource: ${SITE}${url}\n`;
  if (description) out += `\n> ${description}\n`;
  if (inShort?.length) out += `\nIn short:\n${inShort.map((s) => `- ${keys(s)}`).join("\n")}\n`;
  if (where?.length) out += `\nIn the app: ${where.join("; ")}\n`;
  return out;
}

/** The pages in sidebar order, section by section and group by group. */
export async function ordered() {
  const docs = (await getCollection("docs")).filter((d) => !OVERVIEWS.has(d.id));
  const methods = await getCollection("methods");
  const order = (d: Doc) => (d.data.sidebar as { order?: number } | undefined)?.order ?? 999;
  return STRUCTURE.map((section) => ({
    ...section,
    groups: section.groups.map((g) => ({
      ...g,
      pages:
        g.dir === "remote-api"
          ? methods.map((m) => ({ url: `/developers/remote-api/${m.id}`, title: m.id, description: m.data.summary }))
          : docs
              .filter((d) => d.id.startsWith(g.dir + "/"))
              .sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title))
              .map((d) => ({ url: pathOf(d.id), title: d.data.title, description: d.data.description })),
    })),
  }));
}

/** An overview page lists its section (or, for the home page, every section). */
async function overview(id: string): Promise<string> {
  const sections = (await ordered()).filter((s) => id === "index" || s.id === id);
  return sections
    .map((s) => `## ${s.label}\n\n` + s.groups.map((g) => `### ${g.label}\n\n` + g.pages.map((p) => `- [${p.title}](${SITE}${p.url}.md): ${p.description}`).join("\n")).join("\n\n"))
    .join("\n\n");
}

export async function docMarkdown(d: Doc): Promise<string> {
  const data = d.data as Doc["data"] & { inShort?: string[]; where?: string[] };
  const url = pathOf(d.id);
  const body = OVERVIEWS.has(d.id) ? await overview(d.id) : keys(plain(d.body ?? ""));
  return `${head(data.title, url, data.description, data.inShort, data.where)}\n${body}\n`;
}

const fence = (lang: string, code: string) => "```" + lang + "\n" + code + "\n```";

export function methodMarkdown(m: Method): string {
  const d = m.data;
  const url = `/developers/remote-api/${m.id}`;
  let out = head(m.id, url, d.summary);
  out += `\nJSON-RPC 2.0 method of Lightair's Remote API (ws://localhost:4455/rpc). Group: ${d.group}.`;
  if (d.onAir) out += " It changes what viewers see or hear.";
  if (d.permission) out += d.permission === "never" ? " Script plugins can't call it." : ` Script plugins need the \`${d.permission}\` permission.`;
  out += "\n";
  if (d.details) out += `\n${d.details}\n`;
  const table = (rows: typeof d.params) =>
    "| Name | Type | Required | Description |\n|---|---|---|---|\n" + rows.map((p) => `| \`${p.name}\` | \`${p.type}\` | ${p.required ? "yes" : "no"} | ${p.description.replace(/\|/g, "\\|").replace(/\n/g, " ")} |`).join("\n");
  out += `\n## Parameters\n\n${d.params.length ? table(d.params) : "None."}\n`;
  if (d.result.length) out += `\n## Result\n\n${table(d.result)}\n`;
  if (d.errors) out += `\n## Errors\n\n${d.errors}\n`;
  if (d.events.length) out += `\n## Events\n\n${d.events.map((e) => `- \`${e}\``).join("\n")}\n`;
  if (d.mcp) out += `\n## From an AI agent\n\nThe MCP server's \`${d.mcp}\` reaches this method.${d.onAir ? " Because it changes what viewers see or hear, Lightair can ask the person first." : ""}\n`;
  if (d.example) {
    out += `\n## Example\n\n${fence("json", `{ "jsonrpc": "2.0", "id": 1, "method": "${m.id}", "params": ${d.example.params} }`)}\n\nResult:\n\n${fence("json", d.example.result)}\n`;
  }
  if (d.related.length) out += `\n## Related\n\n${d.related.map((r) => `- [${r}](${SITE}/developers/remote-api/${r}.md)`).join("\n")}\n`;
  return out;
}

export const markdownResponse = (body: string) => new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
export const textResponse = (body: string) => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
