---
title: Camera looks
description: Smooth skin, reshape a face, add makeup and face stickers, relight, grade colour, and blur, remove or replace the background behind you.
inShort:
  - "Camera looks are effects in an object's stack. Select your camera and click **Add** under **Effects**, then pick from **Face**, **Background**, **Colour** or **Distort & motion**."
  - "Beauty holds skin, face shape and makeup in one effect. Each look can be added once per object."
  - "Background blur, removal and replace find you in the picture. On a Mac, they can also use macOS's own camera effect."
where:
  - "Inspector › Effects › Add › Face"
  - "Inspector › Effects › Add › Background"
sidebar:
  order: 8
---

Lightair's face-aware effects (the Lightair Effect Stack) follow your face and find you in the
picture, so makeup stays on your lips and the background stops at your hair. They're ordinary
effects in an object's stack: switch each on or off, reorder them and reset them like any other
([Effects](/desktop/build-your-show/effects)).

They work on any object with a face or a person in it, usually a camera. Face effects need a
face in view and say **No face in view** when there isn't one; background effects say **No
person in view**. All of them share one face tracker per object, so adding more adds little
work.

## Add a look

1. Select your camera object.
2. In the Inspector's **Effects** section, click **Add**.
3. Pick a look from **Face**, **Background**, **Colour** or **Distort & motion**.

Each of these looks can be in an object's stack once. Picking one that's already there opens it
(and switches it on if it was off).

Looks with presets show them as a grid of tiles. Click a tile to use it, then set **Intensity**.

## Beauty: skin, shape and makeup

**Beauty** is one effect with seven groups of sliders. **Skin** starts open; click a group's
heading to open or fold it.

| Group | Controls |
|---|---|
| **Skin** | **Smooth** (50% to start), **Foundation** (20%), **Skin tone**, **Redness**, **Dark circles**, **Brighten teeth**, **Bright eyes** (30%), **Clarity**, **Whole body skin** (on) |
| **Face** | **Natural**, **Slim**, **V-shape**, **Narrow**, **Small**, **Cheekbones**, **Jawbone**, **Chin**, **Forehead**, **Head size** |
| **Eyes** | **Enlarge**, **Distance**, **Position**, **Tilt**, **Inner corner**, **Outer corner**, **Lower lid**, **Iris size** |
| **Nose** | **Narrow**, **Lift**, **Bridge**, **Tip** |
| **Mouth** | **Size**, **Position**, **Smile** |
| **Brows** | **Thickness**, **Position** |
| **Makeup** | **Look**, **Intensity**, lip, blush, eyeshadow, eyeliner, contour, highlight and brow controls, **Look colour** |

**Skin tone**, **Chin**, **Forehead** and several eye, nose, mouth and brow sliders go both ways
from the middle. **Whole body skin** applies the skin sliders to all the skin in view, not only
your face.

### Makeup

Pick a **Look** to start from: **Natural**, **Soft Glow**, **Peach**, **Rose**, **K-Beauty**,
**Doll**, **Coral**, **Berry**, **Smoky**, **Bronze Glam**, **Cool Porcelain**, **Vintage Film**,
**Clean (men)**, **Sharp (men)** or **Warm Tan (men)**. Choosing one fills in its values, so you
can change any of them:

- **Lip colour**, **Lips** (how strong) and **Gloss**.
- **Blush colour**, **Blush** and **Placement**: **Apples**, **Lifted** or **Sun-kissed**.
- **Shadow colour** and **Eyeshadow**.
- **Eyeliner**: **None**, **Classic**, **Winged**, **Cat eye** or **Smoky**.
- **Contour**, **Highlight** and **Brow tint**.
- **Look colour**: how much of the look's own colour grade is applied.

**Intensity** (70% to start) scales the whole look.

## Face stickers

**Face stickers** puts one sticker on your face that follows it. Pick it under **Sticker**:

