---
title: Stream to several platforms at once
description: Send one show to YouTube, Twitch, Kick and other services together, share encoders between them, and start or stop each destination on its own.
inShort:
  - "Add one destination per platform in **Outputs**. **Go live** starts every one whose switch is on, in the order of the list."
  - "Destinations with the same canvas, quality and sound share one encoder. **Match settings of…** makes one share with another."
  - "While live, each row's button and switch start or stop that destination alone; the others carry on."
where:
  - "Window › Outputs"
  - "Settings › General › Going live"
sidebar:
  order: 2
  label: Several platforms
---

There's no limit on destinations. Each one has its own canvas, quality and sound, and its own
switch for whether **Go live** includes it.

## Choose which destinations go live

1. Add a destination for each platform in **Window › Outputs** (see
   [Destinations](/desktop/go-live/destinations)).
2. Turn on the switch at the end of each row you want to include. A row that's off is dimmed and
   reads **Skipped**.
3. Click **Go live** in the title bar.

You can also tick destinations in and out in the [Go Live review](/desktop/go-live/go-live-review),
or right-click a row and choose **Skip when going live** or **Use when going live**.

## Share encoders

Every encoder costs processing power. Destinations with the same canvas, quality settings and
audio mix share one encoder, so two platforms at the same settings cost what one does.

When two or more destinations are on, a line under **Streaming** counts them: "3 destinations ·
2 encoders" (while live, "Live on 3 · 2 encoders"). Click it to see each encoder's settings and
which destinations use it.

A destination's settings say who it shares with ("Shares an encoder with YouTube.") or which
setting keeps it apart ("Own encoder: its bitrate differs from YouTube's."). To make it share:

1. Click the destination to open its settings.
2. Under **Quality**, open **Match settings of…** and pick another destination.
3. Click **Save**.

That copies the other destination's canvas, quality, audio mix and adaptive bitrate. The same
choice is in a row's right-click menu as **Match settings of** followed by a name.

:::note
A destination with **Adaptive bitrate** on always has an encoder of its own, because it changes
its bitrate as its connection allows. So does one at its own frame rate.
:::

## The start order

**Go live** starts the included destinations one at a time, in the order of the list, and waits
for each to come up before starting the next. Drag rows, or use **Move up** and **Move down** in
a row's right-click menu, to change the order.

If one doesn't come up (the server refuses its key, or doesn't answer in 15 seconds), the start
pauses and a sheet says "*name* didn't start" with the reason. The destinations before it are
live; the ones after it haven't started. Choose:

- **Continue without it**: start the rest.
- **Try again**: start that destination again.
- **Stop all**: stop everything started so far.

To start them all at the same moment instead, turn on **Settings › General › Going live › Start
every destination together**.

## Start or stop one while live

While you're live, every destination can be started or stopped without touching the others:

- The button on the row stops a destination that's sending, or starts one that isn't.
- The switch means "send here": turning it on starts the destination, turning it off stops it
  and leaves it out next time.
- Right-click a row for **Stop**, **Restart** or **Start now**.
- A destination added while live starts at once. Removing a live one stops it first.

A shared encoder keeps running while any destination still uses it.

When you're not live, a row's button is **Go live to this destination only**: it starts just that
one.

## End the stream

Click the red **Live** button in the title bar. With **Settings › General › Ask before ending a
stream** on (as it starts), it reads **Click again to end**: click again within 3 seconds to end
every destination.

## From the command line

Start or stop one destination by name, leaving the others as they are:

```sh
lightair call output.start '{"output": "Kick"}'
```

See [output.start](/developers/remote-api/output.start) and
[output.set_enabled](/developers/remote-api/output.set_enabled). In **Settings › Shortcuts**,
**Start or stop destination 1** to **4** follow the order of the list.

## Related

- [Destinations](/desktop/go-live/destinations)
- [The Go Live review](/desktop/go-live/go-live-review)
- [When a stream drops](/desktop/go-live/when-a-stream-drops)
