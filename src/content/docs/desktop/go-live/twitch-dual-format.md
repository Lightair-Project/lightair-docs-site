---
title: Twitch Dual Format
description: Send your landscape and vertical canvases to Twitch as one broadcast, so phones held upright get the vertical picture full screen.
inShort:
  - "Dual Format sends one Twitch broadcast with two pictures; computers and TVs get the landscape one, phones held upright the vertical one."
  - "Open the Twitch destination in **Outputs** and turn on **Dual Format**. The workspace needs a vertical canvas."
  - "At **Go live**, Twitch plans the stream's settings for this computer. Without a usable plan, Lightair sends landscape only and says why."
where:
  - "Window › Outputs › a Twitch destination › Dual Format"
sidebar:
  order: 3
---

Twitch's Dual Format carries a landscape picture and a vertical picture in one broadcast. Twitch
shows the landscape picture on computers and TVs and the vertical one on phones held upright.
Lightair sends both from your canvases through Twitch's Enhanced Broadcasting, which plans the
encodes for each stream.

## Turn it on

1. Make sure the workspace has a vertical canvas. If it hasn't, the **Dual Format** card says
   **Dual Format needs a vertical canvas.**: click **Add vertical canvas**. See
   [Canvases](/desktop/build-your-show/canvases).
2. In **Window › Outputs**, click your Twitch destination.
3. In the **Dual Format** card, turn on **Dual Format**.
4. Click **Save**.

The destination itself must send a landscape canvas, over RTMP or RTMPS (its **Server** on
**Automatic (nearest)** or one of Twitch's servers). Its row then ends with **Dual Format**.

Twitch puts its own chat and controls over the vertical view, so keep what matters in the middle
of the vertical canvas.

## What it needs

Dual Format needs about 12.5 Mbps of upload at 1080p, or 14 Mbps at 1440p. Without Twitch's
server-side transcode, which Partners and some Affiliates get, it needs about 13.5 Mbps, because
your computer sends the lower qualities too.

## What happens at Go live

When the destination starts, Lightair asks Twitch for its plan: the encodes to run, from this
computer's chip, memory and canvases. Then:

- **Twitch approves**: the destination starts with both pictures.
- **Twitch adds a caution**: a prompt shows "*name*: a note on Dual Format" with Twitch's words.
  **Go live anyway** starts with the plan; **Cancel** leaves this destination off while the
  others carry on.
- **Twitch refuses, or the plan can't run here** (it names an encoder this computer doesn't
  have, or a canvas that's gone): the destination goes live as usual, landscape only.

After a go-live that went landscape only or came with a caution, the **Dual Format** card shows
**Last Go live: landscape only** or **Last Go live: Twitch's note**; its ⓘ gives the reason in
full.

## Limit what Twitch plans

Click **More** in the **Dual Format** card for two caps. Both start on **Auto**, where Twitch
decides from this computer and the canvases.

| Setting | Choices | What it does |
|---|---|---|
| **Most upload** | **Auto**, **6 Mbps**, **8 Mbps**, **10 Mbps**, **12.5 Mbps** | The most upload Twitch's plan may use |
| **Most video tracks** | **Auto**, **2**, **3**, **4**, **5** | The most encodes this computer runs for the stream. Fewer is lighter; Twitch makes the rest where it can |

With Dual Format on, Twitch's plan sets the encodes, so the destination's own **Quality**
settings aren't what's sent.

## The VOD track

Separately from Dual Format, a Twitch destination's **Picture & sound** card has **VOD track**:
a second mix Twitch keeps in your VODs and clips instead of the stream's sound. Live viewers hear
the stream; the VOD can get, say, a mix without copyrighted music. See
[Mixes and tracks](/desktop/audio/mixes-and-tracks).

## Related

- [Destinations](/desktop/go-live/destinations)
- [Canvases](/desktop/build-your-show/canvases)
- [Stream to several platforms at once](/desktop/go-live/several-platforms)
