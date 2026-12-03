---
title: Your first show
description: The starter show Lightair opens with, how to make its first scene your own, and how recording and going live work at a glance.
inShort:
  - "Lightair opens on a starter show, **My Show**, with three scenes and two tracks in the mixer. Change it rather than starting from nothing."
  - "Click a scene to put it on air. What's on the canvas is what viewers see."
  - "Add things to a scene with **+** in the **Hierarchy**. Record with **Record** (<kbd>Mod+R</kbd>)."
  - "To stream, add a destination in **Outputs**, then click **Go live**."
where:
  - "Window › Scenes"
  - "Window › Hierarchy"
  - "Window › Outputs"
sidebar:
  order: 2
---

## What the starter show holds

The first time you open Lightair, it opens a workspace called **My Show**. It has one canvas,
**Landscape** (1920×1080 at 60 frames a second), and three scenes in the **Scenes** panel:

| Scene | What's in it |
|---|---|
| **Starting Soon** | A dark background with the Lightair logo in the middle. It's on air when the show first opens. |
| **Main** | The dark background, your main display filling most of the canvas, and the logo in a corner. |
| **Be Right Back** | The dark background with the logo in a corner. |

The **Audio Mixer** has two tracks: **System Default**, your computer's default microphone with
**Voice Clarity** already on, and **Desktop audio**, the sound your computer plays.

There's no Save button: every change is saved as you make it.

## Switch scenes

Click a scene in **Scenes** to put it on air. The switch uses the show's transition, **Move**
(objects in both scenes glide to their new places; the rest fade). You can also press
<kbd>Mod+1</kbd> to <kbd>Mod+9</kbd> for the first nine scenes.

The canvas shows what's on air, and editing it changes what viewers see. To prepare a scene
without viewers seeing it, turn on **Cue scenes** above the canvas, then **Take** it live
(<kbd>Mod+Enter</kbd>). See [Studio mode](/desktop/build-your-show/studio-mode).

## Make the first scene yours

1. Click **Main** in **Scenes**.
2. In the **Hierarchy**, click **+** (**Add object**).
3. Pick what to add: **Camera** under **Capture**, for example, then choose the camera.
4. Drag the new object on the canvas to place it, and drag its corners to resize it.

To change an object's settings, select it and use the **Inspector**. To rename a scene,
double-click it. Every change can be undone with <kbd>Mod+Z</kbd>.

On a Mac, the first camera, microphone or screen capture makes macOS ask for permission. See
[Permissions](/desktop/get-started/permissions).

More on building scenes: [Scenes](/desktop/build-your-show/scenes),
[Objects](/desktop/build-your-show/objects) and [Captures](/desktop/build-your-show/captures).

## Record

Click **Record** at the top of the window, or press <kbd>Mod+R</kbd>. It records the show as it's
on air. While it records, the button turns red and shows the time; pause, marker and **Continue
in a new file** controls appear beside it. Click it again to stop.

The arrow beside **Record** chooses what it records:

- **Record**: the program, what viewers would see.
- **Studio take**: each screen and camera at full size, each microphone on its own, and the
  pointer, clicks and keys, for the Editor. A three-second countdown runs first.

Recordings and takes are listed in the **Library**. See [Record](/desktop/record-and-edit/record)
and [Studio takes](/desktop/record-and-edit/studio-takes).

## Go live

**Go live** stays greyed out until the show has somewhere to stream to.

1. Open **Outputs** and add a destination: sign in to a platform, or paste a server and stream key.
2. Click **Go live**. A review lists the destinations and checks your setup before anything
   starts.
3. Start the stream from the review. **Go live** turns red and shows how long you've been live.

To end the stream, click the red button, then **Click again to end** within three seconds.

See [Destinations](/desktop/go-live/destinations) and
[The Go Live review](/desktop/go-live/go-live-review).

## Related

- [A tour of the window](/desktop/get-started/tour)
- [Scenes](/desktop/build-your-show/scenes)
- [The mixer](/desktop/audio/mixer)
