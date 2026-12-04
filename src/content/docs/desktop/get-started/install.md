---
title: Install Lightair
description: What Lightair needs on a Mac or a Windows PC, where to download it, and what the setup asks the first time you open it.
inShort:
  - "Lightair runs on macOS 14 or later on Apple silicon, and on Windows 10 22H2 or Windows 11 (x64)."
  - "On a Mac, drag Lightair from the disk image to Applications. On Windows, run the installer; if Windows warns that it's unrecognized, choose **More info**, then **Run anyway**."
  - "The first time it opens, a short setup looks at your computer and recommends a canvas, bitrate and recording settings."
  - "Updates come from **Settings › About**. Nothing installs until you choose to, and never while you're live or recording."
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
| **Windows** | Windows 10 22H2 or Windows 11, x64 | `Lightair-<version>-windows-x64-setup.exe`, an installer |

Both downloads are on [Lightair's releases page](https://github.com/Lightair-Project/lightair/releases/latest).
Everything Lightair runs is inside the download: there's nothing else to install first.

## Install on a Mac

1. Open `Lightair-<version>.dmg`.
2. Drag **Lightair** to **Applications**.
3. Open Lightair from Applications.

macOS asks for each permission the first time Lightair needs it, not all at once. See
[Permissions](/desktop/get-started/permissions) for what each one is for.

## Install on Windows

1. Run `Lightair-<version>-windows-x64-setup.exe`.
2. If Windows says it protected your PC, choose **More info**, then **Run anyway**. Lightair's
   Windows installer isn't code-signed yet, so Windows doesn't recognize it; it's the file from
   Lightair's releases page.
3. Choose whether to install for everyone on this computer (Windows asks for an administrator)
   or only for you, then follow the steps.

Lightair is then in the Start menu. To remove it, use **Settings › Apps › Installed apps** in
Windows; your settings and workspaces in `%APPDATA%\Lightair` stay.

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

While you're live, recording or using the virtual camera, the button is **Install on quit**
instead: the update downloads and is checked now, and installs when you quit Lightair. Lightair
never installs an update on its own. To stop it checking, turn off **Check for updates
automatically**; **Check now** still works.

Builds you make yourself don't update themselves. To build Lightair from source, follow the
instructions in [its repository](https://github.com/Lightair-Project/lightair#build-from-source).

## Related

- [Your first show](/desktop/get-started/first-show)
- [Permissions](/desktop/get-started/permissions)
- [A tour of the window](/desktop/get-started/tour)
