---
title: A tour of the window
description: Lightair's window, Library, Live and Editor, its panels and layouts, the command palette, undo, and what the status bar tells you.
inShort:
  - "The switch at the top moves between **Library**, **Live** and **Editor**."
  - "Every panel is in the **Window** menu. Drag a panel's tab to dock it elsewhere or into a window of its own."
  - "<kbd>Mod+K</kbd> opens the command palette. On Windows, which has no menu bar, it's where the menus' commands are."
  - "Every change can be undone (<kbd>Mod+Z</kbd>); the status bar names what was undone."
where:
  - "View › Library, Live, Editor"
  - "View › Layout"
  - "View › Command Palette…"
  - "Window › Reset Layout"
sidebar:
  order: 3
---

## The three places

The switch in the middle of the title bar moves between three places. Each has a shortcut:

| Place | What it's for | Mac | Windows |
|---|---|---|---|
| **Library** | Every recording, Studio take, clip and export, by workspace and by day. Workspaces are opened and created here. | <kbd>mac Ctrl+1</kbd> | <kbd>win Alt+1</kbd> |
| **Live** | The show: scenes, the canvas, the mixer, outputs. | <kbd>mac Ctrl+2</kbd> | <kbd>win Alt+2</kbd> |
| **Editor** | Editing recordings and takes on a timeline. | <kbd>mac Ctrl+3</kbd> | <kbd>win Alt+3</kbd> |

On a Mac the **View** menu has the same three. **File › New Workspace…** (<kbd>Mod+N</kbd>) and
**File › Open Workspace…** (<kbd>Mod+O</kbd>) take you to the Library.

## The title bar

From left to right, around the switch: **Record** and the arrow that chooses what it records,
**Go live**, and the gear for **Settings** (<kbd>Mod+,</kbd>). While recording, pause, marker
and **Continue in a new file** buttons appear beside **Record**. While you're live, **Go live**
turns red and shows the time.

## Panels

Live's window is made of panels. The canvas is always in the middle; the rest dock around it.
At first the **Hierarchy** sits over **Scenes** on the left, **Outputs** and **Chat** over the
**Inspector** on the right, and the **Audio Mixer** with **Assets** below. The others start hidden.

The **Window** menu lists every panel, in four groups. A checkmark means it's showing:

- **Scenes**, **Hierarchy**, **Inspector**, **Assets**
- **Audio Mixer**, **Soundboard**
- **Outputs**, **Chat**, **Activity**, **Stream**
- **Rundown**, **Notes**, **Automations**, **PTZ**, **Packages**, **Plugin panels**

Choosing a panel that's showing brings it to the front. Choosing a hidden one opens it in a
window of its own. On Windows, type **Window:** in the command palette to get the same list.

The Editor has its own panels in its **Window** menu while it's in front: **Media**, **Looks**,
**Canvas**, **Inspector**, **Timeline**, **Mixer**, **Words**, **Captions**, **Markers**,
**History**, **Exports** and **Angles**.

## Dock panels where you want them

- **Drag a tab** onto another panel to put them in tabs together, or onto a panel's edge to
  split the space. While you drag, the spot it would land on is shown.
- **Drag a tab out** and let go away from any window: the panel opens in a window of its own.
  Floating windows take panels the same way, so you can build a second screen of panels.
- **Right-click a tab** for **Open in New Window**, **Dock in Main Window** (for a floating
  panel) and **Close Tab**.

The canvas never leaves the main window. **Open in New Window** shows it in a window of its own
while the main window keeps its place; closing that window brings it back.
<kbd>Mod+Shift+F</kbd> shows the canvas full screen.

Closing a floating window hides the panels in it; the **Window** menu brings each back.
**Window › Reset Layout** puts every panel back where it started and closes the floating
windows.

## Layouts

A layout is an arrangement of panels. Switching layout only moves panels: the show doesn't
change. Live has three:

| Layout | What it shows | Shortcut |
|---|---|---|
| **Edit** | Everything: scenes and Hierarchy on the left, Outputs, Chat and the Inspector on the right, the mixer below. The layout the window opens with. | <kbd>Mod+Alt+1</kbd> |
| **Live** | Chat, Activity, Outputs and Stream large on the right, the Inspector as a tab behind them, and the mixer with Soundboard, Rundown, Notes and PTZ below. | <kbd>Mod+Alt+2</kbd> |
| **Minimal** | The canvas alone. | <kbd>Mod+Alt+3</kbd> |

Switch from **View › Layout** or the command palette (**Layout: Edit** and so on). To keep an
arrangement of your own, choose **View › Layout › Save Panels as a New Layout**: it's saved as
**Layout 1**, **Layout 2** and so on. Delete one from the command palette (**Delete layout:**).

Layouts belong to the computer and its displays, not to the workspace. A laptop on its own and
the same laptop with two monitors each remember their own arrangement, and Lightair puts back
the last one used when it opens on those displays.

The Editor has its own layouts: **Edit**, **Audio** and **Canvas and Timeline**.

## The command palette

Press <kbd>Mod+K</kbd> (or **View › Command Palette…**) and type. It finds:

- Every scene, to put it on air.
- Commands: recording, markers, clips, going live, adding scenes and objects, **Import OBS
  scenes**, **Set up for this computer**, undo and redo, **Settings**.
- Transitions (**Transition: Fade**), layouts (**Layout: Live**) and panels (**Window: Chat**).
- Commands from plugins you've installed, under the plugin's name.

Letters only have to appear in order, so `gol` finds **Go live**. Shortcuts are shown beside
each result. Use the arrow keys and <kbd>Enter</kbd>, or click.

## Undo and redo

Every change to the show can be undone: **Edit › Undo** (<kbd>Mod+Z</kbd>) and **Edit › Redo**
(<kbd>Mod+Shift+Z</kbd>). Each step has a name, and the status bar says which one was undone or
redone ("Undo: Move object"). A drag or a slider counts as one step, however long it lasts.

Changes made from a Stream Deck, a phone, an AI agent or a plugin are steps too, so they can be
undone the same way. Starting and stopping a stream or a recording can't be undone, and neither
can which scene is on air.

Lightair keeps the last 1,000 steps. History starts again when you open a workspace.

In the Editor, **Window › History** lists every change since the project opened, by name. Click
one to go back to it, or forward again.

## The status bar

The bar along the bottom of the window shows, from the left:

- **Needs attention**: when something in the show isn't working, such as a microphone or camera
  that's unplugged, or a stream or recording that stopped on an error, a warning reads
  "1 needs attention". Click it to open the console, which says what happened and, for a missing
  device, offers **Replace with…** to pick another one.
- **The last message**: what was just done, undone, imported or reset.
- **Frame rate**: frames a second and the time each frame takes, with a dot that's green when
  rendering keeps up. Click it for **Performance**: frames late, frames skipped because an
  encoder was too slow, and frames dropped by the network, counted separately.
- **The version** of Lightair you're running.

## Related

- [Keyboard shortcuts](/desktop/reference/keyboard-shortcuts)
- [Settings](/desktop/reference/settings)
- [Your first show](/desktop/get-started/first-show)
