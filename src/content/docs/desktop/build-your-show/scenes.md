---
title: Scenes
description: Add, rename, reorder and fold scenes into folders, put one on air with a click or Mod+1 to Mod+9, and keep a scene over every other.
inShort:
  - "Click **+** in the **Scenes** panel to add a scene. Clicking a scene puts it on air, unless **Cue scenes** is on."
  - "<kbd>Mod+1</kbd> to <kbd>Mod+9</kbd> switch to the first nine scenes."
  - "Right-click a scene to rename, duplicate, delete, move it into a folder or show it over every scene."
where:
  - "Scenes › Add scene"
  - "Object › New Scene"
  - "Object › Screen Recording Scenes"
sidebar:
  order: 1
---

A scene is one arrangement of objects: your camera and game, a "Starting soon" card, a "Be right
back" screen. The scene on air is what viewers see. The **Scenes** panel, on the left of the
**Live** place, lists every scene in your show.

## Add a scene

1. Click **+** (**Add scene**) at the top of the **Scenes** panel. You can also choose
   **Object › New Scene**, or right-click empty space in the panel and choose **Add scene**.
2. The new scene is named "Scene 2", "Scene 3" and so on, and is selected so you can fill it.
3. Add objects to it from the **Hierarchy** (see [Objects](/desktop/build-your-show/objects)).

To start from your OBS setup instead, click **Import OBS scenes…** next to **+**. See
[Coming from OBS](/desktop/get-started/coming-from-obs).

## Put a scene on air

Click a scene in the list. It goes on air at once, with the transition set for it, and its row
shows **ON AIR** with a red bar at its left edge.

The first nine scenes have shortcuts, shown at the right of each row: <kbd>Mod+1</kbd> for the
first, up to <kbd>Mod+9</kbd>. You can also right-click a scene and choose **Go on air**.

To prepare the next scene without viewers seeing it, turn on **Cue scenes** above the canvas.
Clicking a scene then only opens it for editing, and **Take** (<kbd>Mod+Enter</kbd>) puts it on
air. See [Studio mode](/desktop/build-your-show/studio-mode).

:::caution
With **Cue scenes** off, the scene you click is the scene on air. Anything you change in it is
seen straight away.
:::

## Rename, duplicate and delete

- **Rename**: double-click the scene's name, or right-click it and choose **Rename**. Press
  <kbd>Enter</kbd> to keep the new name.
- **Duplicate**: right-click and choose **Duplicate**. The copy, named "… copy", appears right
  after the original. It uses the same sources (the same camera, the same display), with objects
  of its own you can move without changing the original.
- **Delete**: right-click and choose **Delete**, or click the bin in the scene's Inspector.
  Deleting the scene on air puts the scene above it on air. <kbd>Mod+Z</kbd> brings a deleted
  scene back.

## Reorder scenes

Drag a scene up or down the list. Or right-click it and choose **Move up** or **Move down**.
The order sets which scene <kbd>Mod+1</kbd> to <kbd>Mod+9</kbd> reach.

## Folders

Folders keep a long list tidy: one for your intro scenes, one for gameplay, one for breaks.

1. Right-click a scene and choose **New folder…**.
2. Type the folder's name and press <kbd>Enter</kbd>. The scene moves into it.
3. To add more scenes, right-click each one and choose **Move to** and the folder's name.

Click a folder to fold or unfold it. A folded folder shows how many scenes it holds, and a red
dot when one of them is on air. To take a scene out, right-click it and choose **Take out of
folder**. Right-click the folder itself to **Rename** it, or **Remove folder (keep its
scenes)**.

## Show a scene over every scene

A scene can be drawn on top of whichever scene is on air, in every canvas: a logo, a ticker, a
frame round your camera that stays put when you switch.

1. Build the overlay as its own scene, with a transparent background.
2. Right-click it in the **Scenes** list and choose **Show over every scene**.

Its row is marked **OVERLAY**. To stop, right-click it again and choose **Stop showing over every
scene**.

## A scene's Inspector

Select a scene with no object selected and the **Inspector** shows:

- How many objects it has, and the canvas's size and frame rate.
- **Screen zoom & pointer**: for scenes with a screen capture, live zooms that follow your
  clicks, and a larger, smoothed pointer. See
  [Captures](/desktop/build-your-show/captures#screen-zoom-and-pointer).
- **Transition**: how switching to this scene looks on air. **All scenes** sets the default for
  every switch; **This scene** gives this scene its own. See
  [Transitions](/desktop/build-your-show/transitions).

## Ready-made screen recording scenes

**Object › Screen Recording Scenes** adds four scenes for recording your screen: **Screen**,
**Screen + camera**, **Split** and **Camera**, each on a backdrop. They use the display capture
and camera your show already has, and add a capture of your display if it has none.

## Related

- [Objects](/desktop/build-your-show/objects)
- [Transitions](/desktop/build-your-show/transitions)
- [Studio mode](/desktop/build-your-show/studio-mode)
