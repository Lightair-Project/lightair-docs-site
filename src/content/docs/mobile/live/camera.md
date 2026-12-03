---
title: Camera mode
description: Use your phone as a camera and microphone in Lightair on your computer, over Wi-Fi or USB, with lenses, focus, exposure, tally and control from the computer.
inShort:
  - "On the computer, add Add Object › Capture › Phone camera. Its layer shows a pairing code."
  - "On the phone, tap Pair a computer and scan that code, then choose Allow on the computer. Camera mode opens."
  - "A red border on the phone means its picture is live. The layer's Inspector on the computer sets quality, lens, zoom, focus and the torch."
where:
  - "Add Object › Capture › Phone camera"
  - "Home › Pair a computer"
sidebar:
  label: Camera
  order: 2
---

Camera mode sends the phone's camera and microphone to one Phone camera layer in Lightair on your computer. The phone's microphone arrives as a track of its own in the mixer, in step with the picture.

## Connect a phone as a camera

1. On the computer, make sure **Settings › Remote API › Let other apps control Lightair** is on. The layer says so if it isn't.
2. Choose **Add Object › Capture › Phone camera**. Lightair adds the layer and a track for the phone's microphone, and shows a pairing code in the layer's Inspector.
3. On the phone, open Lightair Live and tap **Pair a computer** (or **Pair another computer**), then scan the code.
4. On the computer, Lightair asks **Allow *your phone* to be the camera for "*layer*"?** Choose **Allow**.

Camera mode opens on the phone, and the picture appears in the layer. The phone is now listed under **Your computers** on Home: tap it to open Camera mode again later.

A phone paired as a camera can only send its picture and sound to that layer. It can't control the show. To use the same phone as a remote too, pair it again from **Settings › Remote API › Pair a phone**.

For more than one phone, add a Phone camera layer for each and pair each phone with its own layer. In the Inspector, **Pair another phone** pairs a different phone with the layer, and **Forget** unpairs one.

## Wi-Fi or USB

The phone sends its picture over Wi-Fi. An iPhone or iPad can use a USB cable instead: plug it into the computer, and trust the computer on the phone if it asks. The top of the phone's screen says **Wi-Fi** or **USB**. If the cable comes out, the picture goes back to Wi-Fi.

On Windows, USB needs Apple's Mobile Device Service, which comes with Apple's device software.

## On the phone

The viewfinder fills the screen. The top shows the computer's name and the connection, and a tally pill:

| Tally | Border | Means |
|---|---|---|
| **Live** | Red | The picture is on program while the computer streams or records. |
| **On program** | White | The picture is on program, but nothing is live. |
| **Staged** | Grey dashes | The scene is staged in the computer's Studio mode. |
| **Standby** | None | The picture isn't in the program. |

- **Pinch** to zoom. **Tap** the picture to focus and expose there.
- **Lenses**: when the phone has more than one, pick one under the picture. Switching keeps the picture going.
- **Controls** opens **Zoom**, **Exposure**, **Auto white balance** and **Colour temperature**, **Lock focus**, **Torch**, and **Stabilisation** (**Off**, **Standard**, **Cinematic**). Stabilisation adds latency: the picture reaches the computer later. On iPhone and iPad, **Center Stage** is here too when the camera has it.
- **Lock** keeps the picture in its current orientation; **Unlock** lets it turn with the phone.
- **Screen off** turns the screen black to save battery and heat. The camera keeps sending, and a dim dot shows the tally. Tap to wake.

Camera mode ends if you leave the app, because the system takes the camera away from apps in the background.

## On the computer

Select the Phone camera layer. Its Inspector says whether the phone is connected, at what bitrate, and the phone's battery and temperature.

| Setting | Choices | Default |
|---|---|---|
| **Picture**: size | 720p, 1080p, 1080p60, 4K | 1080p |
| **Picture**: codec | H.264, HEVC | H.264 |
| **Picture**: bitrate | 6 Mb/s, 12 Mb/s, 20 Mb/s | 12 Mb/s |
| **Orientation** | **As held**, **Landscape**, **Portrait** | As held |
| **Lens** | The phone's lenses | The phone's choice |

While the phone is connected, the Inspector also sets **Stabilisation** (Off, Standard, Cinematic; Standard and Cinematic add latency), the **Zoom** (1×, 2×, 3×, 5×), locks or frees focus, exposure and white balance under **Camera**, and turns the **Torch** on or off. The phone shows the same values.

**Lowest latency (needs good light)** makes the phone's camera expose for a shorter time and raise its gain instead: pictures arrive a few milliseconds sooner, but get noisier in dim light.

## When the phone gets hot

If the phone heats up, Lightair eases off and says so on the phone's screen. When it's very hot, it turns the screen off to keep the camera going.

## Related

- [Captures](/desktop/build-your-show/captures)
- [Pair with your computer](/mobile/get-started/pairing)
- [Troubleshooting](/mobile/help/troubleshooting)
