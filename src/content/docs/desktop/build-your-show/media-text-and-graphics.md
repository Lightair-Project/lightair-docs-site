---
title: Media, text and graphics
description: Add pictures, looping videos and playlists, text, colour blocks, countdowns, stopwatches, clocks and live web pages to a scene, and set each one.
inShort:
  - "Add pictures and videos from **Add Object › Media**, and text, colour blocks and timers from **Add Object › Graphics**."
  - "A video plays when its scene goes on air and loops. Add more files to make it a playlist."
  - "Double-click a text object on the canvas to type into it."
  - "A **Browser** object shows a live web page; its box is the page's window."
where:
  - "Hierarchy › Add object › Media"
  - "Hierarchy › Add object › Graphics"
  - "Hierarchy › Add object › Capture › Browser"
  - "Object › Add Text"
sidebar:
  order: 4
---

These objects come from files and from Lightair itself. Add them from **Add Object** (click **+**
in the **Hierarchy**) or the **Object** menu, or drag files from Finder or Explorer onto the
canvas. Their settings are in the **Inspector** when the object is selected.

## Image

Choose **Media › Image** (or **Object › Add Image…**) and pick a file. The object is named after
the file. PNG, JPEG, GIF, WebP, BMP, TGA, TIFF, HEIC and AVIF files can be dragged in.

To use another file later, click **Replace…** in the Inspector's **Source** section.

## Video

Choose **Media › Video** (or **Object › Add Video…**) and pick a file. MP4, MOV, M4V, MKV, WebM and
MPEG transport stream files can be dragged in, and so can a link to a file or an HLS stream
(**Input**). AVI, Windows Media and Flash video files can't be read; see
[Supported video and sound formats](/desktop/reference/supported-formats).

A new video starts from the beginning each time its scene goes on air, and loops. The
Inspector's **Media** section shows the file, a progress bar with the time and length, and:

- **Play** or **Pause**, and **Restart**.
- **Loop**: on to play it again and again; off to stop at the end ("Ended").
- **Playlist**: click **Add files…** to add more videos. The object then plays them in turn,
  showing which one ("2/5 · intro.mp4"). Skip back and forward with the arrows, turn on shuffle,
  or remove a file with its **×**.

If a file can't be played, the section says **Couldn't play this file**. The layer gets a warning sign, and the editing canvas draws a dashed outline marked **Can't read** with the file's name (the program output and your streams show nothing). The Inspector's file field says why and what to do, for example **AVI files can't be read.**

## Text

Choose **Graphics › Text** (or **Object › Add Text**). A white title reading "Lightair" appears.

To change the words, double-click the text on the canvas and type: a field opens right over it.
Click elsewhere or press <kbd>Mod+Enter</kbd> to keep what you typed; <kbd>Esc</kbd> leaves the
text as it was. You can also type in the field at the top of the Inspector's **Text** section.

The **Text** section also has:

- **Font**: click the font's name to step through the system's faces. On a Mac: Helvetica Neue,
  Avenir Next, Futura, Gill Sans, Georgia, Didot, Menlo, Impact and Marker Felt. On Windows:
  Segoe UI, Arial, Bahnschrift, Calibri, Georgia, Trebuchet MS, Consolas, Impact and Segoe Print.
- **Size** (**Aa**): **−** and **+** change it by 8, from 8 to 1024.
- **Bold**, **Italic**, **Outline** and **Shadow**.
- **Colour**: a colour picker, with **Pick a colour from the screen**.

## Colour

Choose **Graphics › Colour** (or **Object › Add Colour**) for a solid colour block. Pick its
colour in the Inspector's **Colour** section, and resize it like any object. A colour block that
fills the canvas makes a plain background.

## Timer

Choose **Graphics › Timer** (or **Object › Add Timer**). A new timer is a 5-minute countdown
called "Countdown" that starts when its scene goes on air.

The Inspector's **Timer** section picks the mode:

| Mode | What it shows | Settings |
|---|---|---|
| **Countdown** | Time left, down to zero | Length (**−** and **+** by a minute, at least 10 seconds); what happens when it ends: **Stay**, or go to a scene you pick (click to step through your scenes) |
| **Stopwatch** | Time since it started | – |
| **Clock** | The time of day | **12:30** or **12:30:45** |

A countdown or stopwatch has **Start** or **Pause**, **Reset** and **Add a minute**. A timer is
text, so its **Text** section sets its font, size, style and colour.

A countdown that goes to a scene when it ends is the simplest way to leave a "Starting soon"
screen on time.

## Browser

A **Browser** object shows a live web page: a site, an overlay, or an alert widget's link from
another service.

1. Choose **Capture › Browser**.
2. Type the **Address**. An address without `https://` gets it.
3. Pick a **Size**: **Landscape** (1920 × 1080), **HD** (1280 × 720), **Vertical** (1080 × 1920)
   or **Square** (1080 × 1080).
4. Click **Add browser**.

The page's sound gets a strip in the mixer.

The object's box is the page's window: resizing it on the canvas resizes the page, so text stays
sharp instead of being scaled. The Inspector's **Browser** section has:

- The address, and **Reload the page**.
- **Size**: **1080p**, **720p**, **Vertical** or **Square**, or the custom size you've dragged it
  to.
- **Frame rate**: **30 fps** or **60 fps**.
- **Zoom**: from 25% to 500%, with **Reset**.
- **Custom CSS**: styles typed here restyle the page. Two one-click additions:
  **Transparent background** (shows the scene through the page) and **Hide scrollbars**.

For Lightair's own overlays (chat, alerts, goals), use a widget instead. See
[Widgets](/desktop/chat-and-widgets/widgets).

## Related

- [Objects](/desktop/build-your-show/objects)
- [Canvas editing](/desktop/build-your-show/canvas-editing)
- [Widgets](/desktop/chat-and-widgets/widgets)
