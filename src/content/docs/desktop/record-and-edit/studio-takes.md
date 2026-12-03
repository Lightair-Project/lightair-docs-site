---
title: Studio takes
description: Record each screen and camera at full size with your pointer, clicks and keys, so the Editor can add zooms where you clicked.
inShort:
  - "Choose **Studio take** in the menu next to **Record**, then press it or <kbd>Mod+R</kbd>. A 3-second countdown runs first."
  - "A take records each screen and camera in the scene on air to its own file, each audio track to its own file, and your pointer, clicks and keys."
  - "Open the take in the Editor and it arrives with automatic zooms where you clicked and typed."
where:
  - "Record › Studio take"
  - "Object › Screen Recording Scenes"
sidebar:
  order: 2
---

A Studio take is a recording made for editing. Plain **Record** records the finished program as
one video; a take keeps the parts apart, so you can reframe, zoom and restyle them afterwards in
the [Editor](/desktop/record-and-edit/editor-basics).

## Record a take

1. Put a scene with your screen (and your camera, if you want it) on air.
2. Open the menu next to **Record** in the title bar and choose **Studio take**. The button now
   reads **Studio take** and stays that way until you switch back.
3. Click **Studio take**, or press <kbd>Mod+R</kbd>. A 3-second countdown appears over the
   window. Click again during the countdown to cancel.
4. Do what you want to record.
5. Click the button again to stop.

A card says **Studio take saved**. **Show** opens it in the [Library](/desktop/record-and-edit/library).

While a take records, the Outputs panel shows a **Studio take** row with its time, how many
videos it's recording and their size so far. To pause, use **Pause or Resume** in the **Record**
menu on a Mac, or **Pause or resume recording** in the command palette (<kbd>Mod+K</kbd>). You
can't start a take while a plain recording is running: stop the recording first.

**Settings › Shortcuts** can give **Start or stop a Studio take** a global shortcut that works
whichever app is in front.

## What a take records

- **Each screen** (display, window or app capture) and **each camera** in the scene on air, to
  its own MP4 file at its own full size. Screens are recorded as captured, without effects. The
  files are written so that a take cut short still keeps what was recorded.
- **Each audio track** of the mixer, to its own WAV file.
- **The pointer, clicks, scrolls and keys**, as data. Keys are logged as key codes, never as
  text.
- **The scene** as it was: where everything sat, and what the take doesn't record as video
  (images, text, colours), so the Editor can rebuild it.

### Pointer, clicks and keys

The pointer's position is always recorded. Clicks, scrolls and keys need more:

- **On a Mac**, they need the **Input Monitoring** permission. Without it, the take records the
  pointer only, and you add zooms by hand. See
  [Permissions](/desktop/get-started/permissions).
- **On Windows**, no permission is needed.

## The take's folder

A take is a folder named after the moment it started, ending in `.lightair-take`, in your
recordings folder (for example `Studio take 2026-11-12 10.32.05.lightair-take`). Inside:

| File | What it is |
|---|---|
| `screen.mp4`, `screen-2.mp4`… | Each screen |
| `camera.mp4`, `camera-2.mp4`… | Each camera |
| WAV files | Each audio track |
| `input.bin` | The pointer, clicks and keys |
| `take.json` | What the take holds: its videos and their sizes, its audio tracks, markers and pauses |

Leave the folder whole: the Editor reads it as one take. To give a take (with its edit) to
someone else or keep a copy, right-click it in the Library and choose **Export package…**.

## In the Editor

Open a take from the Library with **Open in Editor**. It arrives as one clip with its own look,
set in the Inspector's **Screen** tab:

- **Backdrop** behind the screen, and **Padding** around it (**None**, **Small**, **Medium**,
  **Large**).
- **Pointer**: **Pointer**, **Dot**, **Ring** or **Hidden**, in **Small**, **Medium** or
  **Large**. The pointer is drawn from the recorded data, so you can change it after recording.
- **Clicks**: **None**, **Circle** or **Ripple**, drawn where you clicked.
- **Zooms**: how many zooms are over the take. **Automatic zooms** makes them again from the
  recorded clicks and typing.

Automatic zooms start a little before a burst of clicks or typing, hold a little after it, and
look at where it happened, or follow the pointer when the activity is spread out across the
screen. They sit on the zoom track, where you can move, stretch, retarget or delete them: see
[Edit on the timeline](/desktop/record-and-edit/editor-timeline#the-zoom-track).

To use one part of a take on its own (only the camera, say), expand **What's inside** on its
Library card and click **Use in the Editor** beside the part.

## Screen recording scenes

For a quick start, Lightair can make four scenes for screen recording, on backdrops:
**Screen**, **Screen + camera**, **Split** and **Camera**. They use your workspace's screen
capture (a display capture is added if there's none) and its camera.

- On a Mac: **Object › Screen Recording Scenes**.
- Anywhere: the command palette (<kbd>Mod+K</kbd>), **Add screen recording scenes**.

## From the command line

```sh
lightair call takes.list '{"kind": "take"}'
```

See [takes.list](/developers/remote-api/takes.list).

## Related

- [Record your show](/desktop/record-and-edit/record)
- [Editor basics](/desktop/record-and-edit/editor-basics)
- [Edit on the timeline](/desktop/record-and-edit/editor-timeline)
