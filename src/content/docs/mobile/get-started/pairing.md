---
title: Pair with your computer
description: Pair Lightair Live or Lightair Editor with Lightair on your computer using a QR code, six words or a link, allow it on the computer, and remove it later.
inShort:
  - "On the computer, open Settings › Remote API and choose Pair a phone. Scan the QR code with Lightair Live, then choose Allow on the computer."
  - "No camera on the phone? Pick the computer under Found on this network and type the six words it shows."
  - "Lightair Editor pairs with a link: Copy link on the computer, then Paste link in the Editor."
  - "Remove a phone in Settings › Remote API, under Phones. It can't connect again until it pairs again."
where:
  - "Settings › Remote API › Phones › Pair a phone"
  - "Home › Pair a computer"
sidebar:
  label: Pair with your computer
  order: 2
---

Pairing connects a phone or tablet to Lightair on your Mac or PC, on your own network. One pairing lets Lightair Live use Remote, and lets Lightair Editor bring over your takes and projects. Nothing goes through anyone else's server.

## Before you start

1. Open Lightair on your computer.
2. In **Settings › Remote API**, turn on **Let other apps control Lightair**. Pairing waits for it: until then the **Phones** group says **Turn on the remote API first**.
3. Put the phone on the same Wi-Fi network as the computer.

## Pair Lightair Live with the QR code

1. On the computer, open **Settings › Remote API**. Under **Phones**, choose **Pair a phone**. A QR code appears.
2. On the phone, open Lightair Live and tap **Pair a computer** on Home (or **Pair another computer** if one is paired already).
3. Tap **Scan the code** and point the camera at the QR code.
4. On the computer, Lightair asks **Allow *your phone* to control Lightair?** Choose **Allow**.

The phone opens Remote straight away, and the computer appears on Home under **Your computers**.

The code works once and lasts two minutes; the panel counts down. Choose **Pair a phone** again for a new one, or **Done** to put it away.

On iPhone and iPad, Lightair Live first asks to find devices on your local network. It looks only for Lightair. Allow it, or pairing can't find the computer.

## Pair without the camera

### With six words

1. On the computer, choose **Pair a phone**. Under the QR code, Lightair shows six words to type, and the words the phone should show for this computer.
2. On the phone, tap **Pair a computer**. Under **Found on this network**, tap **Pair** next to your computer.
3. Check that the phone shows the same identity words as the computer. If they're different, stop: it isn't your computer.
4. Type the six words and tap **Pair**.
5. Choose **Allow** on the computer.

### With an address

If the computer isn't listed, tap **Enter the computer's address instead** and type its address on your network, such as `192.168.1.20`. Lightair uses port 4456 unless you add another (`192.168.1.20:4456`). Then pair with the six words as above.

### With a link

For a device that can't scan the screen, choose **Copy link** on the computer and open the link on the device.

## Pair Lightair Editor

Lightair Editor pairs with the same panel, using the link:

1. On the computer, open **Settings › Remote API** and choose **Pair a phone**, then **Copy link**.
2. Get the link to the phone or tablet (for example with the shared clipboard between your devices).
3. In Lightair Editor, open **Your computers** from the Library, choose **Pair a computer**, then **Paste link**. If the clipboard holds no Lightair link, a field appears to paste it in.
4. The Editor says **Say yes on *your computer*** with the end of its code. Choose **Allow** on the computer.

## What a pairing can do

What a phone may do depends on how it was paired. The computer lists each phone with its kind.

| Paired from | Kind | What the phone can do |
|---|---|---|
| **Pair a phone** in Settings | control | Everything in Remote: scenes, audio, chat, going live, recording. Lightair Editor's round trip. |
| A **Phone camera** layer's code | camera | Send its camera and microphone to that one layer. Nothing else. |

See [Camera mode](/mobile/live/camera) for pairing as a camera.

## Several computers

Pair with as many computers as you like. Each one is a card on Home under **Your computers**, with its state: **Live**, **Recording**, **Ready** or **Not running**. Tap one to open Remote on it.

## Remove a pairing

- **On the computer:** in **Settings › Remote API**, under **Phones**, choose **Remove** next to the phone. A phone the computer hasn't seen for six months is marked **Not seen for 6 months: remove it?**
- **In Lightair Live:** touch and hold the computer's card on Home and choose **Forget this computer**, or use **Settings › Computers**.
- **In Lightair Editor:** in **Your computers**, open the computer's menu and choose **Forget**.

After a pairing is removed, the phone can't connect until it pairs again with a new code.

## Related

- [How desktop and mobile work together](/mobile/get-started/desktop-and-mobile)
- [Remote mode](/mobile/live/remote)
- [Troubleshooting](/mobile/help/troubleshooting)
