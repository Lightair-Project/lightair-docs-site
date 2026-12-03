---
title: Effects
description: Add effects to an object in the Inspector, change their order, switch them off, and see every video effect Lightair has, from colour to keying.
inShort:
  - "Select an object, then click **Add** in the Inspector's **Effects** section and pick an effect from the catalog."
  - "Effects run top to bottom. Drag a card's header, or use its arrows, to change the order."
  - "Each card has its own switch. Click a card to open its controls; **Reset** puts them back to their defaults."
where:
  - "Inspector › Effects › Add"
  - "Inspector › Effects › Add effect"
sidebar:
  order: 7
---

Every object that shows a picture has an effect stack: a list of effects that run in order, top
to bottom. Effects show everywhere the picture goes: the preview, recordings, streams and the
virtual camera.

## Add an effect

1. Select the object on the canvas or in the Hierarchy.
2. In the Inspector's **Effects** section, click **Add** (or **Add effect** when the stack is
   empty).
3. Pick an effect. Browse the categories down the side, or type in **Search effects**.

The effect is added at the bottom of the stack and opens so you can set it up. Tiles marked
**Face** need a face in the picture; tiles marked **Person** need a person. Search matches an
effect's name, its description and its category.

## Work with the stack

Each effect is a card with its icon, its name, a one-line summary of what it's doing
("Soft Box · Intensity 60%"), a switch and a chevron.

- **Switch an effect off** with its switch. It stays in the stack with its settings.
- **Open its controls** by clicking the card. Double-click a slider's name to reset that one
  value.
- **Reset** sets every control back to the effect's defaults.
- **Change the order** by dragging the card's header onto another card (it goes before that one),
  or with the up and down arrows at the bottom of an open card. Right-click a card for **Move
  up**, **Move down**, **Duplicate** and **Remove**.

When an effect needs something that isn't there, its card says so: **No face in view** or **No
person in view**.

Colour controls have a picker with swatches and an eyedropper (**Pick a colour from the
screen**). File controls have a **Choose…** button.

## Every effect

Face and background effects (marked †) are described in more detail in
[Camera looks](/desktop/build-your-show/camera-looks).

### Face

| Effect | What it does | Controls |
|---|---|---|
| **Beauty** † | Skin, face shape and makeup in one | Skin, Face, Eyes, Nose, Mouth, Brows and Makeup groups |
| **Face stickers** † | Glasses, ears, crowns and more that follow your face | **Sticker** |
| **Relight** † | Studio lighting on your face and body | **Light**, **Intensity** |
| **Auto-frame** | Keeps your face framed: crops in and follows you | **Shot** (Close, Medium, Wide), **Follows**, **Closest** |

### Background

| Effect | What it does | Controls |
|---|---|---|
| **Background blur** † | Blurs everything behind you | **Amount**, **Edge softness**, **Edge shift**, **Model**, **Quality** |
| **Background removal** † | Removes the background so the objects below show through | **Edge softness**, **Edge shift**, **Model**, **Quality** |
| **Background replace** † | Puts a colour or a picture behind you | **Show** (Colour or Image), **Light wrap**, edge and model controls |

### Colour

| Effect | What it does | Controls |
|---|---|---|
| **Colour grade** † | Film stocks and moods, tuned for skin | **Grade**, **Intensity** |
| **Colour correction** | Brightness, contrast, saturation, gamma and hue | **Brightness**, **Contrast**, **Saturation**, **Gamma**, **Hue**, **Opacity** |
| **LUT** | Applies a `.cube` or `.png` look-up table | **LUT file**, **Amount** |
| **Black & white** | Monochrome, optionally tinted | **Amount**, **Tint**, **Tint amount** |
| **Duotone** | Two colours from shadows to highlights | **Shadows**, **Highlights**, **Amount** |
| **Posterize** | Fewer colour levels, flat and graphic | **Levels** (2 to 16) |
| **Invert** | A negative of the picture | **Amount** |
| **Vignette** | Darker edges | **Amount**, **Size**, **Softness**, **Roundness** |

### Stylize