| Group | Stickers |
|---|---|
| **Cute** | Heart Eyes, Puppy, Kitty, Bunny, Flower Crown, Angel, Love Struck, Blush Hearts |
| **Cool** | Shades, Deal With It, Royal, Devil, Gentleman |
| **Glam** | Freckles, Face Gems, Starry Eyes |
| **Funny** | Big Eyes, Tiny Face, Big Mouth, Alien, Long Face, Wide Face, Big Nose |

## Relight

**Relight** adds studio lighting to your face and body. Pick a **Light**: **Soft Box** (the
first one), **Butterfly**, **Rembrandt**, **Split**, **Golden Hour**, **Moonlight**,
**Spotlight**, **Neon** or **Rim Glow**, then set **Intensity** (60% to start).

## Colour grade

**Colour grade** gives the picture a film stock or mood, tuned for skin. It works on any picture,
not only faces. Pick a **Grade**, then set **Intensity** (80% to start):

| Group | Grades |
|---|---|
| **Natural** | Clear, Fresh, Soft, Bright, Honey, Milk |
| **Emotional** | Mood, Blue Hour, Dusk, Faded, Teal & Orange, Rainy |
| **Vivid** | Pop, Tropical, Punch, Candy, Neon Night |
| **Film** | Portra (the first one), Gold 200, Fuji Green, Cinema, Vintage |
| **B&W** | Mono, Noir, Silver, Sepia |

## Atmosphere: ambience and camera motion

Both are in **Distort & motion** and work on any picture.

- **Ambience** fills the picture with particles. Pick **Particles**: **Sparkles**, **Golden
  Dust**, **Bokeh**, **Hearts**, **Sakura**, **Snow**, **Fireflies**, **Light Leak**, **Purple
  Mist**, **Night Fog**, **Dreamy**, **Confetti** or **Bubbles**. **Intensity** starts at 70%.
- **Camera motion** moves the picture as a camera would. Pick **Motion**: **Handheld**, **Beat
  Pulse**, **RGB Split**, **Slow Drift**, **Glitch** or **Wobble**. **Intensity** starts at 50%.

## Background

Three effects find the person in the picture and change what's behind them:

| Effect | What it does |
|---|---|
| **Background blur** | Blurs everything behind you. **Amount** starts at 60%. |
| **Background removal** | Removes the background, so the objects below in the scene show through. A green screen without the green. |
| **Background replace** | Puts a colour or a picture behind you. Under **Show**, pick **Colour** and set it, or **Image** and choose a PNG, JPEG, GIF, BMP or WebP file. **Light wrap** lets the new background's light spill onto your edges. |

All three have:

- **Edge softness**: how soft the cut-out's edge is (30% to start).
- **Edge shift**: moves the edge in or out.
- **Model**, under **Segmentation** (Mac only): how Lightair finds you.
  - **Vision**: Apple's person segmentation, finer and steadier edges. The default.
  - **MediaPipe**: lighter on the GPU, with rougher edges and hair.
  - **macOS**: macOS's own camera effect. The best edges at no cost to Lightair, for cameras
    only.
- **Quality** (with **Vision**): **Fast**, **Balanced** (the default) or **Accurate**.
  **Accurate** has the finest edges but uses the most GPU and may trail fast movement.

On Windows there's one model, so **Model** and **Quality** aren't shown.

### Use macOS's own camera effect

With **Model** set to **macOS**, the work is done by macOS's camera effects (Portrait and
Backgrounds), and some settings live in macOS rather than Lightair:

- **Background blur** uses Portrait. The card says **Portrait is on** or **Portrait is off**;
  click **Video Effects…** (or **Turn on in Video Effects…**) to change it there.
- **Background replace** uses Backgrounds. Click **Choose in Video Effects…** to pick the
  picture.
- **Background removal** has macOS paint a plain colour behind you, which Lightair keys out.
  Set **Key colour** to **Green**, or to **Blue** if you're wearing green. **Edge softness**
  still applies.

The card's summary reads **macOS camera effect** while this is on.

## Related

- [Effects](/desktop/build-your-show/effects)
- [Captures](/desktop/build-your-show/captures)
- [Avatars](/desktop/build-your-show/avatars)
