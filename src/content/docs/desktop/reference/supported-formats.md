---
title: Supported video and sound formats
description: Which video, sound and picture files Lightair opens on a Mac and on Windows, what it exports, and what it says about a file it can't read.
inShort:
  - "Lightair opens MP4, MOV, MKV, WebM, Ogg and transport-stream video, and the usual sound and picture files, on a Mac and on Windows. Nothing to install."
  - "AVI, Windows Media, Flash video and MPEG program stream files don't open. Lightair says so and tells you to convert them to MP4 or MOV."
  - "On Windows, Lightair decodes video on the graphics card itself. There are no Store extensions to add."
  - "Exports include MP4 (H.264, HEVC, AV1), ProRes on a Mac, WebM, GIF, and a lossless archive. DNxHR and MP3 are gone."
where:
  - "Editor › Export…"
  - "Object › Add Video…"
  - "Settings › Recording › Video › Hardware encoder"
sidebar:
  order: 4
---

Lightair reads and writes video with its own code and the graphics card's. There's nothing else
to install: no codec packs, no converters, no Windows Store extensions.

## Files Lightair opens

These open in the Editor, in the Library's player, and as media sources, stingers and soundboard
pads.

| Kind | Files | Notes |
|---|---|---|
| **Video** | `.mp4`, `.m4v`, `.mov`, `.mkv`, `.webm`, `.ts` (and `.m2ts`) | MKV and WebM play on a Mac as well as on Windows. |
| **Sound** | `.wav`, `.aiff`, `.caf`, `.mp3`, `.flac`, `.m4a`, `.aac`, `.ogg`, `.opus` | |
| **Pictures** | `.png`, `.jpg`, `.gif`, `.webp`, `.bmp`, `.tiff`, `.heic`, `.avif` | GIF and WebP can be animated. |
| **From the web** | `http://` and `https://` links to a file, and HLS (`.m3u8`) streams | In a media source's **Input**. |

### What's inside the files

| Video | On a Mac | On Windows |
|---|---|---|
| **H.264** | Yes | Yes |
| **HEVC (H.265)**, 8 and 10-bit | Yes, with transparency too | Yes, on a graphics card that decodes HEVC (Intel 6th generation and later, NVIDIA GTX 900 series and later, AMD Radeon R9 Fury and later) |
| **ProRes** 422 and 4444 | Yes | Yes: Lightair decodes it itself, so it can be slower than on a Mac |
| **VP9**, with transparency | Yes | Yes |
| **AV1** | Yes. Hardware on a Mac with an M3 or later chip, software on others | Yes. On the graphics card where it has AV1 (GeForce RTX 30 or later, Radeon RX 6000 or later, Intel Arc and Xe), software on others |
| **MPEG-2**, **Motion JPEG** | Yes | Yes |

| Sound | |
|---|---|
| **AAC** (including HE-AAC), **MP3**, **FLAC**, **Vorbis**, **Opus**, **ALAC**, **PCM** | Yes, on both |
| **AC-3, E-AC-3** | On a Mac. On Windows where Windows itself plays them |

Files with a changing frame rate, a turned picture (a phone video) or a colour setting (BT.709,
BT.2020, HDR) open as they were made.

### Files Lightair doesn't read

| Files | What to do |
|---|---|
| **AVI** (`.avi`) | Export it as MP4 from the app that made it. |
| **Windows Media** (`.wmv`, `.asf`) | Convert it to MP4 (H.264) or MOV (ProRes) first. |
| **Flash video** (`.flv`) | Convert it to MP4 (H.264) or MOV (ProRes) first. |
| **MPEG program streams** (`.mpg`, `.vob`) | Convert it to MP4 (H.264) or MOV (ProRes) first. |
| Video with a codec Lightair has no decoder for | The message names the codec. Convert it to MP4 (H.264) or MOV (ProRes) first. |
| **HEVC on a Windows PC whose graphics card can't decode it** (older cards) | Convert it to H.264 first. |

Use any converter you like; Lightair doesn't include one.

## When a file can't be read

Lightair says so instead of dropping the file quietly.

