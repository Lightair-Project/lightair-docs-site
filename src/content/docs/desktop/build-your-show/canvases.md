---
title: Canvases
description: Add Vertical, Square or 4:5 canvases beside Landscape so every scene has a layout for each shape, edit them side by side, and check platforms' safe areas.
inShort:
  - "A canvas is another shape of every scene. Click **+** after the canvas tabs and pick **Vertical**, **Square**, **Portrait** or a custom size."
  - "Each object has its own position, size and visibility in each canvas; its source is shared."
  - "New canvases are laid out for you. Backgrounds fill the new shape; everything else is scaled to fit."
  - "The safe-areas chip at the bottom right shows where platforms draw their own buttons."
where:
  - "Canvas › Add canvas"
  - "Settings › Canvases"
  - "Object › Add Vertical Canvas"
  - "Inspector › Canvases"
sidebar:
  order: 6
---

A show starts with one canvas, **Landscape** (1920 × 1080). Add more to make the same show in
other shapes, such as a vertical version for TikTok, Shorts or Reels. Each canvas is drawn on its
own and can be recorded and streamed on its own. Scenes switch together in every canvas.

## Add a canvas

1. Click **+** (**Add canvas**) after the canvas tabs above the canvas.
2. Click a shape, or type a width and height and click **Add custom**.

| Canvas | Size | Shape |
|---|---|---|
| **Vertical** | 1080 × 1920 | 9:16 |
| **Square** | 1080 × 1080 | 1:1 |
| **Portrait** | 1080 × 1350 | 4:5 |

Custom sizes are 16 to 7680 pixels a side, rounded to even numbers.

**Object › Add Vertical Canvas** adds a vertical canvas in one step. Shapes the show already has
aren't offered again.

New canvases run at 60 fps.

### Auto-reframe

When a canvas is added, every object in every scene gets a first layout in it, from its layout in
the main canvas:

- An object that fills the main canvas, such as a background, fills the new one.
- Everything else keeps its arrangement, scaled to fit the new shape and centred.

The canvases then open side by side so you can adjust the new one.

## Switch between canvases

The tabs above the canvas name each canvas with its size. Click a tab to edit that canvas.

Click **Every canvas side by side** at the bottom right of the canvas to see them all at once.
Click in any of them to edit that one.

## Lay out each canvas

Moving, resizing, cropping or hiding an object changes it only in the canvas you're editing. The
source behind it (the camera, the display) is shared, so changing which camera it shows changes
every canvas.

When the show has more than one canvas, the Inspector's **Canvases** section lists each one for
the selected object:

- Click the eye to show or hide the object in that canvas: a chat box only in the vertical
  canvas, say.
- Click **Use this layout** to copy the object's layout from that canvas into the one you're
  editing, reframed to its shape.

## Edit or remove a canvas

Open **Settings › Canvases**. Each canvas is listed with its size and frame rate.

- **Edit**: change its **Name**, **Size** (preset sizes for its shape, or typed in pixels) and
  **Frame rate** (**24**, **25**, **30**, **50** or **60 fps**), then click **Apply**.
- **Remove**: removes the canvas and its layouts. The main canvas, marked **Main**, can't be
  removed.

A canvas can't be changed while you're recording or streaming.

You can also remove a canvas with the **×** on its tab. <kbd>Mod+Z</kbd> brings it back.

## Safe areas

Platforms draw their own buttons and captions over the picture. The safe-areas chip at the bottom
right of the canvas shades where, so you can keep faces and text clear. Click it to step through
the guides for the canvas's shape, then off:

| Canvas shape | Guides |
|---|---|
| Wider than tall, or square | **Title safe** (action-safe and title-safe lines), **Twitch** (player controls) |
| Taller than wide (Vertical, Portrait) | **TikTok**, **Shorts**, **Reels** (top bar, side buttons, caption) |

The guides are approximate, since platforms move their buttons from time to time. They're only
on your canvas, never in the picture.

## Use your canvases

Each destination has a **Canvas** setting that picks which canvas it sends. See
[Stream to several platforms](/desktop/go-live/several-platforms) and
[Twitch dual format](/desktop/go-live/twitch-dual-format).

## Related

- [Canvas editing](/desktop/build-your-show/canvas-editing)
- [Stream to several platforms](/desktop/go-live/several-platforms)
- [Record](/desktop/record-and-edit/record)
