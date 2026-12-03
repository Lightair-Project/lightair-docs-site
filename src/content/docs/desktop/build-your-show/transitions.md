---
title: Transitions
description: Choose how switching scenes looks on air, from a cut or fade to a stinger video, for every scene, for one scene, or from one scene to another.
inShort:
  - "Select a scene with nothing else selected. The Inspector's **Transition** section sets how switching to it looks."
  - "**All scenes** changes the default every switch uses. **This scene** gives the scene its own."
  - "Under **From**, pick another scene to set a transition just for switching from that scene to this one."
  - "New shows use **Move** at 0.5 s."
where:
  - "Inspector › Transition"
sidebar:
  order: 9
---

A transition is how the picture changes when another scene goes on air. Lightair has eight, and
you can set them at three levels: a default for every switch, a scene's own, and a scene's own
for coming from one particular scene.

## Choose a transition

1. In the Scenes panel, click the scene you're switching to. Make sure no object is selected, so
   the Inspector shows the scene.
2. In the **Transition** section, leave **All scenes** chosen to change the default, or choose
   **This scene** to give this scene its own.
3. Click a transition's tile. Hover over a tile to see it play.
4. Pick a **Duration**: **0.3 s**, **0.5 s**, **0.8 s** or **1.2 s**. A **Cut** has none.
5. For **Slide** and **Wipe**, pick a **Direction**: ←, →, ↑ or ↓.

**This scene** starts as a copy of the default, then changes on its own. When you're editing
the default and other scenes have their own, the section says so ("Except switching to the 2
scenes with their own").

## The transitions

| Transition | What it does |
|---|---|
| **Cut** | Switches at once. |
| **Fade** | Crossfades to the new scene. |
| **Move** | Objects in both scenes glide to their new place; the rest fade. The default. |
| **Slide** | The new scene pushes the old one out, in the direction you choose. |
| **Wipe** | The new scene wipes across the old one, in the direction you choose. |
| **Dip** | Fades through black. |
| **Stinger** | A video plays over the switch. |
| **Scene** | A scene plays over the switch (an animated graphic); the scenes swap halfway. |

**Move** suits scenes built from the same objects: a camera that's full screen in one scene and
in a corner in the next slides there instead of jumping.

## Stinger

A stinger is a video, usually with transparency, that covers the screen while the scenes swap
underneath it.

1. Choose **Stinger**.
2. Next to **Video**, click **Choose a video…** and pick the file.
3. Set **Cut at**: the moment the scene changes underneath, when the video covers the picture.
   Use **−** and **+** to move it in 0.1 s steps. It starts at 0.5 s.

The default transition and each scene with its own can have different stinger videos. A scene
with its own transition that hasn't chosen a video uses the show's, marked "(the show's)".

## Scene transition

A **Scene** transition plays another scene over the switch: an animated logo, a branded wipe, a
video with transparency. Build that scene like any other, then:

1. Choose **Scene**.
2. Next to **Plays**, click the scene to play.

Until you pick one, it crossfades.

## A transition from one scene to another

Sometimes one pair of scenes needs its own transition, such as a stinger from **Starting Soon**
into your main scene while every other switch is a cut.

1. Select the scene you're switching to.
2. Under **From**, click the scene you're coming from. A dot marks scenes that have a rule.
3. Choose the transition, duration and direction. The section reads "Switching here from …".

To go back to the scene's usual transition, click **Remove**. Click the scene under **From**
again to stop editing that rule.

When a scene goes on air, Lightair uses its rule for the scene it's coming from if there is
one, then the scene's own transition, then the default.

## Related

- [Scenes](/desktop/build-your-show/scenes)
- [Studio mode](/desktop/build-your-show/studio-mode)
- [Shortcuts](/desktop/control-and-automate/shortcuts)
