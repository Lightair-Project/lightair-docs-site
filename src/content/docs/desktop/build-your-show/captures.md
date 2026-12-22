---
title: Captures
description: Show a camera, a display, a window or app, a phone, an NDI source, another app's picture or another computer in a scene, and what each needs.
inShort:
  - "Add captures from **Add Object › Capture**. Pick the type, then the device, display, window or source."
  - "To switch a capture to another device or window later, select it and click **Change** in the Inspector's **Source**."
  - "iPhone or iPad by cable, **Syphon** and **Camera over USB** are Mac only. Game capture is Windows only."
where:
  - "Hierarchy › Add object › Capture"
  - "Inspector › Source › Change"
  - "Settings › Camera"
sidebar:
  order: 3
---

Captures bring in pictures from outside Lightair: cameras, screens, phones and other apps. Add
one from the **Capture** group of **Add Object** (click **+** in the **Hierarchy**). See
[Objects](/desktop/build-your-show/objects) for how adding works.

## The capture types

| Type | What it shows | Platforms |
|---|---|---|
| **Camera** | A webcam or capture card, or another app's virtual camera | Mac, Windows |
| **Display** | Everything on one screen | Mac, Windows |
| **Window** | One window, even when other windows cover it | Mac, Windows |
| **App** | Every window of one app | Mac, Windows |
| **iPhone or iPad** | Its screen and sound, by cable | Mac |
| **Phone camera** | A phone's camera and microphone over Wi-Fi, from Lightair Live | Mac, Windows |
| **Syphon** | A picture another app shares, with transparency | Mac |
| **NDI** | A camera, computer or app sending NDI on your network | Mac, Windows |
| **Another computer** | Another computer's Lightair or OBS, sent over the network by SRT | Mac, Windows |
| **Camera over USB** | A mirrorless or DSLR camera's live view, without a capture card | Mac |

