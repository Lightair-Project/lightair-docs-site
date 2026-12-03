---
title: Editor basics
description: Open recordings and takes in Lightair's Editor, find your way around its panels and layouts, and set up projects, canvases and proxies.
inShort:
  - "Click **Editor** at the top of the window, or <kbd>mac Ctrl+3</kbd> on a Mac and <kbd>win Alt+3</kbd> on Windows."
  - "In the Library, right-click a recording or take and choose **Open in Editor**. It's added to the open project, or a new one."
  - "The Editor is made of panels you can tab, move, close or float, in three ready layouts."
  - "Projects save as you work. **Export…** in the title bar makes the finished video."
where:
  - "Editor"
  - "View › Editor"
  - "Settings › Editor"
sidebar:
  order: 5
---

The Editor is the third of Lightair's places, beside **Library** and **Live**. It edits your
recordings, Studio takes, clips and any video, sound or picture you import, on a multi-track
timeline.

## Open something to edit

- **From the Library:** right-click an item and choose **Open in Editor**. With several picked,
  use **Open in Editor** in the bar at the top. Each is added at the end of the open project; if
  no project is open, a new one called **Untitled** is made.
- **One part of a take:** in the Library, expand **What's inside** on the take and click **Use in
  the Editor** beside the part.
- **From the Editor's Media panel:** drag an item onto the timeline. **Import files…** (the **+**
  in the panel's header) brings in files from anywhere on your computer.

The Editor shows the open workspace's projects. Its title bar names the project; click the name
for every project in the workspace, **New Project…**, **Rename…** and **Delete Project**.
Deleting a project keeps its media in the Library.

Projects are saved as they change: the title bar says **Saved**. A project made by a newer
version of Lightair opens **Read-only**.

## The panels

| Panel | What it's for |
|---|---|
| **Media** | The workspace's Library items (**This workspace**) and files imported into the project (**Imported**). Filter by **All**, **Takes**, **Video**, **Sound** and **Pictures**, search, and sort into bins and tags. An opened take lists its **Parts**, with **Add all**. |
| **Looks** | What you can put on the timeline: **Effects**, **Transitions**, **Filters**, **Text**, **Shapes** and **Sound**. Click to add at the playhead, or drag onto a track. |
| **Canvas** | The player, with a tab per canvas. |
| **Inspector** | The picked clip's settings, in tabs (**Video**, **Audio**, **Speed**, **Animation**, **Adjust**, **Compose**, **Effects**, **Transition**, and **Screen** for a take). With nothing picked, the canvas's settings. |
| **History** | Every change since the project opened, by name. Click one to go back (or forward) to it. |
| **Timeline** | The tracks and clips of the canvas shown. Its tab names the canvas: **Timeline · Landscape**. |
| **Mixer** | A strip per track with sound, and the master. |
| **Words** | The picked clip's speech as text, to cut by. See [Captions and transcript](/desktop/record-and-edit/captions-and-transcript). |
| **Markers** | The project's markers, with their names and colours. |
| **Captions** | Captions made from the project's sound. |
| **Exports** | Exports running and finished. |
| **Angles** | The angles of a multicam clip, to cut between. |

Drag a panel's tab to move it, put it beside another, or pull it out into a window of its own.
The Canvas panel's header has **In a window of its own**.

### Layouts

The Editor has three layouts:

| Layout | Keys | What it shows |
|---|---|---|
| **Edit** | <kbd>Mod+Alt+1</kbd> | Media and Looks, Canvas, Inspector and History on top; Timeline, Mixer, Words and Markers below, full width. |
| **Audio** | <kbd>Mod+Alt+2</kbd> | Timeline, Words and Markers beside a smaller Canvas; Mixer and Inspector below. |
| **Canvas and timeline** | <kbd>Mod+Alt+3</kbd> | The Canvas and the Timeline only. |

On a Mac, the **Window** menu lists every Editor panel (check one to show it), the three layouts,
**Canvas on Another Display** and **Reset Layout**. On Windows, the layouts are in the command
palette (<kbd>Mod+K</kbd>) as **Layout: Edit** and so on, with **Reset layout**.

### Menus and the command palette

While the Editor shows, a Mac's menu bar gains **Clip**, **Timeline** and **Playback** menus with
every Editor command and its keys. Everywhere, the command palette (<kbd>Mod+K</kbd>) lists them as
**Editor: Split at the Playhead** and so on, and **Editor: open** followed by each project's name.

To change an Editor command's keys, go to **Settings › Shortcuts**.

## Canvases

A project can have several canvases: a landscape cut and a vertical one of the same material,
say. They share the project's media, and each has its own timeline, size, frame rate and export
settings.

- The Canvas panel has a tab per canvas. Click one to show it and its timeline.
- **+** (**New canvas**) makes an empty canvas: **Landscape** 1920×1080, **Vertical** 1080×1920,
  **Square** 1080×1080 or **Portrait** 1080×1350.
- Under **Copy … to** in the same menu, the canvas shown is copied to a new size with its
  pictures refitted. After that, the two are edited apart.
- Right-click a canvas's tab to **Rename…**, **Duplicate** or **Delete Canvas**. A project always
  keeps one.

With nothing picked, the Inspector shows the canvas's settings:

- Its size and frame rate.
- **Behind the pictures**: **None**, **Black**, **White**, **The picture, blurred**, or a
  backdrop. It fills what the clips don't cover.
- **Export**: the export preset this canvas starts with.
- **Safe areas**: **None**, **Broadcast** or **Social apps**, guides drawn over the player.

## Proxies

Large videos can be edited through smaller copies, so playback stays smooth. With proxies on,
videos larger than 1080p get a smaller copy while you edit; the export always reads the originals.
Turn proxies on or off for a project in the Inspector with nothing picked (**Proxies**), and for
new projects in **Settings › Editor**.

## Settings › Editor

| Setting | What it sets |
|---|---|
| **Canvas** | A new project's size: **Landscape**, **Vertical**, **Square**, **Portrait** or **4K**. |
| **Frame rate** | A new project's rate: 24, 25, 30, 50 or 60 fps. |
| **Proxies** | Whether new projects use proxies. |
| **Preset** | The export preset new projects start with (**Standard** by default). |
| **Folder** | Where exports go; **The recordings folder** unless you change it. |

## From the command line

```sh
lightair call editor.projects.new '{"name": "Highlights", "size": "vertical"}'
```

See [editor.projects.new](/developers/remote-api/editor.projects.new).

## Related

- [Edit on the timeline](/desktop/record-and-edit/editor-timeline)
- [Captions and transcript](/desktop/record-and-edit/captions-and-transcript)
- [Export a video](/desktop/record-and-edit/export)
