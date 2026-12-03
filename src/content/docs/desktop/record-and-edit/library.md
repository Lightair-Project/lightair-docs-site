---
title: The Library
description: Find every recording, Studio take, clip, multitrack recording and export by workspace and day, play it, open it in the Editor, or tidy it up.
inShort:
  - "The Library lists everything Lightair recorded or exported, by workspace and by day."
  - "Open it with **Library** at the top of the window, or <kbd>mac Ctrl+1</kbd> on a Mac and <kbd>win Alt+1</kbd> on Windows."
  - "Double-click an item to play it; right-click for **Open in Editor**, **Rename…**, **Move to workspace** and more."
  - "Nothing is deleted outright. **Move to Trash…** asks first, and you can put the files back."
where:
  - "Library"
  - "View › Library"
sidebar:
  order: 4
---

Every recording, take, clip and export lands in the Library as soon as it finishes. The files stay
where they were recorded; the Library keeps track of them.

## Open the Library

Lightair's window has three places, switched at the top: **Library**, **Live** and **Editor**.

- Click **Library**.
- Or press <kbd>mac Ctrl+1</kbd> on a Mac, <kbd>win Alt+1</kbd> on Windows (**Live** and **Editor** are
  2 and 3).
- On a Mac, **View › Library**.

## Find an item

- **Workspaces** are listed down the side. Pick one to see its items, or **All recordings** for
  every workspace's.
- Items are cards grouped by day (**Today**, **Yesterday**, then the date), newest first. Each
  shows a still, its length, the time it started, its kind and, for recordings of several
  canvases or takes, what it holds.
- The kind filters along the top: **All**, **Recording**, **Studio take**, **Clip**,
  **Multitrack audio** and **Export**.
- The search field looks in titles, file names and marker names.

A bookmark badge on a card shows how many markers the item has.

## Play, open and tidy

Double-click a card to play it in Lightair's own player. Right-click a card for:

| Action | What it does |
|---|---|
| **Play** | Plays it in the Library. |
| **Open in Editor** | Adds it to the project open in the [Editor](/desktop/record-and-edit/editor-basics) (a new one if none is open). |
| **Show in Finder** / **Show in Explorer** | Shows its files. |
| **Rename…** | Changes its title in the Library. |
| **Duplicate** | Makes a copy. |
| **Move to workspace** | Moves it to another workspace's Library. |
| **Export package…** | Studio takes only: copies the take, with its edit, into a folder you choose, to give or keep. |
| **Locate…** | Only when its files are missing: points the Library at the folder they moved to. |
| **Move to Trash…** / **Move to Recycle Bin…** | Moves its files to the Trash (Recycle Bin on Windows) after asking. It leaves the Library; you can put the files back from there. |

### Several at once

<kbd>Mod</kbd>-click cards to add them one by one, Shift-click to pick a run, or drag a box
around them in the space between cards. A bar shows how many are
selected, with **Open in Editor**, **Move to Trash…** and **Clear**.

## What's inside a take

A Studio take's card has **What's inside**. Expand it to list the take's parts: each screen,
camera and audio track. Beside each part:

- **Use in the Editor** adds only that part to the Editor.
- **Export its file…** copies its file into a folder you choose.

## Missing files

If you move or rename recordings outside Lightair, their cards say **Missing**. Right-click one
and choose **Locate…**, then pick the folder they're in now. Lightair finds every missing file in
that folder.

## Bring in older recordings

**Add existing recordings…** at the bottom of the side list adds the video and audio files and
the Studio takes in a folder you choose to the selected workspace's Library. The files stay where they are.

## Being edited on a phone

When Lightair Editor on a phone or tablet has checked out an item, its card says **Being edited
on** and the device's name. See [Desktop round trip](/mobile/editor/desktop-round-trip).

## From the command line

```sh
lightair call clips.list
```

See [clips.list](/developers/remote-api/clips.list) and [takes.list](/developers/remote-api/takes.list).

## Related

- [Record your show](/desktop/record-and-edit/record)
- [Editor basics](/desktop/record-and-edit/editor-basics)
