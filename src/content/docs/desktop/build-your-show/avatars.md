---
title: Avatars
description: Add a VRM, Live2D or Inochi2D avatar that moves with your face, keep your avatars in a library, switch expressions with shortcuts and pin accessories to them.
inShort:
  - "Choose **Add Object › Avatar**, then pick an avatar from your library or click **Add from file…**."
  - "It follows your face through a camera, whose picture is never shown. Click **Calibrate** while looking at the camera."
  - "Expressions switch from the Inspector or from shortcuts that work in any app."
  - "Accessories are pictures or videos pinned to a bone or part of the avatar."
where:
  - "Add Object › Capture › Avatar"
  - "Inspector › Avatar › Change"
  - "Inspector › Expressions"
  - "Inspector › Accessories"
sidebar:
  order: 11
---

An avatar object is a character that moves with you. Lightair draws it itself from the model
file and follows your face through a camera; the camera's picture is never shown, only the
avatar.

| Type | Files |
|---|---|
| **VRM** | `.vrm`, or `.glb` with VRM data |
| **Live2D** | `.model3.json` (with its `.moc3` and textures beside it) |
| **Inochi2D** | `.inp`, `.inx`, including nijilive puppets |
| **PNGtuber** | `.lairava`, made in Lightair (see [PNGtuber](/desktop/build-your-show/pngtuber)) |

## Add an avatar

1. Click **Add Object** and choose **Avatar** (under **Capture**).
2. The **Avatars** sheet opens. Click an avatar you've used before, or click **Add from file…**
   and pick a model file.

A new avatar starts square (1080 × 1080) and framed as **Bust**; one you've used before comes
back with its own framing and size. It follows the camera your scenes already use, or else the
first camera connected.

## The avatar library

The **Avatars** sheet is your library: the avatars you keep, in every workspace. Each one
remembers its framing, size, mirror setting, how much of the body follows and its expression
shortcuts, so switching back brings it back as it was. The model files stay where they are; if
one has moved, its card says **File not found**.

- **Switch an avatar:** select the avatar object, then in the Inspector's **Avatar** section,
  click **Change** and pick another.
- **Rename, duplicate or delete** an avatar: right-click its card. Deleting it from the library
  leaves its file alone.
- **Make a PNGtuber:** click **New PNGtuber…**.

## Check what it's doing

The Inspector's **Avatar** section shows the avatar's picture, name and type, and a line saying
what it's doing: **Following your face**, **Looking for your face…**, **Not following a face:
choose a camera**, **Camera not connected: plug it in, or choose another**, or what's wrong with
the model file.

## Tracking

The **Tracking** section sets how the avatar follows you.

- **Camera**: the camera that sees your face. **None (no face following)** leaves the avatar
  still.
- **Follows** (VRM on a Mac): **Face**, **Upper body** or **Full body**. **Upper body** adds your
  arms, hands and fingers when the camera sees them; **Full body** adds your legs, so stand back
  until the camera sees all of you. Live2D and Inochi2D models follow the face. On Windows, VRM
  avatars follow the face only.
- **Calibrate**: look at the camera with your face relaxed, then click it. The line beside it
  says when you last calibrated. **Reset calibration** is in the ⓘ menu beside it.
- **Mirror**: on (the default), it moves like your reflection; off, as the camera sees you.

**Check tracking** shows the camera's picture in the avatar's corner for 15 seconds, with what's
followed marked: face in green, body in red (orange where it has no depth), hands in yellow.

:::caution
**Check tracking** shows on air too. Use it before you go live, or in a scene viewers can't see.
:::

## Framing

- **Head**, **Bust**, **Half** or **Full**: how much of the avatar is in its box.
- The zoom field beside them scales it from 50% to 200%.
- **Shape**: **Square**, **Portrait** or **Landscape**. The avatar's picture and its box change
  together, about the box's middle.

## Expressions

The **Expressions** section lists the model's own expressions as chips. Click one to show it, or
**None** for no expression. With more than 12, a search field appears.

- **Weight** (VRM and Live2D) sets how strongly the expression shows.
- **Inochi2D** files have no expressions, so Lightair lists the model's parameters that your
  face doesn't move. Choosing one holds it fully on.

### Expression shortcuts

1. Click the keyboard button at the top of the **Expressions** section.
2. Click **Set** next to an expression, then press the keys. **Esc** cancels.

Press the shortcut in any app to switch to that expression, and again to go back to none. On a
Mac, use <kbd>Mod</kbd>, <kbd>Ctrl</kbd> or <kbd>Alt</kbd> with a letter or number, or an F key;
on Windows, <kbd>Ctrl</kbd> or <kbd>Alt</kbd> with a letter or number, or an F key. Shortcuts
are kept with the avatar in your library.

## Accessories

An accessory is a picture or video that follows a bone of a VRM avatar, or a part of a 2D model:
a hat on the head, a mug in the hand.

1. In the **Accessories** section, click **Add**.
2. Pick a picture (PNG, JPEG, GIF, WebP or HEIC) or a video (MOV, MP4 or WebM).
3. Pick where it goes: a bone (**Which bone does it go on?**) or a part (**Which part does it go
   on?**). Search the list, or choose not to pin it.

The accessory is added inside the avatar in the Hierarchy. Select it to move or resize it: where
you place it with the avatar at rest is where it stays on the bone or part.

Any object inside an avatar in the Hierarchy has a **Pin to** section in the Inspector. Click
**Choose** (or **Change**) to pin it, or **Unpin** to let it go.

## Related

- [PNGtuber](/desktop/build-your-show/pngtuber)
- [AI co-host](/desktop/control-and-automate/ai-cohost)
- [Permissions](/desktop/get-started/permissions)
