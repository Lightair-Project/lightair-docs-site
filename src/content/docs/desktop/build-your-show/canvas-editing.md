---
title: Canvas editing
description: Move, resize, rotate, crop and tilt objects on the canvas, snap them to the edges and centre, shape and mask them, and edit with the keyboard.
inShort:
  - "Drag an object to move it, a corner to resize it, the handle above it to rotate it. Hold <kbd>Shift</kbd> to keep its shape or snap to 15°."
  - "<kbd>Alt</kbd>-drag a corner, or drag a side handle, to crop. Hold <kbd>Mod</kbd> while dragging to stop snapping."
  - "Arrow keys nudge the selection by a pixel. <kbd>Mod+0</kbd> fits the canvas in view."
where:
  - "Canvas"
  - "Inspector › Transform"
  - "View › Zoom to Fit"
sidebar:
  order: 5
---

The canvas in the middle of the **Live** place shows the selected scene as viewers will see it,
and you edit it directly. Every change can be undone with <kbd>Mod+Z</kbd>; a whole drag is one
step.

## Select

- Click an object to select it. The topmost visible object under the pointer is picked.
- <kbd>Shift</kbd>-click or <kbd>Mod</kbd>-click to add an object to the selection, or take it
  out.
- Drag on empty canvas to draw a selection box. Hold <kbd>Shift</kbd> to add to what's selected.
- <kbd>Mod+A</kbd> selects everything; <kbd>Esc</kbd> selects nothing.

Hidden objects can't be picked on the canvas, and a locked object can be selected but not moved.
Select hidden objects in the [Hierarchy](/desktop/build-your-show/objects#the-hierarchy).

## Move and resize

- **Move**: drag the object. With several selected, dragging any of them moves them all.
- **Resize**: drag a corner handle. Hold <kbd>Shift</kbd> to keep the box's shape.
- **Fill canvas**: right-click and choose **Fill canvas**, or click **Fill the canvas** in the
  Inspector, to make the object cover the whole canvas.

### Snapping

While you move an object, its edges and centre snap to the canvas's edges and centre lines, and a
guide shows where. While you resize, the dragged corner snaps the same way. Hold <kbd>Mod</kbd>
while dragging to move freely.

### Fit

An object's picture sits in its box one of four ways, set under **Fit** in the Inspector's
**Transform** section:

| Fit | What it does |
|---|---|
| **Fit** | The whole picture, at its own shape, inside the box. Resizing keeps the box's shape too |
| **Fill** | The picture covers the box, cut at the edges if the shapes differ |
| **Stretch** | The picture is stretched to the box's shape |
| **1:1** | The picture at its own size, one pixel to one canvas pixel |

To distort a picture by resizing, choose **Stretch** first.

## Rotate

Drag the round handle above the object. Hold <kbd>Shift</kbd> to snap to 15° steps. The
**Transform** section's rotation field takes an exact angle.

## Crop

- <kbd>Alt</kbd>-drag a corner handle to crop from that corner.
- Drag a handle in the middle of a side to crop that side.
- In a cropped object, <kbd>Alt</kbd>-drag inside it to slide the picture within the crop.

While you crop, the parts cut away show faintly, so you can see what you're leaving out. Click
**Uncrop** at the top of the **Transform** section to undo all cropping.

## Tilt in 3D

Drag the ⊙ handle below the object to tilt it in 3D: drag sideways to turn it left or right, up and down
to tip it. Hold <kbd>Shift</kbd> to snap to 15°. Each tilt goes up to 75° either way.

For one axis at a time, press <kbd>Mod+Shift+E</kbd> to show the rotate gizmo: three rings,
one for each axis. Drag a ring to turn the object around that axis. Press it again, or
<kbd>Esc</kbd>, to hide it.

A tilted object shows **Tilt ↕** and **Tilt ↔** sliders in the Inspector. Click **Flat**, or
double-click the ⊙ handle, to make it flat again.

## Numbers in the Inspector

The **Transform** section has **X**, **Y**, rotation, **W** and **H**, and buttons to flip the
picture left to right and top to bottom. Each number:

- Changes as you drag it sideways (<kbd>Shift</kbd> for faster, <kbd>Alt</kbd> for finer).
- Takes a typed value when clicked, including sums such as `120+40`. <kbd>Enter</kbd> or
  clicking away keeps it; <kbd>Esc</kbd> doesn't.

## Shape

**Shape** in the **Transform** section cuts the picture to a shape: **None**, **Rounded**,
**Circle** or **Pill**. A shape adds:

- **Corners** (Rounded only): how round, as a percentage.
- **Softness**: a soft edge, 0 to 40 px.
- **Border**: an outline, 0 to 40 px, with a choice of colours.

A circle camera in a corner is **Shape › Circle** with a **Border**.

## Masks

To cut an object to another shape, add a mask effect in its **Effects**:

- **Image mask**: cut to an image file's transparency or brightness.
- **Object mask**: cut to another object's picture in the scene, such as a logo, text or a
  video, by its transparency or brightness, with **Invert**.

See [Effects](/desktop/build-your-show/effects).

## Align and space

Select two or more objects. The Inspector shows **Align left edges**, **Align centres**, **Align
right edges**, **Align top edges**, **Align middles** and **Align bottom edges**. With three or
more, **Space evenly across** and **Space evenly down** spread them out.

## Edit text on the canvas

Double-click a text object to type into it right there. Click elsewhere or press
<kbd>Mod+Enter</kbd> to keep the change; <kbd>Esc</kbd> cancels it. See
[Media, text and graphics](/desktop/build-your-show/media-text-and-graphics#text).

## Zoom and pan

| Action | How |
|---|---|
| Zoom in, zoom out | <kbd>Mod+=</kbd>, <kbd>Mod+-</kbd>, or <kbd>Mod</kbd> and scroll, or pinch on a trackpad |
| Fit the canvas in view | <kbd>Mod+0</kbd>, or click the zoom percentage |
| Actual size (100%) | <kbd>Mod+Alt+0</kbd>, or double-click the zoom percentage |
| Pan | Scroll, or hold <kbd>Space</kbd> and drag |
| Full screen, just the picture | <kbd>Mod+Shift+F</kbd>; <kbd>Esc</kbd> to leave |

The zoom controls are at the bottom right of the canvas.

## Keyboard

| Action | Shortcut |
|---|---|
| Nudge 1 pixel | Arrow keys |
| Duplicate | <kbd>Mod+D</kbd> |
| Delete | <kbd>Backspace</kbd> |
| Rename | <kbd>Enter</kbd> |
| Group, ungroup | <kbd>Mod+G</kbd>, <kbd>Mod+Shift+G</kbd> |
| Bring forward, send backward | <kbd>Mod+]</kbd>, <kbd>Mod+[</kbd> |
| Bring to front, send to back | <kbd>Mod+Shift+]</kbd>, <kbd>Mod+Shift+[</kbd> |
| Show or hide | <kbd>Mod+Shift+H</kbd> |
| Lock or unlock | <kbd>Mod+Shift+L</kbd> |
| Rotate gizmo | <kbd>Mod+Shift+E</kbd> |

Every shortcut is listed in [Keyboard shortcuts](/desktop/reference/keyboard-shortcuts).

## Related

- [Objects](/desktop/build-your-show/objects)
- [Canvases](/desktop/build-your-show/canvases)
- [Effects](/desktop/build-your-show/effects)
