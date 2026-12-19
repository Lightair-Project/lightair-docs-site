---
title: The lightair render command
description: Render an Editor project, a range, a still or a HyperFrames composition from the command line, with variables and batch files, without Lightair's window.
inShort:
  - "`lightair render <project.json | composition folder | index.html> -o out.mp4` renders without a window."
  - "Install the command from **Settings › Editor › Install the lightair Command**."
  - "`--variables` fills the project's variables; `--batch rows.csv --name \"{{title}}.mp4\"` makes one file per row."
  - "`--check` renders frames twice in different orders and reports any frame that differs."
where:
  - "Settings › Editor › Install the lightair Command"
sidebar:
  order: 6
  label: lightair render
---

`lightair render` is Lightair's renderer without its window. It renders the same pictures as an
export from the Editor, with the same encoders, so it fits scripts, build steps and agents.

## Install the command

**Settings › Editor › Install the lightair Command** makes `lightair` available in your terminal:
a link in `/usr/local/bin` on a Mac, and Lightair's folder on `PATH` on Windows. Without it, run
the program inside Lightair by its path (see [Command line](/developers/control/command-line)).

## Render

```sh
lightair render <project.json | composition folder | index.html> [options]
```

What it renders:

- **A project** (`project.json`): its first canvas, or the one named with `--canvas`.
- **A composition** (a folder with an `index.html`, or the file itself): at its own size, frame
  rate and length. HyperFrames compositions render as they are.

```sh
lightair render ~/Videos/promo/project.json -o promo.mp4
lightair render lower-third/ -o lower-third.mov --preset "ProRes 4444"
lightair render title/index.html --still 2.5s -o title.png
```

## Options

| Option | What it does |
|---|---|
| `-o <file>` | The file to write. Default: beside the input, named after it. |
| `--canvas <name>` | The project's canvas to render. Default: the first. |
| `--preset <name>` | An export preset by name, as in the Editor's **Export…** |
| `--codec <name>` | The video codec, instead of a preset. |
| `--alpha` | Keep transparency (with a codec that can: ProRes 4444, HEVC with alpha on a Mac, VP9). |
| `--range <from>..<to>` | Only this stretch, such as `2s..8s`. |
| `--still <time> -o <file>` | One frame as a PNG or JPEG, such as `--still 3.5s -o frame.png`. |
| `--variables <file>` | A JSON file of variable values (`{"title": "Episode 12"}`), over the project's own. |
| `--batch <file>` | A CSV or JSON file: one output per row, each row's values filling the variables. |
| `--name <pattern>` | With `--batch`: the file name for each row, with variables in braces, such as `"{{title}}.mp4"`. |
| `--workers <n>` | How many pages render frames side by side. Default: half the processor's cores, at most 4. |
| `--check` | Render frames twice, in different orders and in fresh pages, and compare them. Reports the first frame that differs and the element that probably moved. |
| `--json` | Print progress and the result as JSON lines. |

`--variables` and `--batch` take the same file shapes as HyperFrames' own command, so existing
scripts carry over.

## Exit codes

The command exits with 0 when every file was written. Otherwise it exits with a non-zero code and
says why on standard error: a lint error in a composition (with its file and line), a missing
font, a page that never said it was ready (naming the element it waited for), or a batch row that
failed (the other rows are still rendered).

## Related

- [Compositions](/desktop/record-and-edit/compositions)
- [Variables, templates and batch export](/desktop/record-and-edit/variables-and-batch)
- [Authoring compositions](/developers/formats/compositions)
