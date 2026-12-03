// The little Markdown that frontmatter strings use: **bold**, `code`, [links](/path) and
// <kbd>Mod+K</kbd> keys (shown for the reader's platform, as in the page body).
import { spell, fixed } from "./rehype-keys.mjs";
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function inline(md: string): string {
  return esc(md)
    .replace(/&lt;kbd&gt;([^&]+?)&lt;\/kbd&gt;/g, (_, k: string) => {
      const s = spell(k);
      return s ? `<kbd class="keys"><span class="k-mac">${s.mac}</span><span class="k-win" data-pagefind-ignore>${s.win}</span></kbd>` : `<kbd>${fixed(k)}</kbd>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}
