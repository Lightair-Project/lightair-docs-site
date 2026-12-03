---
title: Stream from your phone
description: Go live from Lightair Live's Studio to one platform or several at once, with checks before you start, quality that follows the network, heat handling and clips.
inShort:
  - "Tap Go live in Studio's top bar. Add a destination, choose a quality, check the list, then tap Go live on it."
  - "Destinations at the same quality and frame rate share one encode, so several platforms cost little more than one."
  - "If the network weakens or the phone gets hot, Studio lowers the quality, keeps the stream going and says what it did."
  - "End asks before it stops anything. Privacy covers the picture and mutes the mic."
where:
  - "Studio › Go live"
  - "Studio › Stats & issues"
sidebar:
  label: Go live from your phone
  order: 4
---

Build your show first in [Studio](/mobile/live/studio). Going live sends it to the destinations you turn on.

## Open Go live

Tap **Go live** in Studio's top bar. The sheet has three parts:

- **Where**: the destinations, each with a switch.
- **Quality**: how sharp the stream is and how much upload it needs.
- **Record on this phone too**: keeps a recording on the phone while you stream. On iPad it reads **Record on this iPad too**.

The line at the bottom shows whether you're ready, with the checks in a few words. Tap it for **Details**: every check, how the stream will be encoded, and your platform accounts. The button names what will happen: **Go live on YouTube**, or **Go live on 3 destinations**.

The first time, a card asks **Tell you if the stream stops?** **Turn on** lets Lightair Live send one notification if the stream or a recording stops while you're in another app.

## Add a destination

1. Tap **Add a destination**.
2. Tap **Platform** and pick one, or search. **Custom address** is for any other server.
3. Choose a **Server**. **Automatic** picks one for you; for platforms that support it, **Automatic (the nearest)** finds the closest when you go live. **Paste an address** takes one from your platform's dashboard.
4. Paste the **Stream key**. **Find your *platform* stream key** opens the page where the platform shows it. If you're signed in to the platform, turn on **Use my *platform* account** instead, and Lightair Live fetches the key when you go live.
5. Tap **Save**.

The stream key is kept on the phone, in the Keychain on iPhone and iPad. Anyone with it can stream to your channel.

For YouTube with your account, **Who can watch** sets the broadcast to **Anyone (public)**, **Anyone with the link (unlisted)** or **Only you (private)**. Lightair Live makes the broadcast when you go live, with the title from Stream info, and ends it when you stop.

### A custom address

With **Custom address**, choose the **Protocol**:

| Protocol | Address |
|---|---|
| **RTMP or RTMPS** | Starts with `rtmp://` or `rtmps://`. RTMPS is the encrypted form. |
| **SRT** | Starts with `srt://`. Put the stream id and passphrase in the address, as `?streamid=…&passphrase=…`. |
| **Bonded (SRTLA)** | Starts with `srtla://`. One stream over Wi-Fi and mobile data together, to an SRTLA receiver you run. |
| **WHIP (WebRTC)** | Starts with `https://`. The WHIP address from your server or service, with an optional bearer token. |

### Each destination's own settings

| Setting | Choices |
|---|---|
| **Quality** | **Same as the show**, or a quality of its own |
| **Format** | When the project has both formats: **The one on screen**, or the other |
| **Network** | **Automatic**, **Wi-Fi only**, **Mobile data only** |
| **Delay** | **None**, 5, 10, 30, 60 or 120 seconds, to catch a slip before viewers see it |
| **Give up reconnecting** | **Keep trying**, **After 30 s**, **After 2 min**, **After 10 min** |
| **Frame rate** | **Same as the show**, **30 fps**, **25 fps**, **15 fps** |

If a platform is vertical and you send it a landscape stream (or the other way round), the sheet warns that it gets bars and offers to send the other format.

Swipe a destination for **Edit**, **Duplicate** and **Delete**. Its menu also has **Move up**, **Move down** and **Match settings**, which copies another destination's settings.

### Test destination

**Test destination** streams nowhere. Use it to rehearse: everything runs as if you were live. Its menu can pretend a slower upload, to see what viewers would get on a weak network.

## Quality

| Quality | Picture | Upload |
|---|---|---|
| For a weak connection or mobile data | 540p | 1.8 Mbps |
| Good for most Wi-Fi | 720p | 3.5 Mbps |
| The sharpest; needs a steady upload | 1080p | 6 Mbps |

The middle one is the default.

## Several destinations at once

Turn on as many destinations as you like. Destinations at the same quality and frame rate share one encode; each different one is encoded separately, which uses more of the phone. The details show how many encodes the plan needs. If the phone can't encode them all, Go live says so and suggests giving destinations the same quality.

## The checks

| Check | What it looks at |
|---|---|
| **Network** | Wi-Fi, wired or mobile data, and roughly how much a stream uses. On mobile data it offers a lower quality. |
| **Battery** | The charge and about how many hours of streaming it gives. Under 20% it asks you to plug in. |
| **Temperature** | Cool, warm or hot. When hot, it offers a lower quality. |
| **Storage** | Free space, when you record too. An hour of recording takes about 7 GB. |
| **Low Power Mode** | On iPhone: when it's on, the phone may slow the camera and encoder. |

Only a missing destination stops you going live; the other checks warn.

## Sign in to platforms

In Go live, tap the status bar at the bottom to open **Details**, then **Platform accounts** under **Accounts**. Sign in to the platforms listed there, such as Twitch and YouTube. Sign-in happens on the platform's own page: Lightair Live never sees your password. Signed in, Lightair Live can fetch your stream key, set the stream's title and category, and read your chat.

## While you're live

The top bar shows the **Live** badge with the timer, a health chip and, when recording, the recording time. The chip shows the bitrate when all is well, and turns to **Needs attention** or **Failing** when something isn't. Tap it for **Stats & issues**: each destination's state and bitrate, frames dropped, and controls to stop one destination or start it again.

Under the picture:

- **Mic** mutes your microphone.
- **Audio** opens the mixer.
- **Privacy** covers the picture and mutes the mic. Holding two fingers still on the picture does it too.
- **Clip** saves the last 30 seconds. Touch and hold it to save the last 15, 30 or 60 seconds.
- **Looks** and **Layers** work as off air.

Clips and recordings are saved on the phone, and appear in Lightair Editor under **Lightair recordings**.

### When the network changes

Studio watches each destination. When the network slows down, it lowers the bitrate, and then the picture size, so the stream stays watchable; when the network recovers, it goes back up. If the connection drops, it reconnects without ending the stream (**Reconnecting in 5 s**). Each step is said in a line on screen.

### When the phone gets hot

As the phone heats up, Studio eases off in order: the preview runs slower, costly effects turn off, the stream drops to 30 frames a second, then to a lower quality. If it's too hot for too long, a recording stops first to keep the stream going. When the phone cools, everything comes back.

### Leaving the app

- **iPhone and iPad:** while you're away from Lightair Live, viewers see your Be right back card and your microphone keeps going. A **Screen** layer keeps streaming your screen and overlays instead.
- **Android:** the stream keeps going. End it from Studio.

## End the stream

Tap **End**. Lightair Live asks **End the stream?** and names what will stop; choose **End stream**, or **Keep streaming**.

## Related

- [Studio mode](/mobile/live/studio)
- [Stream to several platforms at once](/desktop/go-live/several-platforms)
- [Troubleshooting](/mobile/help/troubleshooting)
