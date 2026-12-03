---
title: Install Lightair
description: What Lightair needs on a Mac or a Windows PC, where to download it, and what the setup asks the first time you open it.
inShort:
  - "Lightair runs on macOS 14 or later on Apple silicon, and on Windows 10 22H2 or Windows 11 (x64)."
  - "On a Mac, drag Lightair from the disk image to Applications. On Windows, unzip it anywhere and run `lightair.exe`."
  - "The first time it opens, a short setup looks at your computer and recommends a canvas, bitrate and recording settings."
  - "Updates come from **Settings › About**. Nothing installs until you choose **Install and restart**."
where:
  - "Lightair › Set Up for This Computer…"
  - "Settings › General › Set up for this computer"
  - "Settings › About › Updates"
sidebar:
  order: 1
---

## Check your computer

| | Needs | Download |
|---|---|---|
| **macOS** | macOS 14 or later, Apple silicon | `Lightair-<version>.dmg`, signed and notarized |
| **Windows** | Windows 10 22H2 or Windows 11, x64 | `Lightair-<version>-windows-x64.zip`, portable |

Both downloads are on [Lightair's releases page](https://github.com/Lightair-Project/lightair/releases/latest).
Everything Lightair runs is inside the download: there's nothing else to install first.

## Install on a Mac

1. Open `Lightair-<version>.dmg`.
2. Drag **Lightair** to **Applications**.
3. Open Lightair from Applications.

macOS asks for each permission the first time Lightair needs it, not all at once. See
[Permissions](/desktop/get-started/permissions) for what each one is for.

## Install on Windows

1. Unzip `Lightair-<version>-windows-x64.zip` wherever you like. It holds a folder called
   **Lightair**.
2. Open the folder and run `lightair.exe`.

The Windows version is portable: it runs from wherever you put the folder. To remove it, delete
the folder.

## The setup at first launch

The first time Lightair opens on a computer, a setup sheet with three steps opens over the
window.

1. **Two questions.** **What will you do?**: **Stream**, **Record** or **Both**. **What's on
   screen most?**: **Games, fast motion** (60 fps) or **Talking, slides** (30 fps).
2. **What your computer has.** The processor, memory, graphics, video encoders, displays,
   cameras and microphones Lightair found, and which permissions are allowed. Click a permission
   that isn't allowed yet to ask for it, or to open its page in the system's settings. **Test upload** measures your connection
   for about eight seconds against Cloudflare's speed test; nothing about you or your computer is
   sent. Streams are planned to use three quarters of what it measures.
3. **Recommended settings.** Each recommendation shows the current value, the new one and why,
   with a switch to leave it out. They can cover the **Canvas**, **Stream bitrate**, **Outputs
   with their own quality**, **Twitch Enhanced Broadcasting**, **Recording**, **Canvas previews**
   and **New cameras**. Settings that already suit your computer are listed as already right.

Click **Apply _n_ changes** (or **Done**, when nothing needs changing) to make them, as one step
you can undo. **Not now** on the first step
closes the setup without changing anything; it won't open at launch again.

While you're live or recording, the recommendations wait: apply them once the stream or
recording stops.

### Run the setup again

Run it whenever your computer, displays or connection change:

- **Settings › General › Run setup**.
- The command palette (<kbd>Mod+K</kbd>): **Set up for this computer**.
- On a Mac, **Lightair › Set Up for This Computer…** in the menu bar.

## Updates

Lightair checks for a new release at launch and every few hours. To see what's available, open
**Settings › About**: under **Updates**, **What's new** opens the release notes and **Install and
restart** downloads it, checks it, and opens the new version.

Lightair only installs an update when you click **Install and restart**. To stop it checking on
its own, turn off **Check for updates automatically**; **Check now** still works.

Builds you make yourself don't update themselves. To build Lightair from source, follow the
instructions in [its repository](https://github.com/Lightair-Project/lightair#build-from-source).

## Related

- [Your first show](/desktop/get-started/first-show)
- [Permissions](/desktop/get-started/permissions)
- [A tour of the window](/desktop/get-started/tour)
