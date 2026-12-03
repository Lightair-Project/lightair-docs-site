---
title: Record your show
description: Record the program to MP4, MOV or MKV, pause and split while recording, add markers as chapters, and record every audio track to its own file.
inShort:
  - "Press **Record** in the title bar, or <kbd>Mod+R</kbd>. Press it again to stop."
  - "Each recording lands in the Library as soon as it finishes."
  - "Settings › Recording sets the file type, encoder, quality, size and multitrack audio."
  - "With several canvases, each canvas that's on records to its own file."
where:
  - "Record"
  - "Settings › Recording"
  - "Outputs › Recording"
sidebar:
  order: 1
---

**Record** records the program: the picture and sound your viewers would get, as one video file.
To record each screen and camera on its own for the Editor, record a
[Studio take](/desktop/record-and-edit/studio-takes) instead.

## Start and stop a recording

1. Open the menu next to **Record** in the title bar and check that **Record** is chosen, not
   **Studio take**.
2. Click **Record**, or press <kbd>Mod+R</kbd>.
3. Click it again to stop.

While it records, the button turns red and shows the time. Three small buttons grow in beside it:
**Pause recording**, **Add marker** and **Continue in a new file**.

On a Mac the same actions are in the **Record** menu: **Record or Stop**, **Pause or Resume**,
**Add Marker** and **Continue in a New File**. On Windows, use the command palette
(<kbd>Mod+K</kbd>) and type "recording".

You can also give recording a global shortcut that works whichever app is in front: in
**Settings › Shortcuts**, set one for **Start or stop recording**.

## Pause, mark and split

- **Pause recording** stops writing without ending the file. The time on the button shows ❚❚
  while paused. Click again to resume into the same file.
- **Add marker** (<kbd>Mod+M</kbd>) puts a marker at this moment, named **Marker 1**,
  **Marker 2** and so on. Markers are written into the file as chapters, so video players and
  editors can jump to them, and the Library shows how many an item has. Markers need an MP4 or
  MOV recording: MKV files don't keep them.
- **Continue in a new file** closes the current file and carries on in a new one with no gap.

To split long recordings automatically, set **New file every** in **Settings › Recording** to
15, 30 or 60 minutes (it's **Never** by default).

## Recording settings

Open them from the gear in the **Recording** section of the Outputs panel (**Recording
settings**), or in **Settings › Recording**. Changes made while recording apply the next time it
starts.

| Setting | Choices | What it does |
|---|---|---|
| **Folder** | **Choose…** | Where recordings go. By default `Movies/Lightair` in your home folder on a Mac, and a `Lightair` folder in Videos on Windows. |
| **File type** | **MP4**, **MOV**, **MKV** | MP4 (the default) is crash-safe while recording and a normal MP4 after. MOV is for editors and needed by ProRes. MKV survives a crash but keeps no markers. |
| **New file every** | **Never**, **15 min**, **30 min**, **60 min** | Splits long shows into parts without a gap. |
| **Encoder** | **H.264**, **HEVC**, **ProRes 422** | H.264 plays everywhere. HEVC is about half the size at the same quality. ProRes is for editing: big files, no quality loss, MOV only, and only on a Mac. Choices your computer can't encode are greyed out. |
| **Quality** | 2–150 Mbps, in steps of 2 | The video bitrate; 12 Mbps by default, about 90 MB a minute. Not shown for ProRes. |
| **Resolution** | **Canvas**, **1080p**, **720p**, **480p** | Smaller than the canvas is scaled down. |
| **Audio › Quality** | 128, 192, 256, 320 kbps | 192 kbps by default. |

Files are named with the date and time they started, for example
`Lightair 2026-11-12 10-00-00.mp4`. With several canvases recording, the canvas's name is added.

## Record each canvas

If your workspace has more than one canvas (a landscape one and a vertical one, say), **Record**
records every canvas that's switched on, each to its own file, at the same time.

- In the Outputs panel, each canvas has its own row under **Recording** with a switch. Turn one
  off to leave it out.
- The same switches are under **Canvases** in **Settings › Recording**.

See [Canvases](/desktop/build-your-show/canvases) to add one.

## Multitrack audio

Under **Multitrack audio** in **Settings › Recording**:

- **Each track to its own file** also records audio tracks as WAV files beside the video, lined
  up to the sample. Only the tracks marked **REC** in the Audio Mixer are recorded, or all of
  them when none is marked.
- **Audio only** records the track files and the program mix with no video: for podcasts and
  music.
- **Format**: **24-bit** (opens in every editor and DAW) or **32-bit float** (can't clip: for
  music).
- **Record**: **Before effects** (the clean sources), **After effects** (each track with its
  effects, at full level; the default) or **As mixed** (with faders and pan).
- **Mixes in the video file** adds up to five of your mixes as extra audio tracks inside the
  video, after the program. MOV and MKV keep them all.

Beside the WAV files, Lightair writes a `.multitrack.json` file that lists them and when they
started. See [Mixes and tracks](/desktop/audio/mixes-and-tracks) for setting up mixes.

## Watch the disk

Under the recordings in the Outputs panel, a bar shows the free space on the recording drive. It
turns orange when less than 10 GB is left while recording, and red under 2 GB. The folder button
beside **Recording** (**Show recordings**) opens the recordings folder.

## From the command line

```sh
lightair call record.start
lightair call record.marker
lightair call record.stop
```

See [record.start](/developers/remote-api/record.start).

## Related

- [Studio takes](/desktop/record-and-edit/studio-takes)
- [Replay buffer and clips](/desktop/record-and-edit/replay-and-clips)
- [The Library](/desktop/record-and-edit/library)
