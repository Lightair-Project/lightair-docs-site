---
title: Compositions
description: Put HTML motion graphics on the Editor's timeline as clips, from Lightair's blocks or your own files, edit their variables, and keep them playable on phones.
inShort:
  - "A composition is a folder with an `index.html` that plays as one clip: titles, lower thirds, charts, cards and other motion graphics made with web code."
  - "Add one from the **Blocks** panel, or drop a composition folder or `index.html` on the Media panel or the timeline."
  - "The inspector shows its size, length, variables and any problems. Change its words and colours there without touching the code."
  - "Lightair bakes each composition into a video with transparency so the project still plays on phones."
where:
  - "Editor › Blocks"
  - "Editor › Inspector"
  - "File › Open HyperFrames Project…"
sidebar:
  order: 9
---

A composition is a web page that Lightair plays as a clip. It sits on a track like a video: you
can move, trim, speed up, fade, mask, key and grade it, and put effects and transitions on it.
Lightair draws it frame by frame in its own browser, so every frame is the same in the player, in
an export and in the [`lightair render`](/desktop/reference/render-command) command.

Compositions use the HyperFrames HTML format. A HyperFrames composition opens in Lightair as it
is. How to write one is in [Authoring compositions](/developers/formats/compositions).

## Add a block

Lightair comes with blocks: ready-made compositions for lower thirds, titles, callouts, charts,
countdowns, progress bars, social cards, subscribe buttons and transitions.

1. Open the **Blocks** panel, in the **Looks** group.
2. Pick a kind, or search by name.
3. Click a block to add it at the playhead, or drag it onto a track.

The block is copied into the project, so changing it never changes the original or another
project.

## Add your own composition

- Drop a composition folder, or its `index.html`, on the **Media** panel or the timeline.
- Or choose **File › Open HyperFrames Project…** to make a new project whose canvas has the
  composition's size and frame rate, with the composition filling it.

The folder is copied into the project's media, with its images, fonts and other files.

## The inspector

Pick a composition clip to see in the **Inspector**:

- its **size**, **frame rate** and **length**, as its HTML sets them;
- its **variables**, as fields: text, colours, numbers, pictures and videos, switches and
  choices (see below);
- its **problems**, if any: each row names the rule and the line. Click one to open the file at
  that line;
- **Reveal in Finder** (**Show in Explorer** on Windows), **Open in Editor** (your code editor),
  **Reload** and **Bake Now**.

### Change its words and colours

A composition can declare **variables**: the name in a lower third, a title, an accent colour, a
logo. They appear in the inspector as fields. Each clip keeps its own values, so the same lower
third can be used ten times with ten names.

To fill a variable from the whole project instead (for templates and batch exports), bind it to
a project variable: see [Variables, templates and batch export](/desktop/record-and-edit/variables-and-batch).

### Edit the code

Click **Open in Editor**, change the files and save. Lightair watches the folder: a saved file
reloads the clip, keeps the playhead where it was and draws the new version. **Reload** forces it.

A composition clip can be expanded on the timeline to show the timed elements inside it as thin
lanes under the clip. Dragging or trimming one there rewrites that element's start and length in
the HTML, as one undo step.

## Fonts

Every font that comes with Lightair works in a composition by its family name, with nothing to
install. Other fonts go in the composition's folder.

## On phones

Lightair Editor on a phone or tablet can't run web code. The desktop bakes each composition clip
into a video with transparency, in the background once the clip stops changing and before the
project is sent to the phone. The phone plays and trims the baked clip but can't change what's in
it.

**Bake Now** in the inspector bakes the picked clip at once. A clip changed since its last bake
shows **Changed on the desktop: bake pending** on the phone until the new bake arrives.

## Related

- [Variables, templates and batch export](/desktop/record-and-edit/variables-and-batch)
- [Authoring compositions](/developers/formats/compositions)
- [The `lightair render` command](/desktop/reference/render-command)
