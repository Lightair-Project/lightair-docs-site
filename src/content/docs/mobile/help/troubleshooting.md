---
title: Troubleshooting Lightair Live and Lightair Editor
description: "Fixes for common problems in Lightair Live and Lightair Editor: a computer that won't pair, a camera that won't connect, a stream or an export."
inShort:
  - "Most pairing problems come from the network. The phone and computer must share a Wi-Fi network, with Lightair open and Settings › Remote API turned on."
  - "On iPhone and iPad, both apps need Local Network access to find your computer."
  - "A message on screen usually names the fix. The sections below explain the common ones."
sidebar:
  label: Troubleshooting
  order: 1
---

## The phone doesn't find the computer

The phone shows **No computers found yet**, or pairing fails.

- Open Lightair on the computer. In **Settings › Remote API**, turn on **Let other apps control Lightair**. Until then, the **Phones** group says **Turn on the remote API first**.
- Put both on the same Wi-Fi network.
- On iPhone and iPad, allow **Local Network** for the app: in the phone's Settings, under **Privacy & Security › Local Network**, turn on Lightair (or Lightair Editor). Lightair Editor says **Lightair Editor can't reach your network** when it's off.
- Some office, school and hotel networks keep devices apart. Tap **Enter the computer's address instead** and type its address, or use a network you control.
- If the computer says **Port 4456, which phones use, is taken by another app**, quit the other app and try again.

## Pairing doesn't finish

- **The code ran out.** A pairing code works once, for two minutes. Choose **Pair a phone** on the computer again.
- **The computer didn't ask to allow the phone.** Look for its question on the computer's screen; it waits about a minute. If it timed out, pair again.
- **Couldn't pair.** Tap **Try again**, and check the network as above.
- **The identity words don't match.** Stop: the phone has found a different computer. Pair from the computer's QR code instead.
- **It answered with a different identity than it advertised.** Pair from the computer's code instead of the list.
- **Camera access is off.** Scanning needs the camera. Pair from the list with the six words, or allow the camera in Settings.
- **Lightair Editor: the clipboard has no Lightair link.** On the computer, choose **Pair a phone**, then **Copy link** again, and paste it into the field that appears.
- **Pairing expired** (Lightair Editor), or the computer no longer knows the phone: tap **Pair again**.

## Remote

- **Remote shows a warning instead of the live bar.** The computer can't be reached, or Lightair on it has closed. Remote reconnects when it's back.
- **Deck or Chat says to update the computer.** That computer's Lightair is older than the phone's. Update Lightair on the computer.
- **It doesn't work away from home.** In Lightair Live's **Settings › Computers**, tap the computer and enter its address on your VPN or tailnet under **When you're away**.

## Camera mode

- **The layer says to turn on the remote API.** On the computer, turn on **Settings › Remote API › Let other apps control Lightair**.
- **The layer waits for the phone.** On the phone, tap the camera under **Your computers** on Home to open Camera mode.
- **Lightair needs the camera to be one.** The camera is off for Lightair: allow it in the phone's Settings.
- **The computer went away. Reconnecting…** The phone lost the network or the computer. It reconnects by itself.
- **USB unplugged: back on Wi-Fi…** The cable came out; the picture carries on over Wi-Fi.
- **This phone can't encode** a size or codec. In the layer's Inspector, choose H.264 or a smaller **Picture**.
- **Camera mode closed.** It ends when you leave the app, because the system takes the camera from apps in the background. Open it again from Home.
- **The picture lags.** Turn **Stabilisation** off; Standard and Cinematic add latency.

## Studio

- **Camera is off for Lightair** or **Microphone is off for Lightair.** Tap **Open Settings** and allow it. Until then, the camera layer shows a card instead of your picture.
- **This phone can't go live like this.** It can't encode every destination as set. Give destinations the same quality and frame rate so they share one encode.
- **A destination didn't start.** The others wait. Choose **Continue without it** or **Stop all**, then check its address and key.
- **The address is wrong.** RTMP addresses start with `rtmp://` or `rtmps://`, SRT with `srt://`, bonded with `srtla://`, WHIP with `https://`.
- **It says to sign in again.** Open Go live's **Details**, then **Platform accounts**, and sign in.
- **The stream is soft or drops in size.** The network is slow and Studio lowered the quality to keep it going. Move to steadier Wi-Fi, or choose a lower quality before you go live.
- **The phone is hot.** Studio eases off in steps and says which. Let it cool, or stream at a lower quality. If it stays too hot, it stops a recording first to keep the stream going.
- **Viewers saw Be right back.** On iPhone and iPad, leaving the app covers the picture. Stay in Lightair Live, or add a **Screen** layer, which keeps streaming in the background.
- **Low Power Mode is on.** It can slow the camera and the encoder. Turn it off in the phone's Settings.

## Lightair Editor

- **A clip is marked Missing.** Its file isn't on the device. It's left out of the picture and the sound until it's back.
- **A WebM or MKV clip is black on iPhone or iPad.** Its video is VP9, which plays from iOS 26.2. Convert it to H.264 first, or use a newer iOS. See [Formats on iPhone, iPad and Android](/mobile/editor/supported-formats).
- **There isn't room for an export.** The sheet says how much it needs. Free some space, or choose **Smaller file**.
- **The export paused.** On iPhone and iPad, it carries on when you come back to the app.
- **The export is the proxies' size.** Tap **Bring the originals over** before you export.
- **Its files aren't on the computer.** The computer's Library lists the item, but its files are gone from the computer.
- **No words were heard.** The clip has no speech Lightair Editor could hear. On Android, captions need Android 14 or later.
- **A voice-over won't record.** The microphone is off for Lightair Editor: allow it in the phone's Settings.

## Related

- [Pair with your computer](/mobile/get-started/pairing)
- [Troubleshooting Lightair Desktop](/desktop/reference/troubleshooting)
