# Lightair Docs

The source of **docs.lightair.app**: how to use Lightair Desktop, Lightair Live and Lightair
Editor, and how to build on Lightair (its Remote API, MCP server and packages).

Astro with Starlight, static, deployed to Cloudflare as static assets. Every page is also served as
Markdown at its own address plus `.md`, and the whole site as `/llms.txt` (an index) and
`/llms-full.txt` (everything), for AI agents.

## Run it

Needs Node 22.23 or later.

```sh
npm install
npm run dev        # http://localhost:4321, live reload (search works only in a build)
npm run build      # checks every page's frontmatter, builds the site and its search index
npm run preview    # the built site as Cloudflare serves it (wrangler dev)
npm run deploy     # build, then deploy to docs.lightair.app
```

## Write

Read [WRITING.md](WRITING.md) first. In short:

| What | Where |
|---|---|
| A guide | `src/content/docs/<desktop\|mobile\|developers>/<group>/<page>.md` |
| A Remote API method | an entry in `src/data/remote-api.json` (one page each, generated) |
| Sections and groups | `src/lib/structure.mjs` |
| Look and layout | `src/styles/docs.css` and `src/components/` |

## How it's put together

| File | What it does |
|---|---|
| `src/components/Header.astro` | The lockup, the three sections, search, theme |
| `src/components/Sidebar.astro` | Only the current section's pages; the section switcher on phones |
| `src/components/PageTitle.astro` | Breadcrumb, Copy page, title, the macOS/Windows key switch, In short, In the app |
| `src/components/Search.astro` | The search dialog on Pagefind, with section filters and "In the app" results |
| `src/lib/rehype-keys.mjs` | `<kbd>Mod+K</kbd>` shown as ⌘K or Ctrl+K for the reader |
| `src/lib/markdown.ts`, `src/pages/*.md.ts`, `src/pages/llms*.ts` | The Markdown versions and the agent index |
| `src/pages/developers/remote-api/[method].astro` | A page per Remote API method |
| `src/pages/where.json.ts` | The places in the app pages name, for search |

## Licence

The text (the pages in `src/content/`) is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
the code under the MIT licence (`LICENSE-MIT`). The Lightair name, logo and icon are trademarks
and under neither: see `LICENSE`.
