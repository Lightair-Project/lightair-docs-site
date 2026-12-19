---
title: Variables, templates and batch export
description: Give an Editor project variables for its words, colours and media, save it as a template, and export one video per row of a spreadsheet.
inShort:
  - "A variable is a named value, such as a guest's name or a logo, that fills text, colours, numbers, media or a composition's own fields."
  - "Declare and change variables in the **Variables** panel; a new value redraws the canvas at once."
  - "Save a project as a template to start new ones from it."
  - "**Export… › Batch** takes a CSV or JSON file and exports one video per row."
where:
  - "Editor › Variables"
  - "Editor › Export… › Batch"
  - "New Project… › My templates"
sidebar:
  order: 10
---

Variables turn one project into many videos: an episode card with a new title each week, a lower
third for every guest, the same promo in ten languages.

## Add a variable

1. Open the **Variables** panel.
2. Click **+** and give the variable a name, a label and a kind.
3. Set its default value.

| Kind | Holds |
|---|---|
| **Text** | Words |
| **Number** | A number |
| **Colour** | A colour |
| **Media** | A video, sound or picture: a file or one of the project's media |
| **On/off** | A switch |
| **Choice** | One of a list you give |

The panel lists every variable with its value now and the clips that use it. Change a value and
the canvas is drawn again with it.

## Use a variable

- **In a text clip's words:** write the variable's name between double braces:
  `Episode {{ number }}: {{ title }}`. Filters change it on the way: `{{ title | upper }}`.
  These are the same templates as Lightair's automations use.
- **For a setting:** in the inspector, bind a setting that can be keyed (a font size, a colour, a
  position, the scale, the opacity, an effect's setting) to a variable.
- **For a clip's media:** bind the clip's media to a **Media** variable to swap the footage or
  the logo.
- **For a composition's own fields:** bind a [composition](/desktop/record-and-edit/compositions)'s
  variable to a project variable, or give it a fixed value.

## Preview a row

**Preview with Row…** in the Variables panel fills the panel from one row of a batch file, so you
can check how the longest name or the brightest colour looks before exporting.

## Templates

A template is a project kept in **My templates** to start new ones from.

- **Save as Template…** in the project menu (click the project's name in the title bar) saves
  the open project as one.
- **New Project…** lists **My templates**. Opening a template makes a copy; the template itself
  doesn't change.

## Export one video per row

1. Click **Export…** and open the **Batch** tab.
2. Choose a CSV or JSON file. A CSV's first row names its columns; a JSON file is a list of
   objects.
3. Match each column to a variable. Columns named like a variable are matched already.
4. Set the file-name pattern, with variables in braces: `{{ title }}.mp4`.
5. Pick the format and the other settings as for any [export](/desktop/record-and-edit/export),
   and click **Export**.

Every row goes into the export queue. A row that fails says why in the **Exports** panel, and
the rest go on.

The same works without a window: `lightair render project.json --batch rows.csv --name
"{{title}}.mp4"`. See [The `lightair render` command](/desktop/reference/render-command).

## Related

- [Compositions](/desktop/record-and-edit/compositions)
- [Export a video](/desktop/record-and-edit/export)
- [The `lightair render` command](/desktop/reference/render-command)