- **Adding files to the Editor:** a note over the media panel says **1 file wasn't added** (or
  **3 files weren't added**), with a row for each file: its name and one line of why, for example
  **AVI files can't be read.** or **This computer's graphics can't decode HEVC video.** Hover **ⓘ**
  for what to do. **×** closes the note; the next import replaces it.
- **A clip in a project whose file can't be read** (a project opened on another computer, or a
  file that was replaced) is hatched in red with a warning sign. The player says **Can't read**
  and the file's name, and the Inspector gives the reason with **Replace file…**, which points the
  clip at another file without moving it on the timeline. An export won't start while such a clip
  is in the range, and says which one.
- **A media source in Studio** gets a warning sign on its layer row, and a dashed outline marked
  **Can't read** and the file's name on the editing canvas only. The program output, recordings
  and streams show nothing for it. The Inspector's **File** field gives the reason and what to do.
- A file that is damaged but still plays in part says **This file is damaged; showing what could
  be read.**

## Windows needs no extensions

Lightair decodes H.264, HEVC, VP9, AV1 and MPEG-2 on your graphics card by itself, so you don't
need Microsoft's **HEVC Video Extensions**, **VP9 Video Extensions**, **AV1 Video Extension** or
**MPEG-2 Video Extension** from the Microsoft Store, and Windows "N" editions work the same.
If your card is too old to decode a codec, Lightair says so (see the table above) rather than
sending you to the Store. AV1 and VP9 still play in software on older cards.

On a Windows "N" edition without Microsoft's Media Feature Pack, Lightair decodes AAC itself but
can't write AAC. An export that needs it says so and offers Opus or FLAC.

## Export formats

Choose them in the Editor's **Export…** panel; see [Export a video](/desktop/record-and-edit/export).

| Format | Mac | Windows |
|---|---|---|
| **MP4 · H.264** (Standard, YouTube, Social) | Yes | Yes |
| **MP4 · HEVC**, smaller file | Yes | On a graphics card with an HEVC encoder |
| **MP4 · AV1**, smallest file | Yes, made in software (no Mac has an AV1 encoder) | On a card with an AV1 encoder (GeForce RTX 40 or later, Radeon RX 7000 or later, Intel Arc); in software on others |
| **MOV · ProRes 422 HQ** and **ProRes 4444** (transparent) | Yes | Not offered. Lightair reads ProRes on Windows but doesn't write it |
| **MOV · HEVC** (transparent) | Yes | Not offered |
| **WebM · VP9**, and **VP9 transparent** | Yes | Yes |
| **MKV · lossless (archive)**: FFV1 video, FLAC sound | Yes | Yes |
| **GIF**, **PNG frames** | Yes | Yes |
| **WAV**, **FLAC**, **M4A · AAC** (sound only) | Yes | Yes (AAC: see above) |

**DNxHR** and **MP3** aren't offered. For Avid, use ProRes on a Mac, or export an H.264 or HEVC
file; for sound, use M4A (podcast hosts take it), FLAC or WAV. An old project that was saved with
one of them opens with ProRes 422 HQ or M4A in its place.

Every export is tagged with its colours (BT.709), and 10-bit formats are written as real 10-bit.

## Hardware encoders on Windows

Recording, streaming and the Editor's export use the graphics card's own encoder: **NVENC** on
NVIDIA, **AMF** on AMD and **Intel Quick Sync (oneVPL)** on Intel, for H.264, HEVC and, on newer
cards, AV1. They come with the graphics driver, so there's nothing to install; an older driver
makes Lightair use Media Foundation instead.

**Settings › Recording › Video › Hardware encoder** chooses:

- **Graphics card's own** (the default): the card's own interface, with the most control over
  quality.
- **Media Foundation**: Windows' own hardware encoders. Choose it if the card's own encoder gives
  trouble.

The choice takes effect at once and applies to recordings, streams and exports. A Mac has one
hardware encoder, VideoToolbox, and no setting.

## On a phone or tablet

See [Formats on iPhone, iPad and Android](/mobile/editor/supported-formats).

## Related

- [File formats](/desktop/reference/file-formats)
- [Export a video](/desktop/record-and-edit/export)
- [System requirements](/desktop/reference/system-requirements)
