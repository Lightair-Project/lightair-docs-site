---
title: Activity
description: The Activity panel lists this stream's follows, subs, donations, cheers and raids from every platform, with totals, replayed alerts and test events.
inShort:
  - "**Window › Activity** lists follows, subs, donations, cheers and raids from every channel you've connected, newest first."
  - "Click **Show its alert again** on a row to replay it in your alert box. **Skip alert** moves on to the next one waiting."
  - "The **Test** buttons send a fake event to every widget and automation, to try your setup before you go live."
  - "Tips from Streamlabs, StreamElements and Ko-fi arrive here once you connect them in **Settings › Connections**."
where:
  - "Window › Activity"
  - "Settings › Connections › Tips and donations"
sidebar:
  order: 2
---

The **Activity** panel is the timeline of what your audience does during a stream: follows, subs
and memberships, donations and other paid messages, cheers and raids, from every platform at
once. The newest event is at the top, and the panel keeps the latest 200.

Activity reads the same channels as the Chat panel. To fill it, give your destinations a channel
in their **Chat** field: see [Chat from every platform](/desktop/chat-and-widgets/chat).

## Read the panel

Each row shows the platform's icon, an icon for the kind of event, who it was from and what they
did ("NightOwl followed", "Mochi raided with 40", a donation with its amount), any message they
sent with it, and how long ago it happened. Test events are dimmed and marked **test**.

The line at the top adds up this stream so far: follows, subs and raids, and the totals of each
currency people gave, such as bits, TikTok coins, Kicks or a currency like USD. Before anything
happens it says **Nothing yet this stream**.

Twitch channel points redemptions show here too when you're signed in to Twitch under
**Settings › Connections › Official sign-in**.

## Replay or skip an alert

- **Show its alert again** (the arrow at the end of a row): sends that event to your widgets
  again, so your **Alert box** plays its alert once more. Use it for a thank-you you missed or a
  moment worth repeating. The replay counts as a test, so widgets that leave tests out, such as
  the **Subathon timer**, don't count it twice.
- **Skip alert**: ends the alert on screen so the next one shows. While alerts are queued, the
  button says how many are waiting: **Skip alert (3 waiting)**.

Alerts never overlap: each **Alert box** shows one at a time and the rest wait their turn.

## Send a test event

The **Test** row has a button for each kind of event: **Follow**, **Subscription**, **Donation**,
**Cheer** and **Raid**. Each sends a made-up event as if it came from the platform of your first
destination (Twitch when you have none).

A test from Activity reaches everything: every widget that reacts to that kind of event, and
every automation it triggers. It also shows up in the Activity list. To try one widget alone,
use **Send a test** in that widget's Inspector instead: see
[Widgets](/desktop/chat-and-widgets/widgets#try-it-with-a-test).

:::caution
If you're live, a test event plays on stream like a real one.
:::

## Connect tip services

Donations from tip services arrive like any other event: in Activity, alert boxes, goals and
automations.

1. Open **Settings › Connections** and find **Tips and donations**.
2. Copy the token or link from the service's own site:

   | Service | What to copy |
   |---|---|
   | **Streamlabs** | Its Socket API token: streamlabs.com › Settings › API Settings › API Tokens |
   | **StreamElements** | Its JWT token: streamelements.com › Account › Channels › Show secrets |
   | **Ko-fi** | Its stream alerts link: ko-fi.com › Stream Alerts › Copy the link (the one for OBS) |

3. Click **Paste token** (for Ko-fi, **Paste stream alerts link**). The row says **Connected**.

Lightair keeps the token in the system's credential store and never shows it again. Ko-fi needs no
server or webhook: tips, memberships and shop orders all come through its link. To stop, click
**Disconnect**.

## Related

- [Chat from every platform](/desktop/chat-and-widgets/chat)
- [Widgets](/desktop/chat-and-widgets/widgets)
- [Automations](/desktop/control-and-automate/automations)
