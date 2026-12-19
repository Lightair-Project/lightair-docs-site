---
title: Authoring compositions
description: Write HTML compositions for Lightair's Editor in the HyperFrames format, with timed elements, variables and animation that seeks, and lint and check them.
inShort:
  - "A composition is a folder with an `index.html`. The root element sets its size, frame rate and length; timed elements carry `data-start` and `data-duration`."
  - "Animation must be seekable: paused GSAP timelines on `window.__timelines`, or CSS and WAAPI animations with finite durations."
  - "Never animate from `Date`, `performance.now()`, timers or `Math.random()`. Use `lightair.hold()` and `lightair.release()` while something loads."
  - "Agents work in a loop over MCP: `editor_compositions` new, write the files, lint, `editor_snapshot`, fix, check."
sidebar:
  order: 4
---

A composition is a web page whose time is set from outside. Lightair seeks it to each frame's
time, waits for it to be ready, and captures it. Any frame, in any order, must give the same
picture. The format is HyperFrames': a composition written for HyperFrames opens in Lightair as
it is, and Lightair adds a few extras.

## A minimal composition

```html
<!doctype html>
<html data-composition-variables='[
  {"id": "name", "type": "string", "label": "Name", "default": "Ada Lovelace"},
  {"id": "accent", "type": "color", "label": "Accent", "default": "#FF5A36"}
]'>
<head>
<style>
  html, body { margin: 0; background: transparent; }
  #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; font-family: "Inter"; }
  #bar { position: absolute; left: 120px; bottom: 160px; padding: 24px 40px;
         background: var(--accent); color: white; font-size: 64px;
         animation: slide-in 600ms ease-out 0.5s both; }
  @keyframes slide-in { from { transform: translateX(-120%); } }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="6"
     data-width="1920" data-height="1080" data-fps="30">
  <div id="bar" class="clip" data-start="0.5" data-duration="5" data-track-index="0"
       data-var-text="name"></div>
  <img id="logo" class="clip" src="logo.png" data-start="bar + 1" data-track-index="1">
</div>
</body>
</html>
```

## The root

