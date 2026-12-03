---
title: Virtual camera
description: Use Lightair as a camera in Zoom, Meet, FaceTime, Teams or a browser, showing the scene on air or a scene of its own, from any canvas.
inShort:
  - "Click the camera button in the title bar to start the virtual camera. In the other app, choose **Lightair Virtual Camera**."
  - "The ⌄ menu beside it picks what it shows, the scene on air or one scene, and on which canvas."
  - "On a Mac, install it once by opening **Lightair Virtual Camera** in Applications and allowing it in System Settings. On Windows 11, choose **Install Lightair Virtual Camera…** in the ⌄ menu."
where:
  - "Title bar › Virtual camera"
sidebar:
  order: 7
---

The virtual camera makes your show a camera other apps can pick: video calls, browsers, anything
that takes a webcam. It's picture only; it has no sound.

## Start it

1. Click the camera button in the title bar: at the right, just before Settings, on a Mac; at
   the left, just after Settings, on Windows. It turns green while it's on.
2. In the other app's camera list, choose **Lightair Virtual Camera**.

Hover over the button to see what it's showing and the name to pick in other apps. Click it again
to stop. Starting and stopping it doesn't affect your stream or recording.

## Choose what it shows

Open the ⌄ menu beside the camera button:

- **Shows**: **Scene on air** follows whatever's on air, or pick one scene to show that scene
  whatever's on air. A call can see your camera scene while the stream shows something else.
- **Canvas**: with more than one canvas, the canvas it comes from, at that canvas's size.

The menu also has **Start** or **Stop**, and ends with the name to pick in other apps.

There's one virtual camera: choosing another canvas moves it there.

## Install it

### On a Mac

The camera is a macOS camera extension, installed once:

1. Open **Lightair Virtual Camera** in your Applications folder.
2. When it asks, open **System Settings › General › Login Items & Extensions › Camera
   Extensions** and switch on **Lightair Virtual Camera**. The installer's window updates when
   it's on and says **Ready**.

Until it's installed, starting the camera says to open Lightair Virtual Camera in Applications.
If OBS's virtual camera is installed and Lightair's isn't, Lightair sends to **OBS Virtual
Camera** instead, and the menu tells you to pick that name.

### On Windows

The virtual camera needs Windows 11.

1. Open the ⌄ menu beside the camera button.
2. Choose **Install Lightair Virtual Camera…**. Windows asks for an administrator's approval once.
3. Click the camera button to start it.

On Windows the camera is always 1920×1080 at up to 30 fps, so send it a landscape canvas.

## From the command line

```sh
lightair call vcam.start
```

See [vcam.start](/developers/remote-api/vcam.start); `vcam.stop`, `vcam.toggle` and
`vcam.status` work the same way.

## Related

- [Scenes](/desktop/build-your-show/scenes)
- [Canvases](/desktop/build-your-show/canvases)
- [NDI and RTSP](/desktop/go-live/ndi-and-rtsp)
