---
title: Clean up your voice
description: Make a microphone sound clear with Voice Clarity, remove background noise with Noise suppression, and keep only your voice with the Voice isolation model.
inShort:
  - "New microphone tracks start with **Voice Clarity**, a one-knob vocal chain. Turn **Amount** up for more cleanup, down for a more natural sound."
  - "For a noisy room, add **Noise suppression**. Its **Light** model runs on any computer and adds 10 ms of delay."
  - "On a Mac, the **Voice isolation** model keeps only your voice and removes music, other people and echo, with about 93 ms of delay. Download it in **Settings › Audio** first."
where:
  - "Window › Audio Mixer"
  - "Settings › Audio › Voice isolation"
sidebar:
  order: 2
---

Lightair has two built-in tools for a microphone: **Voice Clarity**, a complete vocal chain behind
one knob, and **Noise suppression**, which removes what isn't your voice. Both are audio effects on
a track's strip in the [mixer](/desktop/audio/mixer).

## Voice Clarity

Every track you add with **+ › Audio input** starts with Voice Clarity, and so does the microphone
in a new workspace. To add it to another track:

1. Click **+** in the track's effects list.
2. Choose **Voice › Voice Clarity**.

Voice Clarity runs six stages in order, each scaled by one setting:

1. Noise suppression
2. An expander, which turns down the quiet gaps between words
3. A de-esser, for harsh s and sh sounds
4. EQ: less rumble and mud, more presence and air
5. A compressor, which evens out loud and quiet
6. A limiter, which keeps peaks from clipping

| Setting | What it does |
|---|---|
| **Amount** | How strongly every stage works, from 0 to 100%. 50% at first. |
| **Character** | **Clear** (the default), or **Podcast**: warmer and denser, for narration. |
| **Stages** | A switch for each stage: **Noise suppression**, **Expander**, **De-esser**, **EQ**, **Compressor** and **Limiter**. All on at first. |

Switch a stage off when another effect on the track already does that job, for example when you use
a plugin compressor you prefer.

## Noise suppression

Noise suppression removes fans, hum, keyboards and room noise with a neural network. Add it from
**+ › Voice › Noise suppression** on the track's strip.

| Setting | What it does |
|---|---|
| **Model** | **Light** (the default) or **Voice isolation**. See below. |
| **Strength** | How much of the cleaned sound replaces the original, from 0 to 100%. 100% at first. |
| **Voice gate** | Turns the sound down further when the network isn't sure it's hearing speech. 0% (off) at first. The **Light** model only. |

### The two models

| Model | How it works | Delay | Where |
|---|---|---|---|
| **Light** | RNNoise, a small network on the CPU. Removes steady noise. | 10 ms | Mac and Windows |
| **Voice isolation** | Inworld Voice Isolator, a larger network on the graphics processor. Keeps only the voice in front of the microphone: music, other people and the room's echo go too. | About 93 ms | Mac only |

Voice isolation works best on a Mac with a Pro or Max chip. Its delay is long enough to notice if
you listen to yourself in headphones, so prefer **Light** when you monitor your own voice live.

## Download the Voice isolation model

The Voice isolation models aren't part of the app. Each is a one-time download:

1. Open **Settings › Audio**.
2. Under **Voice isolation**, find **Voice isolation for live sound** and click **Download**.

The button shows the download's progress. When it's done, the row says **Downloaded** and its size,
and **Remove** deletes it again. If you remove it while a track uses it, that track plays its
original sound until the model is back.

The second model, **Voice isolation for recordings**, is for the Editor (below). The live model is
about 232 MB and the recordings model about 256 MB. On Windows, the **Voice isolation** group
doesn't appear.

## Clean up a recording in the Editor

Recordings get the same cleanup after the fact. In the Editor, select a clip with sound and find
**Clean up voice** in its settings:

- **Off**, **Light**, **Medium** or **Strong**.
- **Natural** or **Podcast**, like Voice Clarity's **Character**.
- On a Mac, **Voice Clarity** or **Voice isolation**. Voice isolation here uses the **Voice
  isolation for recordings** model; the Editor reminds you if it isn't downloaded.

The cleaned sound is made once on your computer, so playback stays light. See
[Editor basics](/desktop/record-and-edit/editor-basics).

## Related

- [Audio effects and plugins](/desktop/audio/audio-effects)
- [The audio mixer](/desktop/audio/mixer)
- [Settings](/desktop/reference/settings)
