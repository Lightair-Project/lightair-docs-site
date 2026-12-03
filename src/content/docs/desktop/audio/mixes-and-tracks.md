---
title: Mixes, buses and recorded tracks
description: Group tracks on buses, build extra mixes from sends for headphones, a Twitch VOD track or a guest, and record each track to its own audio file.
inShort:
  - "A **bus** groups tracks under one fader. A **mix** is a separate output built from per-track sends."
  - "Give a destination a mix in **Outputs**, or choose a Twitch **VOD track**, to send it different sound from the stream."
  - "Turn on **Each track to its own file** in **Settings › Recording** for WAV files of every track, lined up to the sample."
  - "**Settings › Audio › Start from a template** sets up the mixer for streaming, a podcast, music or gaming in one step."
where:
  - "Window › Audio Mixer"
  - "Settings › Recording › Multitrack audio"
  - "Settings › Audio › Start from a template"
  - "Window › Outputs"
sidebar:
  order: 4
  label: Mixes and tracks
---

By default, every track in the [mixer](/desktop/audio/mixer) goes to the **Master** strip, and the
Master is what the stream and the recording carry. Buses and mixes let you send different sound to
different places.

## Group tracks on a bus

A bus is a strip that other tracks feed into, with its own effects and fader: one fader for all your
guests, say.

1. In the Audio Mixer, click **+** and choose **Bus**. A strip named **Bus 1** appears, marked
   **BUS**.
2. On each track you want in it, click the output button under its effects (**→ Master**) and pick
   the bus.

A bus goes to the **Master** too, or into another bus. Choose **Sends only** for a track or bus that
should reach nothing but the mixes it sends to.

Select a bus to see its settings in the Inspector: **Output**, **Pan**, **Record**, its sends and
its effects.

## Build a mix

A mix is a separate output: a version of your sound for headphones, a Twitch VOD, a guest on a call,
or a destination that mustn't carry your music. Tracks reach a mix through **sends**.

1. Click **+** and choose **Mix**. A strip named **Mix 1** appears, marked **MIX**.
2. On each track (or bus) that should be in the mix, find the mix under **SENDS** and click the dot
   beside it. The dot turns green and a level slider appears.
3. Drag the slider to set how loud the track is in this mix, from −60 to +6 dB. It starts at 0 dB;
   double-click it to go back.

Beside the slider, **POST** means the send follows the track's fader. Click it to switch to **PRE**:
the send is taken before the fader, so moving the fader doesn't change this mix. Use **PRE** for a
monitor mix.

A mix has its own fader, effects and **Balance**. The Inspector says how many strips send to it.

### Where a mix goes

| Where | How |
|---|---|
| **A destination** | In **Outputs**, edit the destination. Under **Picture & sound**, set **Audio** to the mix instead of **Master**. |
| **Twitch's VOD track** | For a Twitch destination, set **VOD track** to a mix. Live viewers hear the stream; VODs and clips keep the mix, for example one without copyrighted music. **Off** at first. |
| **The recording** | In **Settings › Recording › Multitrack audio**, pick it under **Mixes in the video file** (below). |
| **Another output device** | In the mix's Inspector, set **Also plays on** to a device: a guest's headphones, a speaker in the room, an interface's outputs. **Nowhere else** at first. |
| **The Master too** | Switch on **Into Program too**, or choose **Into Program too** from the button on the mix's strip. Use it for an effects return, such as a shared reverb. |

### A shared reverb

1. Add a mix and put a **Reverb** on it, with **Mix** at 100%.
2. Switch on **Into Program too**.
3. Send each voice to it, at a lower level for less reverb.

### A mix-minus for a remote guest

A guest on a call needs to hear everyone except themselves, or they hear their own echo. Add a mix,
send every track to it except the guest's own, and set **Also plays on** to the output device that
carries it to the guest.

## Mixer templates

**Settings › Audio › Start from a template** sets up the mixer in one step. It replaces the mixer's
tracks, buses and mixes; your scenes stay, and **Undo** brings the old mixer back. Click **Use**
beside a template:

| Template | What it sets up |
|---|---|
| **Streaming** | **Mic** with Voice Clarity, **Desktop audio**, and **Music** (an app, at −12 dB) that ducks when you talk. A **VOD (no music)** mix, and a limiter on the Master. |
| **Podcast** | A track per mic (**Host**, **Guest 1**…), each with Voice Clarity, a **Guests** bus, a **Remote guest** app track and a **Mix-minus**. A compressor and limiter on the Master. Every track recorded to its own file, and a loudness target of −16 LUFS. |
| **Music** | **Vocal** and **Instrument**, both in your headphones, a **Reverb** bus, a limiter on the Master, 24-bit files of each track, and the 128-frame buffer for low delay. |
| **Gaming** | **Mic**, plus **Game** and **Chat** apps as tracks (chat also in your headphones), a **No chat** mix, and a limiter on the Master. |

The Podcast template gives each input of an audio interface with three or more inputs its own mic
track, and Music does the same for an interface with two or more. Otherwise they use the default
microphone. App tracks start empty: pick the app from each strip's source button.

## Record each track to its own file

For editing later, Lightair can write every track as its own audio file beside the video.

1. Open **Settings › Recording**.
2. Under **Multitrack audio**, switch on **Each track to its own file**.
3. To choose which tracks, switch on **REC** on their strips (or **Record to its own file** in a
   track's Inspector, **Record** on a bus). With none marked, every track is recorded.

The files are WAV, lined up to the sample, and appear in the [Library](/desktop/record-and-edit/library)
with the recording.

| Setting | Choices |
|---|---|
| **Mixes in the video file** | Up to five of your mixes, as extra audio tracks after the program. MOV and MKV keep them all. Shown once you have a mix. |
| **Each track to its own file** | Off at first. |
| **Audio only** | The track files and the program mix, with no video: for podcasts and music. |
| **Format** | **24-bit** (the default; opens in every editor and DAW) or **32-bit float** (can't clip: for music). |
| **Record** | **Before effects** (the clean sources, to process later), **After effects** (the default: with each track's effects, at full level) or **As mixed** (with faders and pan). |

:::note
The audio buffer can't change while multitrack files are recording. Change it after the recording
ends.
:::

## Related

- [The audio mixer](/desktop/audio/mixer)
- [Record](/desktop/record-and-edit/record)
- [Destinations](/desktop/go-live/destinations)
