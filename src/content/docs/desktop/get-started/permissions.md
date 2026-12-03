---
title: Permissions
description: Each macOS permission Lightair asks for and what uses it, how to check and allow them in Settings › Permissions, and the two Windows asks for.
inShort:
  - "macOS asks for each permission the first time Lightair needs it. Nothing is asked up front."
  - "Settings › Permissions shows every permission, whether it's allowed, what uses it, and a button to allow it."
  - "After allowing screen recording or input monitoring, macOS may ask you to quit and reopen Lightair."
  - "On Windows, only the camera and microphone have privacy switches."
where:
  - "Settings › Permissions"
sidebar:
  order: 4
---

## Check what's allowed

1. Open **Settings** (<kbd>Mod+,</kbd>).
2. Choose **Permissions**.

Under **What Lightair needs**, each permission shows what uses it and where it stands:

| Status | Meaning |
|---|---|
| **Allowed** | Lightair can use it. |
| **Not asked yet** | The system hasn't asked you. Click **Allow…** to ask now. |
| **Not allowed** | You refused it, or it isn't on yet. Click **Open Settings** to go to its page in System Settings and switch Lightair on. |
| **Asked on first use** | macOS doesn't say until Lightair uses it, and asks you then. |
| **Checked while the app is open** | It's about another app, which isn't open now. |

The page updates while it's open, so you can see a change as soon as you make it in System
Settings. The setup that runs at first launch also lists the permissions and asks for the
missing ones; see [Install Lightair](/desktop/get-started/install).

## What each permission is for on a Mac

| Permission | What uses it |
|---|---|
| **Screen recording** | Display, window and app capture, and their thumbnails in the pickers. |
| **Camera** | Camera objects and the camera effects. |
| **Microphone** | Microphones in the mixer, in recordings and in streams. |
| **System audio recording** | Desktop audio and app audio. macOS asks the first time either is captured. |
| **Input monitoring** | Clicks and typing in screen captures: zooms that follow your clicks, clicks drawn on the pointer, the clicks and keys a Studio take keeps, and widgets that show your keys and mouse. |
| **Accessibility** | Screen zoom telling typing in a text field from other keys, and finding the text caret. The AI co-host, when it uses the computer. |
| **Control Spotify and Music** | The **Now playing** widget. Checked while Spotify or Music is open. |
| **Bluetooth** | Signing in with a passkey on your phone. macOS asks the first time. |
| **Local network** | Elgato Key Lights, other devices on your network, and remote control from them. macOS asks the first time. |

You only need the ones for what you use. A show without screen captures never needs screen
recording; without input monitoring, zooms in a screen capture don't follow clicks, but
everything else works.

:::note
After you allow **Screen recording** or **Input monitoring** in System Settings, macOS may ask you
to quit and reopen Lightair before it takes effect.
:::

## Allow one you refused

macOS asks for a permission only once. If you clicked **Don't Allow**:

1. Open **Settings › Permissions** in Lightair.
2. Click **Open Settings** beside the permission. System Settings opens at the right page.
3. Switch on **Lightair** in the list.
4. Reopen Lightair if macOS asks you to.

## On Windows

Windows has privacy switches for desktop apps only for the camera and the microphone, so the
**Permissions** page lists just those two:

| Permission | What uses it | Where it is in Windows |
|---|---|---|
| **Camera** | Camera objects and the camera effects. | **Settings › Privacy & security › Camera** |
| **Microphone** | Microphones in the mixer, in recordings and in streams. | **Settings › Privacy & security › Microphone** |

With the switch for desktop apps off, a camera shows black and a microphone stays silent.
**Open Settings** opens the right page. Screen capture, desktop audio, input and the network
need no permission on Windows.

## Related

- [Install Lightair](/desktop/get-started/install)
- [Captures](/desktop/build-your-show/captures)
- [Troubleshooting](/desktop/reference/troubleshooting)
