---
title: System requirements
description: What Lightair Desktop needs on a Mac or a Windows PC, which features need more, and what the mobile apps and the Stream Deck plugin need.
inShort:
  - "Lightair runs on macOS 14 or later on Apple silicon, and on Windows 10 22H2 or Windows 11 (x64)."
  - "The AI co-host, voice isolation and voice-phrase automations are macOS only. The virtual camera needs Windows 11 on a PC."
  - "Lightair Live and Lightair Editor run on iOS and iPadOS 17 or later, and on Android 10 or later."
where:
  - "Settings › General › Set up for this computer"
  - "Settings › Permissions"
sidebar:
  order: 5
---

## Lightair Desktop

| | Needs |
|---|---|
| **macOS** | macOS 14 or later, on Apple silicon |
| **Windows** | Windows 10 22H2 or Windows 11, x64 |

Everything Lightair runs comes in the download: there's nothing else to install first. See
[Install](/desktop/get-started/install).

To see how your computer suits Lightair, run **Settings › General › Run setup**. It lists your
processor, memory, graphics, video encoders, displays, cameras and microphones, measures your
upload, and recommends a canvas, bitrate and recording settings for them.

### Video encoders

| Encoder | On a Mac | On Windows |
|---|---|---|
| **H.264** | The Mac's media engine | The graphics card's own encoder (NVENC, AMF or Intel Quick Sync) |
| **HEVC** | The Mac's media engine | Where the graphics card has one |
| **AV1** (Editor export) | Software | The graphics card's, where it has one (GeForce RTX 40, Radeon RX 7000, Intel Arc); otherwise software |
| **ProRes 422** | The Mac's media engine | Not available (Lightair can still open ProRes files) |
| **x264** | Software, on the processor | Software, on the processor |

Encoders a computer can't use are greyed out in **Settings › Recording**. Nothing needs installing: the graphics card's decoders and encoders come with its driver, and Windows needs no Store video extensions. See [Supported video and sound formats](/desktop/reference/supported-formats).

## Features with extra needs

| Feature | Needs |
|---|---|
| [AI co-host](/desktop/control-and-automate/ai-cohost) | macOS. An API key or a subscription for its brain and, to speak, a voice service or the Mac's own voice. Using the computer needs the **Input monitoring** and **Accessibility** permissions. |
| Voice isolation | macOS. A one-time download per model, from **Settings › Audio**. Best on a Pro or Max chip. |
| **A phrase you say** automations | macOS: speech is recognised on the Mac. |
| [Virtual camera](/desktop/go-live/virtual-camera) | macOS 14, or Windows 11. |
| Screen and app capture | On a Mac, the **Screen recording** permission. |
| Zooms that follow clicks, and drawn keys | On a Mac, the **Input monitoring** permission. |
| [NDI output](/desktop/go-live/ndi-and-rtsp) | NDI Tools installed on the computer. |
| [Stream Deck plugin](/desktop/control-and-automate/stream-deck) | Elgato's Stream Deck app, version 6.5 or later. |
| [MIDI](/desktop/control-and-automate/midi) | A MIDI controller the computer recognises. |
| Recording | Free disk space. The Go Live review warns below 5 GB where recordings are saved. |

See [Permissions](/desktop/get-started/permissions) for what each permission is for.

## Network

- **Streaming:** an upload that carries your bitrate, with room to spare. The setup measures it and
  plans streams at three quarters of what it measures.
- **Phones and tablets:** on the same network as the computer. They connect on port 4456.
- **Remote control, Stream Deck and OBS tools:** port 4455 on the computer, changeable in
  **Settings › Remote API**.

## Lightair Live and Lightair Editor

| | Needs |
|---|---|
| **iPhone and iPad** | iOS or iPadOS 17 or later |
| **Android phones and tablets** | Android 10 or later |

Pairing with Lightair on your computer needs both on the same network. See
[Install Lightair Live and Lightair Editor](/mobile/get-started/install).

## Related

- [Install](/desktop/get-started/install)
- [Permissions](/desktop/get-started/permissions)
- [Troubleshooting](/desktop/reference/troubleshooting)
