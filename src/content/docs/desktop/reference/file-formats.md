---
title: File formats
description: The files you meet in Lightair Desktop, from .lightair workspaces and .lightair-take folders to packages, widgets, avatars, shaders, LUTs and recordings.
inShort:
  - "A show is a `.lightair` workspace folder. A Studio take is a `.lightair-take` folder. Both are plain files you can copy."
  - "Packages travel as `.airpkg` files; a single widget can come as a `.lwidget`. Drop either on Lightair, or use **File › Install Package…**."
  - "Avatars are VRM (`.vrm`, `.glb`), Live2D (`.model3.json`), Inochi2D (`.inp`, `.inx`) or PNGtuber (`.lairava`) files."
  - "Recordings are MP4, MOV or MKV, in `~/Movies/Lightair` on a Mac and the Videos folder's `Lightair` on Windows unless you choose another folder."
where:
  - "File › Open Workspace…"
  - "File › Install Package…"
  - "Settings › About › Where things are"
sidebar:
  order: 3
---

| File | What it is | Where you meet it |
|---|---|---|
| `.lightair` | A workspace: one show | **File › New Workspace…**, **File › Open Workspace…** |
| `.lightair-take` | A Studio take | The recordings folder, the Library |
| `.mp4`, `.mov`, `.mkv` | Recordings, clips and exports | The recordings folder, the Library |
| `.wav` | Separate audio tracks | Beside a recording, or in a take |
| `.airpkg` | A package | **File › Install Package…**, **File › Export as Package…** |
| `.lwidget` | A single widget | **File › Install Package…** |
| `.vrm`, `.glb` | A 3D avatar | Avatars, Assets |
| `.model3.json` | A Live2D avatar | Avatars, Assets |
| `.inp`, `.inx` | An Inochi2D avatar | Avatars, Assets |
| `.lairava` | A PNGtuber avatar | The PNGtuber editor, Avatars |
| `.wgsl` | A custom shader | The **Custom shader** effect |
| `.cube`, `.png` | A colour lookup table | The **LUT** effect |

## Workspaces (.lightair)

A workspace is one show: its canvases, scenes, sources, audio, outputs and the packages it uses. On
disk it's a folder whose name ends in `.lightair`, full of plain JSON files. Lightair saves every
change as you make it; there's no Save command.

New workspaces go in the **Workspaces** folder: `~/Library/Application Support/Lightair/Workspaces/`
on a Mac, `%APPDATA%\Lightair\Workspaces\` on Windows. **File › Open Workspace…** opens one from
anywhere. **Settings › About** shows the open workspace's folder.

Stream keys and passwords are never in the workspace: they stay in the Keychain (Windows
Credential Manager). To move a show to another computer with everything it needs, use **File ›
Export Workspace with Packages…**.

The files inside are described in [Workspace folder](/developers/formats/workspace).

## Recordings

Recordings, clips and Editor exports go to the recordings folder: `~/Movies/Lightair` on a Mac and
the Videos folder's `Lightair` on Windows, unless **Settings › Recording** names another. Editor
exports can go elsewhere (**Settings › Editor › Folder**).

| Type | Good for |
|---|---|
| **MP4** | Plays everywhere. Crash-safe while recording, a normal MP4 after. |
| **MOV** | Editing apps. ProRes is recorded in MOV. |
| **MKV** | Survives a crash; keeps no markers. |

With **Each track to its own file** on, each mixer track is also written as a WAV file beside the
video, lined up to the sample. **Audio only** writes only the WAV files and the mix.

**File › Add Existing Recordings…** brings video files from elsewhere into the Library. Which video, sound and picture files Lightair opens, and which it can't, is listed in [Supported video and sound formats](/desktop/reference/supported-formats). See
[Record](/desktop/record-and-edit/record) and [Library](/desktop/record-and-edit/library).

## Studio takes (.lightair-take)

A Studio take is a folder ending in `.lightair-take`, in the recordings folder, named for when it
started: `Studio take 2026-12-04 10.32.05.lightair-take`, for example. It holds each screen and
camera as its own MP4, each recorded track as a WAV, the pointer and keys, the scene as it was, and
the Editor's changes. Keep the folder whole: the Editor needs everything in it.

See [Studio takes](/desktop/record-and-edit/studio-takes), and
[Studio take format](/developers/formats/studio-take) for the files inside.

## Packages (.airpkg) and widgets (.lwidget)

A **package** bundles scenes, overlays, widgets, effects, sounds and other content to share. It
travels as one `.airpkg` file. To install one, drag it onto Lightair's window or choose **File ›
Install Package…**; Lightair shows what's in it and what it may do first.

**File › Export as Package…** writes the selected objects or a scene as an `.airpkg`.

A **`.lwidget`** file is a single widget: its page, style, script and fields with a small
manifest. It installs as a package of one widget.

See [Packages](/desktop/chat-and-widgets/packages) and, for makers,
[Packages](/developers/extend/packages) and [Widgets](/developers/extend/widgets).

## Avatars

| Kind | Files |
|---|---|
| **VRM** | `.vrm`, or a `.glb` with VRM data |
| **Live2D** | The model's `.model3.json`, or the folder that holds it |
| **Inochi2D** | `.inp` or `.inx` |
| **PNGtuber** | `.lairava`, made in Lightair's PNGtuber editor |

A `.lairava` file is a ZIP of the layers' pictures and a description of when each shows. See
[Avatars](/desktop/build-your-show/avatars), [PNGtuber](/desktop/build-your-show/pngtuber) and
[PNGtuber format](/developers/formats/pngtuber).

## Shaders (.wgsl) and LUTs (.cube)

- The **Custom shader** effect runs a WGSL shader from a `.wgsl` file you choose as its **Shader
  file**. See [Shaders](/developers/extend/shaders).
- The **LUT** effect grades colour with a lookup table: a `.cube` file, or a `.png` LUT image,
  chosen as its **LUT file**.

See [Effects](/desktop/build-your-show/effects).

## Other files

- **OBS scene collections** (OBS's `.json` files) are read by **File › Import OBS Scenes…**. See
  [Coming from OBS](/desktop/get-started/coming-from-obs).
- **`Lightair.streamDeckPlugin`** is Lightair's Stream Deck plugin, inside the app. **Settings ›
  Remote API › Install plugin** opens it. See [Stream Deck](/desktop/control-and-automate/stream-deck).
- **Preferences** are kept in `preferences.json` in Lightair's data folder
  (`~/Library/Application Support/Lightair` on a Mac, `%APPDATA%\Lightair` on Windows).
  **Settings › About** shows the folder.

## Related

- [Supported video and sound formats](/desktop/reference/supported-formats)
- [Settings](/desktop/reference/settings)
- [Library](/desktop/record-and-edit/library)
- [Workspace folder](/developers/formats/workspace)