| Effect | What it does | Controls |
|---|---|---|
| **Film grain** | Moving grain, strongest in the midtones | **Amount**, **Size**, **Colour grain** |
| **VHS** | Worn tape: jitter, tracking noise and colour bleed | **Amount**, **Tracking noise**, **Colour bleed** |
| **CRT scanlines** | Scanlines on a curved old screen | **Amount**, **Line size**, **Curvature** |
| **Halftone** | Printed dots, like a comic or newspaper | **Dot size**, **Angle**, **Colour** |
| **Pixelate** | Big square pixels | **Block size** |
| **Neon edges** | Glowing outlines | **Amount**, **Glow**, **Keep image** |
| **Sketch** | Pencil lines on paper | **Amount**, **Line weight** |
| **Chromatic aberration** | Colour fringes towards the edges | **Amount**, **Angle** |
| **Glow** | Bright parts bloom softly | **Amount**, **Threshold**, **Size** |
| **Emboss** | A raised, stamped relief | **Amount**, **Light angle** |
| **Custom shader** | Runs your own WGSL shader | **Shader file** (`.wgsl`), **Amount** |

### Blur & sharpen

| Effect | What it does | Controls |
|---|---|---|
| **Blur** | Soft gaussian blur | **Amount** |
| **Tilt-shift** | A sharp band with blur around it | **Amount**, **Focus position**, **Focus size** |
| **Sharpen** | Crisper detail | **Amount** |
| **Face blur** | Hides the faces it sees, following them | **Style** (Pixelate or Blur), **Strength**, **Around it** |

### Distort & motion

| Effect | What it does | Controls |
|---|---|---|
| **Camera motion** † | Handheld sway, beat pulses, glitches | **Motion**, **Intensity** |
| **Ambience** † | Sparkles, snow, bokeh, light leaks and more | **Particles**, **Intensity** |
| **Mirror** | One half reflected onto the other | **Reflect** (Left → right, Right → left, Top → bottom, Bottom → top) |
| **Kaleidoscope** | Mirrored slices around the centre | **Segments** (2 to 16), **Rotation** |
| **Bulge** | Swells or pinches the middle | **Amount**, **Size** |
| **Swirl** | A twist around the centre | **Amount**, **Size** |
| **Wave** | A rippling, underwater picture | **Amount**, **Frequency**, **Speed** |
| **Scroll** | Endless scrolling, like a ticker | **Horizontal**, **Vertical** (speeds, −500 to 500) |
| **Freeze** | Holds the picture still | **Frozen**, **Thaw after** (up to 30 s), **Fade** |
| **React to sound** | Grows, glows, fades in or shakes with a track's sound | **Listens to**, **Does** (Grow, Fade in, Glow, Shake), **Amount**, **Quietest heard** |

### Keying & utility

| Effect | What it does | Controls |
|---|---|---|
| **Green screen** | Keys out a green, blue, magenta or any colour screen | **Screen** (Green, Blue, Magenta, Custom), **Key colour** (Custom only), **Similarity**, **Smoothness**, **Spill** |
| **Colour key** | Keys out any one colour | **Colour**, **Similarity**, **Smoothness** |
| **Luma key** | Removes darks or lights | **Remove darks**, **Keep up to** |
| **Image mask** | Cuts the picture to an image's shape | **Mask image**, **Use** (Alpha or Brightness), **Stretch to fit** |
| **Object mask** | Cuts the picture to another object's picture: a logo, text, a video | **Mask** (the object), **Use** (Alpha or Brightness), **Invert** |
| **Delay** | Holds the picture back to line up with audio | **Delay** (0 to 500 ms) |

### Screen

| Effect | What it does | Controls |
|---|---|---|
| **Drawn pointer** | Lightair draws the pointer: bigger, smooth, with clicks | **Look** (Pointer, Dot, Ring), **Size**, **Smoothing**, **Tilt while moving**, **Hide when still (s)**, **Clicks** (None, Circle, Ripple), **Always the arrow**, **Colour** |

## Some effects in more detail

**Green screen.** Pick the screen's colour under **Screen**. For any other colour, choose
**Custom** and set **Key colour**. Raise **Similarity** until the screen is gone, then use
**Smoothness** for the edge and **Spill** to take the screen's colour off you.

**Object mask.** Under **Mask**, pick the object whose picture cuts this one. It lists the
objects in your show; if there are none, it says **Add the object to mask with first**.
**Alpha** keeps what's opaque in that picture, **Brightness** keeps what's bright. **Invert**
swaps them.

**React to sound.** Choose the mixer track under **Listens to**. **Quietest heard** (−60 to
−10 dB, −40 dB to start) is the level below which the effect does nothing.

**Delay.** Use it when a camera's picture arrives ahead of its sound: raise it in 10 ms steps
until lips and voice line up.

## Related

- [Camera looks](/desktop/build-your-show/camera-looks)
- [Audio effects](/desktop/audio/audio-effects)
- [Objects](/desktop/build-your-show/objects)