| Attribute | Meaning |
|---|---|
| `data-composition-id` | The composition's id, unique. It's also the key of its GSAP timeline. |
| `data-start` | `0` on the top-level root. |
| `data-width`, `data-height` | Its size in pixels. Default 1920×1080. |
| `data-duration` | Its length in seconds. Default: where the last timed element ends. |
| `data-fps` | Its frame rate (Lightair's extra). Default 30. |
| `data-composition-variables` | On `<html>`: its variables, as a JSON array (see below). |

## Timed elements

| Attribute | Meaning |
|---|---|
| `id` | Required, unique in the whole composition. |
| `data-start` | When it appears, in seconds, or relative to another element: `intro` (when `intro` ends), `intro + 2`, `intro - 0.5`. The element named must be in the same file and have a known length. A cycle is an error. |
| `data-duration` | How long it shows, in seconds. Images default to 3 s; video and sound to their file's length. |
| `data-track-index` | The lane the Editor draws it in under the clip. It doesn't change what's drawn on top: that's CSS `z-index`. |
| `class="clip"` | Marks a timed element. |

An element is shown only between its start and its end.

### Video and sound

`<video>` and `<audio>` take `src`, `data-start`, `data-duration`, `data-media-start` (where in
the file to start), `data-playback-rate`, `data-volume` (1 plays it as recorded), `data-fade-in`
and `data-fade-out` (seconds). A `<video>` needs `muted`, or `data-has-audio="true"` when its sound
should be heard.

The page never plays media itself. Lightair swaps each `<video>` for the exact frame from its own
decoder, and mixes the sound of `<audio>` and `<video data-has-audio>` with the rest of the
timeline. Don't call `play()` or `pause()`, or set `currentTime`.

### Nested compositions

An element with `data-composition-src="parts/chart.html"`, its own `data-composition-id`,
`data-start`, `data-duration`, `data-width` and `data-height` plays another composition inside
this one. `data-variable-values` gives it values as JSON.

### Assets and fonts

Images, videos, fonts, scripts and styles are files in the folder, by relative path. Remote URLs
are lint errors: a render can't depend on the network. Every font that comes with Lightair works
by its family name (`font-family: "Inter"`); other fonts go in the folder with `@font-face`.

Keep `html` and `body` transparent unless the composition fills the frame, so it keys over the
footage under it.

## Time rules

Lightair fakes time: `Date`, `performance.now()`, `requestAnimationFrame`, `setTimeout` and
`setInterval` follow the composition's time, and `Math.random()` is seeded on every seek. Still,
write the composition so it never depends on them.

**Animate with what can be seeked:**

- **CSS animations and transitions, and WAAPI** (`element.animate`), with finite durations and
  iteration counts. Lightair sets every animation in `document.getAnimations()` to the
  composition's time, so an animation on an element that starts at 0.5 s needs
  `animation-delay: 0.5s`.
- **GSAP timelines**, created paused and registered after their tweens are added:

  ```js
  const tl = gsap.timeline({ paused: true });
  tl.from("#bar", { x: -400, duration: 0.6 }, 0.5);
  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;   // the root's data-composition-id
  ```

  Lightair doesn't include GSAP: a composition that uses it brings its own copy.
- **Lottie** players on the page.

**Never** move things from the clock, a `requestAnimationFrame` loop, a timer or
`Math.random()`, and never repeat forever.

**Wait for what loads.** Fonts (`document.fonts.ready`), images and video frames are waited for.
For anything else the page loads or computes before it can draw, hold the frame:

```js
const wait = lightair.hold("chart data");
fetch("data.json").then((r) => r.json()).then((rows) => { draw(rows); lightair.release(wait); });
```

HyperFrames' `window.__renderReady` works too. A hold that's never released fails the frame after
30 seconds, naming what it waited for.

## Variables

Declare variables on `<html>` in `data-composition-variables`: a JSON array of objects with `id`,
`type`, `label` and `default`. Types: `string`, `number`, `color`, `image`, `boolean`, and
`select` with `options`.

Use them with:

- `data-var-text="name"`: the element's text;
- `data-var-src="logo"`: an `<img>` or `<video>`'s source;
- CSS `var(--accent)`: in any style.

In the Editor each clip has its own values, and a project variable can fill them for templates
and batch exports (see [Variables, templates and batch export](/desktop/record-and-edit/variables-and-batch)).

## Check your work

- **Lint:** the inspector lists problems, each with its rule and line. It flags missing ids,
  unknown or cyclic relative starts, timelines that aren't paused, the clock, timers or
  `Math.random()` used for motion, remote assets, values out of range, and variables used but not
  declared. A composition that passes HyperFrames' lint passes Lightair's.
- **Look:** scrub the clip in the Editor; the player draws exactly what an export will.
- **Determinism:** `lightair render <folder> --check` renders frames twice, in different orders
  and fresh pages, and names the first that differs.

## For agents

Lightair's [MCP server](/developers/control/mcp) has the tools for an agent to write
compositions. The agent writes the files with its own file tools; Lightair reads and checks them:

1. `editor_compositions` with `new` puts a composition in the project (from a block in
   `editor_blocks`, or empty) and answers the folder to write in.
2. The agent writes `index.html` and its files there.
3. `editor_compositions` with `lint` lists the problems.
4. `editor_snapshot` shows the canvas, or the clip alone, at a time. Several times over the clip
   show its motion.
5. The agent fixes what's wrong and looks again.
6. `editor_compositions` with `check` confirms every frame comes out the same.

Lightair's agent skill has a section on authoring compositions with these rules (see
[Agent skill](/developers/control/mcp#agent-skill)).

## Related

- [Compositions](/desktop/record-and-edit/compositions)
- [The `lightair render` command](/desktop/reference/render-command)
- [MCP server](/developers/control/mcp)
