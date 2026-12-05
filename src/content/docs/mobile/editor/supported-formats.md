---
title: Formats on iPhone, iPad and Android
description: Which video, sound and picture files Lightair Editor opens on iPhone, iPad and Android, and what it exports.
inShort:
  - "On iPhone and iPad, Lightair Editor opens MP4, MOV, MKV and WebM video, and sound and picture files, from Photos or Files."
  - "On Android it opens what the phone itself can play."
  - "Pick MKV and WebM files from **Files**. VP9 video needs iOS 26.2 or later."
  - "It exports MP4 in H.264 or HEVC, on both."
where:
  - "New project › Files"
  - "Edit › Export"
sidebar:
  order: 6
---

## iPhone and iPad

Lightair Editor reads files with the same reader as Lightair on a computer, so a clip frames,
scrubs and plays the same way on both. It uses the phone's own video decoders where it can.

| Kind | Files |
|---|---|
| **Video** | `.mp4`, `.m4v`, `.mov`, `.mkv`, `.webm`, `.ts` |
| **Sound** | `.wav`, `.aiff`, `.caf`, `.mp3`, `.flac`, `.m4a`, `.aac`, `.ogg`, `.opus` |
| **Pictures** | The ones Photos and Files give it: `.jpg`, `.png`, `.heic`, `.gif` and more |

- **H.264, HEVC** (10-bit kept), **ProRes** and **Motion JPEG** play with the phone's hardware or
  system decoders, **AV1** in software.
- **VP9** (common in WebM) plays from **iOS 26.2**. On earlier iOS versions a VP9 clip shows black.
  Convert it to H.264 first, or open the project on a computer.
- **MKV and WebM** show up in **Files**. Pick them there; they aren't in Photos.
- Files from the web aren't read directly: download them first.
- **AVI, Windows Media, Flash video and MPEG program stream** files don't open. Convert them to
  MP4 first.

## Android

Lightair Editor on Android plays what the phone's own decoders play. That's MP4 and most video the
phone itself records or can play in its gallery; which codecs work (HEVC and AV1 especially)
depends on the phone. It exports H.264 MP4.

## What it exports

See [Export and share](/mobile/editor/export): **Standard** (H.264 MP4), **Smaller file** (HEVC on
iPhone and iPad), and custom size, frame rate and bitrate. The desktop's formats such as ProRes,
WebM and the lossless archive are exports from [Lightair on a computer](/desktop/reference/supported-formats).

## Related

- [Make your first project](/mobile/editor/first-project)
- [Export and share](/mobile/editor/export)
- [Formats on a computer](/desktop/reference/supported-formats)
