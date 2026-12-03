# Writing Lightair's docs

How a page on docs.lightair.app is written. Read it before adding or changing a page.

The site is for two readers: people using Lightair, and developers building on it. Both may be a
person or an AI agent reading the Markdown version of a page, so every page has to make sense on
its own, in plain text, without the site around it.

## Where pages go

| Section | Folder | URL |
|---|---|---|
| Desktop | `src/content/docs/desktop/<group>/<page>.md` | `/desktop/<group>/<page>` |
| Mobile (Lightair Live and Lightair Editor) | `src/content/docs/mobile/<group>/<page>.md` | `/mobile/<group>/<page>` |
| Developers | `src/content/docs/developers/<group>/<page>.md` | `/developers/<group>/<page>` |
| Remote API methods | one entry each in `src/data/remote-api.json` | `/developers/remote-api/<method>` |

A page's file name is its URL: lower case, words joined by `-`, named for the task or the thing
("several-platforms", "replay-and-clips"), never "page-2" or "misc". The sidebar lists a group's
pages by `sidebar.order`. Groups are set in `astro.config.mjs`.

Use `.md`. Use `.mdx` only for Starlight's components (`Tabs`), and then import them at the top.

## Frontmatter

```yaml
---
title: Stream to several platforms at once      # sentence case, the task or the thing
description: Send one show to YouTube, Twitch, Kick and other services together, and start or stop each on its own.   # 70–160 characters, the search snippet
inShort:                                       # guides: up to 4 short sentences, the answer first
  - "Add one destination per platform in **Outputs**. **Go live** starts every one that's switched on."
  - "Destinations with the same video settings share one encoder."
where:                                         # where it is in the app, in the app's own words
  - "Window › Outputs"
platforms: [macos]                             # only when it isn't on every platform its app runs on
sidebar:
  order: 2
  label: Several platforms                     # only when the title is too long for the sidebar
---
```

Quote every `inShort` and `where` item: YAML reads an item that starts with `*` as something
else and the build fails. `inShort` is shown at the top of the page and opens its Markdown version. Write it so that someone
who reads nothing else knows what to do. `where` feeds the search's "In the app" results: use the
exact menu, panel, page and button names, joined by ` › `.

## How a page reads

- **Start with the task.** The first heading after the intro is the first thing to do. No "In this
  guide we will", no history, no "Lightair is a powerful…".
- **Second person, present tense, short sentences.** "Click **+** and pick a platform."
- **The app's own words.** Copy menu, panel, button and setting names exactly as the app shows
  them, in bold: **Window › Outputs**, **Go live**, **Match settings of…**. If you can't find the
  real label, look it up in the app's source rather than guess.
- **Sentence case** for titles and headings. Nouns for things ("Destinations"), verbs for tasks
  ("Add a destination").
- **Steps are a numbered list**, one action each. Results and explanations go in plain paragraphs.
- **Keys** are written as `<kbd>Mod+K</kbd>`: `Mod` is ⌘ on a Mac and Ctrl on Windows, `Ctrl` is
  ⌃ on a Mac, `Alt` is ⌥ on a Mac, `Shift` is ⇧. The site shows the reader's platform. When a
  key differs by more than that (⌃1 on a Mac, Alt+1 on Windows), write both, each fixed to its
  platform: `<kbd>mac Ctrl+1</kbd>` and `<kbd>win Alt+1</kbd>`.
- **Notes** use Starlight's asides, sparingly: `:::note`, `:::tip`, `:::caution` (something can be
  lost or go on air). One per section at most.
- **Platform differences** are said where they matter: "On Windows, the list of connections is
  empty for now." A page that only applies to one platform says so in `platforms`.
- **Links** are absolute paths without a trailing slash: `[Destinations](/desktop/go-live/destinations)`.
  Link a Remote API method as `[output.start](/developers/remote-api/output.start)`.
- **End with `## Related`** when two or three other pages are the obvious next read.
- **Tables** for settings and choices with several properties. Not for prose.
- **No images yet.** Describe the screen in words; pictures come later.

## What goes in, and what doesn't

- **Document what the app does today.** Nothing planned, nothing "coming soon".
- **No internal history**: no dates of decisions, who decided, plan or ticket names, earlier
  designs, or why something was rebuilt. The reader needs how it works now.
- **No invented facts.** Every label, limit, default, shortcut and file name comes from the app's
  source or its specs. If it can't be checked, leave it out.
- **No marketing.** No "powerful", "seamless", "simply", "just". Say what it does.
- **Credit other projects only where a licence requires it**, never in passing. Brands, platforms
  and formats Lightair works with (OBS, Twitch, YouTube, VRM, Live2D) are named normally.

## Check before sending

```sh
npm run build     # checks every page's frontmatter, then builds the site
```
