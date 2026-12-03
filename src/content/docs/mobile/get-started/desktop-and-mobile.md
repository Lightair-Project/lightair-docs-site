---
title: How desktop and mobile work together
description: What Lightair Live and Lightair Editor do with Lightair on your computer, what works on the phone alone, and where your recordings and projects go.
inShort:
  - "Remote and Camera need Lightair on your computer. Studio and Lightair Editor work on the phone alone."
  - "One pairing serves both apps on a device, over your own network, encrypted and checked against the computer's identity."
  - "Lightair Editor opens desktop takes and projects, and sends edits and exports back to the computer's Library."
sidebar:
  label: Desktop and mobile
  order: 3
---

Lightair on your Mac or PC is the studio. The mobile apps either work with it or on their own.

| What you want | App and mode | Needs the computer |
|---|---|---|
| Switch scenes, mix audio, read chat and go live from across the room | Lightair Live › [Remote](/mobile/live/remote) | Yes |
| Use the phone's camera and microphone as a layer in your show | Lightair Live › [Camera](/mobile/live/camera) | Yes |
| Stream or record from the phone, with scenes and overlays | Lightair Live › [Studio](/mobile/live/studio) | No |
| Edit video, add zooms and captions, export | [Lightair Editor](/mobile/editor/first-project) | No, but it opens desktop takes when paired |

## The connection

- The phone finds Lightair on your local network and connects to it directly. Nothing goes through a Lightair server.
- The connection is encrypted and checked against the identity the computer gave the phone when it paired, so another computer can't pretend to be yours.
- Lightair on the computer must be open, with **Settings › Remote API › Let other apps control Lightair** turned on.
- The computer asks you to **Allow** each new phone. You can remove one any time in **Settings › Remote API**, under **Phones**.

To reach your computer from outside your home network, Lightair Live can use a second address: in Lightair Live's **Settings › Computers**, tap the computer and, under **When you're away**, enter the computer's address on your VPN or tailnet, or a port your router forwards to it. The connection stays encrypted and checked as at home.

## Several phones on one computer

Several phones can pair with one computer and use Remote at the same time. Each sees the others' changes as they happen. Remote's **Deck** is kept on the computer, so every phone shows the same buttons.

## From the computer to the phone

- **Takes, recordings, clips and projects.** With Lightair Editor paired, each computer's media appear in its Library under the computer's name. Bring one over to edit it. See [Open desktop takes and send edits back](/mobile/editor/desktop-round-trip).
- **Clips you saved on the computer.** In Remote, **Desktop clips** lists them: trim one, export it, share it, or open it in Lightair Editor.
- **Projects for Studio.** In Studio, **Import a project › From a paired computer…** brings a project's scenes and layers to the phone. Layers a phone can't draw are kept and shown as placeholders.

## From the phone to the computer

- **Edits.** Lightair Editor sends a take's or project's edit back to the computer it came from. If it changed on the computer too, both are kept: yours is saved beside it as a copy.
- **New projects and exports.** Lightair Editor can send a project made on the phone, or an exported video, to a paired computer. It appears in that computer's Library.
- **While you edit.** The computer's Library marks an item **Being edited on *your phone*** until the phone sends it back.

## On the phone alone

Studio and Lightair Editor need no computer and no account. Studio's recordings and clips stay on the phone, and Lightair Editor lists them under **Lightair recordings**, so you can edit what you streamed.

From Lightair Live's Home, **Edit recordings** opens Lightair Editor.

## Related

- [Pair with your computer](/mobile/get-started/pairing)
- [Control Lightair from your phone](/desktop/control-and-automate/phone-remote)
- [Library](/desktop/record-and-edit/library)
