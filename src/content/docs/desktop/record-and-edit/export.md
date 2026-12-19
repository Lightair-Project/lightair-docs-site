---
title: Export a video
description: Export an Editor project to MP4 or another format, bring its sound to a loudness target, export every canvas at once, and follow exports in the Exports panel.
inShort:
  - "Click **Export…** in the Editor's title bar, check the name and format, and click **Export**."
  - "The default format is **MP4 · H.264**. HEVC, AV1, ProRes (Mac), WebM, GIF, PNG frames, a lossless archive and sound-only files are there too."
  - "Set **Loudness** to **Streaming (−14 LUFS)** or **Podcast (−16 LUFS)** to bring the sound to that level."
  - "Finished exports land in the Library beside what they came from."
where:
  - "Editor › Export…"
  - "Editor › Exports"
  - "Settings › Editor › Export"
sidebar:
  order: 8
---

## Export the canvas

1. In the Editor, click **Export…** at the top right. (Also in the **Clip** menu on a Mac, or
   **+** in the **Exports** panel.)
2. Type a name. The file's extension is shown beside it.
3. Check where it goes: the folder is under the name. **Change…** picks another.
4. Choose a **Format**, and change any of the other settings below.
5. Click **Export**.

A bar shows the progress and the time left; **Stop** cancels, keeping nothing. When it's done,
the panel says **Exported**, with **Open** and **Show in Finder**. The export also appears in the
[Library](/desktop/record-and-edit/library) as an **Export**, in the same workspace.

You can close the panel while it works and carry on editing: the title bar's button shows
**Exporting** with the percentage, and the **Exports** panel follows it.

## Format

| Format | For |
|---|---|
| **MP4 · H.264** | Plays and uploads anywhere. The default. |
| **MP4 · H.264, high bitrate (YouTube)** | A high bitrate for YouTube's own encode. |
| **MP4 · HEVC, smaller file** | About half the size of H.264 for the same look. |
| **MP4 · AV1, smallest file (slower to make)** | The smallest file for the web and YouTube. Quickest on a graphics card that encodes AV1; otherwise made on the processor. |
| **MOV · ProRes 422 HQ (for editing)** | Editing in another app. Not offered on Windows. |
| **WebM · VP9 (for the web)** | The web. |
| **MKV · lossless (archive)** | Every pixel kept (FFV1 video, FLAC sound); big files. |
| **MOV · ProRes 4444 (transparent)** | Keeps transparency, for compositing. Not offered on Windows. |
| **MOV · HEVC (transparent, Mac)** | Keeps transparency in a small file. Mac only. |
| **WebM · VP9 (transparent)** | Keeps transparency, for browsers and overlays. |
| **GIF (animated)** | No sound. |
| **PNG frames** | Every frame as a PNG image, in a folder. |
| **WAV (sound only)** | The sound alone, uncompressed. |
| **FLAC (sound only)** | The sound alone, compressed without loss. |
| **M4A · AAC (podcast, sound only)** | The sound alone, small. Podcast hosts take it. |

Which formats a computer offers depends on it: ProRes is Mac only, HEVC needs an encoder in the graphics card on Windows, and AV1 is quicker with one. See [Supported video and sound formats](/desktop/reference/supported-formats).

For the formats that keep transparency, **Background** chooses **Black** or **Transparent**: what
no clip covers is see-through.

## Size, rate and quality

- **Resolution**: the canvas's own size, a common size (from 720p to 4K, vertical, square,
  portrait and ultrawide), or **Custom…** to type one. If its shape differs from the canvas's,
  the picture is fitted inside with bars, and the panel says so.
- **Frame rate**: the canvas's, or 23.976, 24, 25, 29.97, 30, 50, 59.94 or 60 fps.
- **Quality**: **Smaller**, **Balanced**, **High** or **Maximum**, for codecs that offer a choice.

## Loudness

**Loudness** measures the export's sound and brings it to a target, so it plays at the level the
platform expects:

- **Off**: as mixed.
- **Streaming (−14 LUFS)**: what YouTube, Spotify, Twitch and most streaming platforms play at.
- **Podcast (−16 LUFS)**: podcasts and spoken word.

Beside it, the panel shows how loud the canvas is now, for example **now −19.3 LUFS**.

## Several canvases

When the project has more than one canvas, **Canvas** chooses the one shown or **All … canvases**
(for example **All 2 canvases**). Each canvas is exported whole, a file each, with its own size.

## Advanced

**Advanced** is folded, with a summary of what's in it. Unfold it for:

- **File type**, **Video codec**, **Profile** and **Colour**.
- **Encoder**: **Hardware (faster)** or **Software (smaller files)**, where both exist. On Windows the hardware encoder is the graphics card's own (NVENC, AMF or Intel Quick Sync) unless **Settings › Recording › Video › Hardware encoder** says **Media Foundation**.
- **By quality** or **Fixed bitrate**, with the bitrate in Mbps.
- **Audio**: the codec and its bitrate, **Stereo** or **Mono**, or **No sound**.
- **Subtitles**, when the canvas has captions: see
  [Captions and transcript](/desktop/record-and-edit/captions-and-transcript#captions-in-the-export).
- **Range**: **Whole canvas**, **From the playhead**, **Between the markers** (with two markers
  or more) or **Between in and out** (once you've set a mark). The times are shown beside it.

## The Exports panel

The **Exports** panel lists the export running, with its progress, and those finished in this
session, newest first: **Show** reveals a file, and a stopped one says why. **+** opens the export
panel.

On a Mac, show it from the **Window** menu if it isn't in your layout.

## Defaults

In **Settings › Editor**, under **Export**:

- **Preset**: the settings new projects start with. **Standard** is H.264 MP4. Others include
  **YouTube** and **Social (vertical)** (1080×1920 for Reels, TikTok and Shorts), both at
  −14 LUFS, and **Podcast** (the sound alone, AAC in M4A at −16 LUFS).
- **Folder**: where exports go. **The recordings folder** unless you change it.

Each canvas can also start from its own preset: with nothing picked, the Inspector's **Export**.

## From the command line

```sh
lightair call editor.export.start '{"loudness": "streaming"}'
lightair call editor.export.status
```

See [editor.export.start](/developers/remote-api/editor.export.start).

## Export one video per row

The **Batch** tab of **Export…** exports one video for each row of a CSV or JSON file, filling the
project's variables from it. See [Variables, templates and batch export](/desktop/record-and-edit/variables-and-batch).

## Related

- [Supported video and sound formats](/desktop/reference/supported-formats)
- [Editor basics](/desktop/record-and-edit/editor-basics)
- [Captions and transcript](/desktop/record-and-edit/captions-and-transcript)
- [The Library](/desktop/record-and-edit/library)
