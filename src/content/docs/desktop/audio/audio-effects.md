---
title: Audio effects and plugins
description: Add EQ, compression, a limiter, ducking, a voice changer and other built-in effects to a track, or host your own VST3 and Audio Unit plugins.
inShort:
  - "Click **+** in a strip's effects list to open the effect catalog, pick an effect, and adjust it in the Inspector."
  - "Effects run top to bottom. Drag one to reorder the chain, or onto another strip to move it."
  - "Installed VST3 plugins (Mac and Windows) and Audio Units (Mac) are listed under **Plugins** in the same catalog."
where:
  - "Window › Audio Mixer"
  - "Inspector"
sidebar:
  order: 3
---

Every strip in the [mixer](/desktop/audio/mixer) has an effect chain: tracks, buses, mixes and the
**Master**. The sound passes through the effects from the top of the list to the bottom, then
through the fader.

## Add an effect

1. Click **+** at the bottom of a strip's effects list (or in the Inspector's effects section when
   the strip is selected).
2. In **Effects**, pick a category on the left or type in **Search effects**.
3. Click an effect. The catalog closes and the effect is added at the bottom of the chain.

The effect appears in the strip's list and its settings open in the Inspector. To open them again
later, click the sliders button beside its name.

## Manage the chain

- **Switch off**: click the dot beside an effect. A grey dot means it's bypassed: the sound passes
  through untouched. Click again to turn it on.
- **Reorder**: drag an effect up or down in the list.
- **Move**: drag an effect onto another strip.

Every change can be undone.

## Built-in effects

The catalog groups them as **Voice**, **Dynamics**, **EQ & tone**, **Space** and **Utility**.
Defaults are the values a new effect starts with.

### Voice

| Effect | What it does | Settings |
|---|---|---|
| **Voice Clarity** | A one-knob vocal chain. | See [Clean up your voice](/desktop/audio/voice-cleanup). |
| **Noise suppression** | Removes fans, hum, keyboards and room noise. | See [Clean up your voice](/desktop/audio/voice-cleanup). |
| **Voice changer** | Moves the voice's pitch without changing its speed. | **Pitch** −12 to +12 semitones (−4); **Robot** (off); **Mix** (100%). |
| **De-esser** | Tames harsh s and sh sounds. | **Frequency** 2–12 kHz (6 kHz); **Threshold** (−30 dB); **Range** 0–24 dB (8 dB); **Only the highs** (on); **Listen to what it takes** (off). |

### Dynamics

| Effect | What it does | Settings |
|---|---|---|
| **Compressor** | Evens out loud and quiet. | **Threshold** (−18 dB); **Ratio** 1:1–20:1 (3:1); **Attack** (10 ms); **Release** (120 ms); **Makeup**; **Auto makeup** (on). Under **More**: **Knee** (6 dB), **Mix** (100%), **Detector high-pass** (80 Hz). |
| **Noise gate** | Silences the gaps between words. | **Threshold** (−45 dB); **Range** 0–80 dB (40 dB); **Attack** (1 ms); **Hold** (80 ms); **Release** (150 ms). Under **More**: **Ratio** (10:1), **Hysteresis** (4 dB). |
| **Limiter** | A ceiling nothing gets past. | **Ceiling** −12 to 0 dB (−1 dB); **Input** 0–24 dB; **Release** (80 ms). |
| **Ducking** | Lowers this track while another one is playing: music under the mic. | **When this plays** (the track to listen to); **Amount** 0–40 dB (12 dB); **Threshold** (−40 dB); **Attack** (30 ms); **Hold** (300 ms); **Release** (600 ms). |

### EQ & tone

**EQ** has eight bands, all off at first. Switch a band **On**, then set its **Shape**: **High
pass**, **Low shelf**, **Bell**, **Notch**, **High shelf** or **Low pass**. A pass has a **Slope**
(12, 24, 36 or 48); the others have **Gain** (±24 dB) and **Q**, except a notch, which has no gain.
Each band has a **Frequency** from 20 Hz to 20 kHz, and **Output** sets the level after the EQ.

The bands start as a high pass at 80 Hz, a low shelf at 150 Hz, bells at 300 Hz, 1 kHz, 3 kHz and
6 kHz, a high shelf at 10 kHz and a low pass at 18 kHz. The Inspector draws the EQ's curve above the
bands as you change them.

### Space

| Effect | What it does | Settings |
|---|---|---|
| **Reverb** | A room, a plate, a hall. | **Size** (50%); **Damping** (50%); **Pre-delay** 0–200 ms (15 ms); **Width** (100%); **Mix** (25%). |
| **Delay** | Echoes, slapback, ping-pong. | **Time** 1–2000 ms (350 ms); **Feedback** (35%); **Tone** (6 kHz); **Ping-pong** (off); **Mix** (25%). |

For one reverb shared by several voices, put it on a bus or a mix and send the tracks to it. See
[Mixes, buses and recorded tracks](/desktop/audio/mixes-and-tracks).

### Utility

| Effect | What it does | Settings |
|---|---|---|
| **Gain** | Level, polarity, mono, swap left and right. | **Gain** −30 to +30 dB; **Invert polarity**; **Mono**; **Swap left and right**. |
| **Stereo tools** | Width, and mono bass. | **Width** 0–2 (1 is unchanged); **Mono below (0: off)** up to 300 Hz. |

## Plugins

Lightair hosts the audio plugins installed on your computer, as effects in any chain:

| Format | Where | Found in |
|---|---|---|
| **VST3** | Mac and Windows | Mac: `/Library/Audio/Plug-Ins/VST3` and `~/Library/Audio/Plug-Ins/VST3`. Windows: `%CommonProgramFiles%\VST3` and `%LOCALAPPDATA%\Programs\Common\VST3`. |
| **Audio Unit** | Mac only | Wherever macOS has them installed. Version 2 and version 3 units both work. |

### Add a plugin

1. Click **+** in a strip's effects list.
2. Choose **Plugins**. The list shows every installed effect plugin, by vendor and name.
3. Click one. Its own editor opens once it has loaded.

The list is read fresh each time the catalog opens, so a plugin you install while Lightair is open
shows up the next time. Audio Units appear at once; VST3 plugins appear when their scan finishes.
If nothing is installed, the page says so.

### Use a plugin

A plugin's card in the Inspector has **Open editor** (or **Show editor** when it's open already)
and a line about how it's running:

- **Runs inside Lightair's mixer, in real time**: it's working and adds no delay.
- **Adds *n* ms of delay, compensated in recordings**: the plugin needs time to look ahead.
- **Couldn't run it**, with the reason.

The editor opens in a window of its own. An Audio Unit without an editor of its own gets a generic
one with its parameters. When you close the editor, the plugin's settings are saved in your
workspace as one undo step.

When Lightair has to load a new VST3 plugin to learn what's inside it, it does so in a separate
helper process. A plugin that crashes or takes more than 20 seconds to load there is left out of the
list rather than taking Lightair down with it.

## Related

- [Clean up your voice](/desktop/audio/voice-cleanup)
- [The audio mixer](/desktop/audio/mixer)
- [Mixes, buses and recorded tracks](/desktop/audio/mixes-and-tracks)
