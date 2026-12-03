---
title: The Go Live review
description: Before a stream starts, Lightair lists the destinations it will start and checks keys, the encoder, rendering, upload, microphones and disk space.
inShort:
  - "Clicking **Go live** opens a review sheet: the destinations to start, then checks in plain words."
  - "A red check (no destination on, a missing stream key, no encoder) disables **Go live** until it's fixed. Amber ones are warnings."
  - "Tick **Also start recording** to record the show too. Turn the sheet off in **Settings › General**."
where:
  - "Title bar › Go live"
  - "Record › Go Live…"
  - "Settings › General › Going live"
sidebar:
  order: 4
  label: Go Live review
---

## Go live

1. Click **Go live** in the title bar, or choose **Record › Go Live…**. The **Go live** sheet
   opens.
2. Under **Destinations**, tick the ones to start. Each shows the canvas it sends.
3. Read the **Checks**. Fix anything marked red.
4. Tick **Also start recording** if you want a recording of the show as well. It's shown only
   while you aren't recording yet.
5. Click **Go live**.

The destinations then start in the order of the Outputs list (see
[Stream to several platforms at once](/desktop/go-live/several-platforms)). **Cancel**, or a
click outside the sheet, closes it without going live.

**Go live** is greyed out when there's no destination yet: its tip says **Add a destination in
Outputs first**.

## The checks

Problems come first. A red check stops you going live; an amber one is a warning you can go
past.

| Check | Shown when |
|---|---|
| **No destination on** (red) | Every destination is unticked. |
| ***name* has no stream key** (red) | A ticked destination has no pasted key and doesn't take its key from your account. Add it in Outputs. |
| **Encoder ready** / **No video encoder** (red) | Whether a video encoder is available, and which. |
| **Rendering keeps up** / **Rendering is falling behind** | Whether the canvas renders at its frame rate. Behind, it shows the rate it manages, such as "50 of 60 fps": close heavy apps or lower the canvas size. |
| **About *n* Mbps upload** | An estimate of the upload all included destinations need, with how many destinations and encoders. Identical destinations share an encoder. |
| ***Microphone* sounds right** / **is silent** / **is clipping** | One for each microphone track, from its last few seconds. Silent means nothing above −50 dB: is it muted or unplugged? Clipping means peaks hit 0 dB: turn its input gain down a little. |
| **Disk space** / **Low disk space** | Only with **Also start recording** ticked: the space free where recordings go. Under 5 GB is low. |

Ticking a destination in the sheet is the same as its switch in Outputs: it stays included or
skipped afterwards.

## Skip the review

Turn off **Settings › General › Going live › Review before going live**. **Go live** then starts
the included destinations at once, without the sheet.

The same group has **Start every destination together** (start them all at the same moment
rather than one at a time) and **Ask before ending a stream** (ending takes a second click on the
**Live** button).

## From the command line

`lightair call stream.start` starts every included destination, without the review sheet. See
[stream.start](/developers/remote-api/stream.start).

## Related

- [Destinations](/desktop/go-live/destinations)
- [Stream to several platforms at once](/desktop/go-live/several-platforms)
- [The mixer](/desktop/audio/mixer)
