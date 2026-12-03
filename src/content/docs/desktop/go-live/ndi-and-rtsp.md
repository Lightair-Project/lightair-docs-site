---
title: NDI and RTSP outputs
description: Send the program to other apps and computers on your network as an NDI source, or serve it over RTSP for VLC, hardware decoders and video walls.
inShort:
  - "Turn on **Settings › Streaming › NDI › Send the program over NDI**. The program appears on the network as an NDI source called Lightair, with its sound."
  - "NDI needs NDI's runtime on this computer, which comes with NDI Tools from ndi.video."
  - "Turn on **Settings › Streaming › RTSP › Serve the program over RTSP**, then open the address it shows, `rtsp://<this computer>:8554/live`, in a player."
where:
  - "Settings › Streaming › NDI"
  - "Settings › Streaming › RTSP"
sidebar:
  order: 8
  label: NDI and RTSP
---

Both send the program, the picture of the primary canvas that viewers would see, to other
machines on your local network. They're for production setups: another computer recording or
mixing, a monitor wall, a hardware decoder. Both work on macOS and Windows, run alongside
streaming and recording, and are turned back on when Lightair next opens.

## Send over NDI

1. Install NDI Tools from [ndi.video](https://ndi.video/tools/) if you haven't. Lightair uses
   NDI's runtime but doesn't include it.
2. Open **Settings › Streaming** (<kbd>Mod+,</kbd>).
3. Under **NDI**, turn on **Send the program over NDI**. It reads **As “Lightair”**.

Other NDI apps on the network now list a source called Lightair, with the program's picture and
the master mix's sound.

If NDI's runtime isn't installed, turning it on says that NDI isn't installed on this computer.

To bring an NDI source from the network into a scene, add it as an object: see
[Captures](/desktop/build-your-show/captures).

NDI® is a registered trademark of Vizrt NDI AB.

## Serve over RTSP

1. Open **Settings › Streaming**.
2. Under **RTSP**, turn on **Serve the program over RTSP**. The row shows its address, such as
   `rtsp://192.168.1.20:8554/live`.
3. Open that address in the player: VLC, a hardware decoder, a video wall or another app.

Lightair serves H.264 video and AAC sound from encoders of its own (it reuses one already running
when one fits). The video is sent over the RTSP connection itself (RTP over TCP), so players set to
receive over UDP only won't play it.

The server listens on port 8554. If another app already has that port, turning it on says
**Port 8554 is taken by another app**.

:::caution
Anyone on your network who knows the address can watch the program. There's no password.
:::

## Related

- [Virtual camera](/desktop/go-live/virtual-camera)
- [Canvases](/desktop/build-your-show/canvases)
- [Settings](/desktop/reference/settings)