**Browser**, **Avatar** and **AI co-host** are also in the Capture group. See
[Media, text and graphics](/desktop/build-your-show/media-text-and-graphics#browser),
[Avatars](/desktop/build-your-show/avatars) and [AI co-host](/desktop/control-and-automate/ai-cohost).

## Camera

1. Choose **Camera**. Every connected camera is listed.
2. Click one.

If none is listed, connect a webcam, capture card or phone and open the list again. Another app's
virtual camera is listed with the others; on a Mac it's marked **Virtual camera**.

New cameras start with the defaults in **Settings › Camera**: **Resolution** (**Best**, **720p**,
**1080p** or **4K**; 1080p unless you change it) and **Beauty on**, which adds the Beauty effect
to every new camera. Cameras you've already added keep their own settings.

A camera's own microphone is off in the mixer at first. Turn on **Sound in the mixer** in the
camera's **Source** section to give it a strip.

To give a camera a look (skin smoothing, makeup, light, background), see
[Camera looks](/desktop/build-your-show/camera-looks).

## Display, Window and App

1. Choose **Display**, **Window** or **App**.
2. Each is shown as a live thumbnail. Type in the search field to filter, then click one.

On Windows, you pick an app by one of its windows.

A display capture leaves Lightair's own windows out of the picture. To show them, for a tutorial
on Lightair itself, turn on **Show Lightair's windows** in the object's **Source** section.

To capture something else later, click **Change** in **Source**. The picker there switches
between **Display**, **Window** and **App**. On Windows it also has **Game**, which captures a
game without a window to pick: **Any full-screen application**, or a game you choose.

On a Mac, screen captures need the Screen Recording permission. See
[Permissions](/desktop/get-started/permissions).

### Zoom and clicks

A screen can zoom in where you click, live, and show a larger, smoothed pointer with click
effects. Select the screen and turn on **Zoom and clicks** in its Inspector. It's kept for that
screen in that scene: the same screen can look different in another scene, and with two screens
in a scene, a click zooms the one it landed on.

| Setting | Choices |
|---|---|
| **Zoom** | **Off**, **On clicks** (zooms in where you click and follows the pointer, then back out once you stop), **Always** (stays in, following the pointer), **Toggle** (a key you set turns following on and off) |
| **How far** | **1.5×**, **2×**, **2.5×**, **3×** |
| **Stays in** | How long a click zoom stays in, 0.5 to 8 seconds |
| **Typing** | Typing into a text field zooms in too, at its caret |
| **Motion** | **Focused**, **Balanced** or **Smooth** |
| **Cameras that shrink** | Tick a camera of the scene and it gets smaller, towards its nearest corner, while the screen is zoomed in. **Shrink to** sets how small |
| **Pointer** | **As captured**, **Drawn** (Lightair draws it as a **Pointer**, **Dot** or **Ring**, with size, smoothing, hiding when still, tilt while moving and colour), or **Hidden** |
| **Clicks** | **None**, **Circle** or **Ripple**, and a **Sound** when a raw take plays |
| **Keys** | Shows the keys you press over the screen: shortcuts or all keys, their style, place and size |
| **Badge by your pointer** | While viewers see the zoom, a badge by your pointer says so. Only you see it |

On a Mac, following clicks needs the Input Monitoring permission, and zooming only when you type
into a text field needs Accessibility. The section links to each with **Allow in Settings…**.

## iPhone or iPad

Mac only.

1. Connect the iPhone or iPad to the Mac with a cable.
2. Unlock it, and tap **Trust** if it asks.
3. Choose **iPhone or iPad**. It shows in the list a few seconds later. Click it.

Its screen and its sound come in together: the object gets a strip in the mixer.

## Phone camera

A phone running Lightair Live's Camera mode becomes a camera, with its microphone as a track.

1. Turn on the remote API in **Settings › Remote API**. Phone cameras need it.
2. Choose **Phone camera**. A pairing code appears.
3. On the phone, open **Camera** in Lightair Live and pair. See
   [Pairing](/mobile/get-started/pairing).
4. Allow the phone when Lightair asks whether it may be the camera for this object.

The Inspector shows the phone's state ("Live from…" with its bitrate, or "Waiting for…"), its
battery, and the picture asked for: **Picture** (size and frame rate, **H.264** or **HEVC**, and
bitrate) and **Orientation** (**As held**, **Landscape** or **Portrait**). While the phone is
connected it also offers what that phone supports: **Stabilisation**, **Lens**, **Zoom**,
**Focus**, **Exposure**, **White balance** and **Torch**. If
the phone drops out, the object shows a dark slate until it reconnects by itself.

## Syphon

Mac only. Apps such as VTube Studio, Resolume and TouchDesigner can share their picture, with
transparency.

1. Turn on Syphon output in the other app (VTube Studio: **Settings › Syphon/Spout**).
2. Choose **Syphon**. Every app sharing now is listed. Click one.

## NDI

NDI needs NDI's own runtime, which Lightair doesn't include. If it's missing, the list says
**NDI isn't on this computer** with **Get NDI Tools**; install NDI Tools and sources appear.

1. Choose **NDI**. Sources on your network appear as they start.
2. Click one.

If a source doesn't show, it must be on the same network. On a Mac, Lightair also needs Local
Network access (**System Settings › Privacy & Security › Local Network**); on Windows, the
firewall must let Lightair through. The object's Inspector shows whether its source is on the
network now.

NDI® is a registered trademark of Vizrt NDI AB.

## Another computer

Shows another computer's picture and sound, sent here over SRT.

1. Choose **Another computer**. Lightair starts listening on a port of its own, and the object's
   Inspector shows the address to send to, such as `srt://192.168.1.20:9100`.
2. On the other computer, send to that address. In Lightair: **Outputs › Add**, with a custom
   address (see [Destinations](/desktop/go-live/destinations)). In OBS: **Settings › Stream**,
   service **Custom**.

Each **Another computer** object listens on its own port, from 9100 up.

## Camera over USB

Mac only. Shows a mirrorless or DSLR camera's live view through libgphoto2, which Lightair doesn't
include. If it isn't installed, Lightair says so: install it with Homebrew (`brew install
libgphoto2`), then add the object again. Lightair uses the first camera libgphoto2 finds.

## Change a capture's source

Select the object and click **Change** in the Inspector's **Source** section, or right-click it
and choose **Change source…**. The source changes in every scene that shows it.

When a workspace opens on another computer, a display, window or camera that isn't there shows
**Not available** with **Pick another**.

## Related

- [Objects](/desktop/build-your-show/objects)
- [Permissions](/desktop/get-started/permissions)
- [Camera looks](/desktop/build-your-show/camera-looks)
