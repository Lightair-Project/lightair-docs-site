// Keys written as <kbd>Mod+K</kbd> show as the reader's platform: ⌘K on a Mac, Ctrl+K on Windows.
// Mod is ⌘ or Ctrl, Ctrl is ⌃ or Ctrl, Alt is ⌥ or Alt, Shift is ⇧ or Shift (WRITING.md).
// The page draws both and html[data-os] picks one (styles/docs.css), so it works without script.

const MAC = { Mod: "⌘", Ctrl: "⌃", Alt: "⌥", Shift: "⇧", Enter: "↩", Return: "↩", Esc: "⎋", Tab: "⇥", Delete: "⌫", Backspace: "⌫" };
const WIN = { Mod: "Ctrl", Ctrl: "Ctrl", Alt: "Alt", Shift: "Shift", Enter: "Enter", Return: "Enter", Esc: "Esc", Tab: "Tab", Delete: "Delete", Backspace: "Backspace" };
/** macOS writes modifiers in this order, whatever order they were typed in. */
const MAC_ORDER = ["Ctrl", "Alt", "Shift", "Mod"];

/** The two spellings of one key combination, or null when it's the same on both. A key written
 *  for one platform only, "mac Ctrl+1" or "win Alt+1", is spelled that way and never switches. */
export function spell(keys) {
  if (keys.startsWith("mac ") || keys.startsWith("win ")) return null;
  const parts = keys.split("+").map((p) => p.trim()).filter(Boolean);
  if (!parts.some((p) => p in MAC)) return null;
  const mods = MAC_ORDER.filter((m) => parts.includes(m));
  const rest = parts.filter((p) => !MAC_ORDER.includes(p));
  const mac = [...mods.map((m) => MAC[m]), ...rest.map((p) => MAC[p] ?? p)].join("");
  const win = parts.map((p) => WIN[p] ?? p).join("+");
  return mac === win ? null : { mac, win };
}

/** A key written for one platform only, spelled for it. */
export function fixed(keys) {
  if (keys.startsWith("mac ")) {
    const rest = keys.slice(4).split("+").map((p) => p.trim());
    const mods = MAC_ORDER.filter((m) => rest.includes(m));
    return [...mods.map((m) => MAC[m]), ...rest.filter((p) => !MAC_ORDER.includes(p)).map((p) => MAC[p] ?? p)].join("");
  }
  if (keys.startsWith("win ")) return keys.slice(4).split("+").map((p) => WIN[p.trim()] ?? p.trim()).join("+");
  return keys;
}

function element(keys) {
  const s = spell(keys);
  if (!s) return { type: "element", tagName: "kbd", properties: {}, children: [{ type: "text", value: fixed(keys) }] };
  // Search indexes the Mac spelling only, so snippets don't show both run together.
  const span = (cls, value) => ({ type: "element", tagName: "span", properties: { className: [cls], ...(cls === "k-win" ? { dataPagefindIgnore: "" } : {}) }, children: [{ type: "text", value }] });
  return {
    type: "element",
    tagName: "kbd",
    properties: { className: ["keys"], dataKeys: keys },
    children: [span("k-mac", s.mac), span("k-win", s.win)],
  };
}

const textOf = (node) => (node.children ?? []).map((c) => (c.type === "text" ? c.value : "")).join("");

function walk(node) {
  const kids = node.children;
  if (!kids) return;
  for (let i = 0; i < kids.length; i++) {
    const n = kids[i];
    // Markdown: raw "<kbd>", text, raw "</kbd>".
    if (n.type === "raw" && /^<kbd>$/i.test(n.value.trim()) && kids[i + 1]?.type === "text" && kids[i + 2]?.type === "raw" && /^<\/kbd>$/i.test(kids[i + 2].value.trim())) {
      kids.splice(i, 3, element(kids[i + 1].value));
      continue;
    }
    // Markdown: the whole thing in one raw node.
    if (n.type === "raw") {
      const m = /^<kbd>([^<]+)<\/kbd>$/i.exec(n.value.trim());
      if (m) { kids[i] = element(m[1]); continue; }
    }
    // MDX, or HTML already parsed.
    if ((n.type === "element" && n.tagName === "kbd" && !n.properties?.className) || ((n.type === "mdxJsxTextElement" || n.type === "mdxJsxFlowElement") && n.name === "kbd" && !(n.attributes ?? []).length)) {
      kids[i] = element(textOf(n));
      continue;
    }
    walk(n);
  }
}

export default function rehypeKeys() {
  return (tree) => walk(tree);
}
