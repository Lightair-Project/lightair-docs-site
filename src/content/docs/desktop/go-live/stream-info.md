---
title: Stream title and category
description: The Stream panel shows each channel as its platform sees it, live or not, with title, category and viewers, and changes the title and category from Lightair.
inShort:
  - "Open **Window › Stream**. Each destination with a **Chat** channel set gets a row showing what its platform shows now."
  - "Click **Edit** on a row to change the stream's title and category; on YouTube, its description too."
  - "**Open dashboard** opens the platform's own stream dashboard in a Lightair window, signed in."
where:
  - "Window › Stream"
  - "Settings › Connections › Official sign-in"
sidebar:
  order: 5
  label: Title and category
---

The **Stream** panel lists your channels, one row each, as their platforms show them: live or
not, the title, the category, how many are watching and how long you've been live. While a
destination is sending, its row also shows how the stream is going.

## Show your channels

The panel lists a channel for each destination whose **Chat** field names one.

1. Open **Window › Outputs** and click a destination.
2. Under **Connection**, type your channel in **Chat** (for example your Twitch login).
3. Click **Save**, then open **Window › Stream**.

Until a destination has a channel, the panel says **No channels yet**.

Each row shows:

- The platform and its state: **Live**, **Not live**, **Looking…** while it's being read, or
  **No details** when the platform didn't answer (the reason is underneath).
- The stream's title.
- The category, how many are watching ("120 watching") and how long it's been live.
- While a destination sends to that channel: "Sending 5980 kbps · 0.0% frames dropped", or
  **Reconnecting…**, **Starting…** or **Stopped:** with the reason. Green is fine, amber means
  some frames are dropped, red means many are dropped or the bitrate has collapsed.

The rows are read again every 30 seconds while the panel is on screen, and not at all while it's
hidden.

## Change the title and category

1. Click **Edit** on the channel's row.
2. Type the new **Title** and **Category or game**. On YouTube there's a **Description** field too.
3. Click **Save**.

The category is matched by name: the platform picks the closest one it has, and the row says what
was saved. **Edit** is offered for:

| Platform | How Lightair changes it |
|---|---|
| **YouTube** | Signed in under **Settings › Connections › Official sign-in**: title, description and category. |
| **Twitch**, **Kick** | Signed in there, or signed in on the platform's own page through the destination's **Sending** row. |
| **X** | Signed in there. X can't rename a live broadcast, so the title is kept and used the next time you go live. X has no category. |

## Open the platform's dashboard

**Open dashboard** opens the platform's own stream dashboard in a Lightair window, signed in as
you, for anything Lightair doesn't change itself: tags, thumbnails, privacy and the rest. It's
offered for Twitch, YouTube, Kick, TikTok, Bilibili, CHZZK and SOOP.

## Related

- [Destinations](/desktop/go-live/destinations)
- [Chat](/desktop/chat-and-widgets/chat)
- [When a stream drops](/desktop/go-live/when-a-stream-drops)
