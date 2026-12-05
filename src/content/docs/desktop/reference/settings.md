---
title: Settings
description: Every page of Lightair Desktop's Settings and what's on it, from General, Audio and Recording to Remote API, Connections, Permissions, AI co-host and About.
inShort:
  - "Open Settings with <kbd>Mod+,</kbd> or the gear in the title bar. It has sixteen pages, listed down its left side."
  - "Recording, Streaming, Clips and Canvases are saved with the workspace. The other pages belong to this computer."
  - "Changes apply at once. While you're recording or live, some wait until the next time it starts; the page says so."
where:
  - "Settings"
  - "Lightair › Settings…"
sidebar:
  order: 1
---

Open **Settings** with <kbd>Mod+,</kbd>, the gear in the title bar, or **Lightair › Settings…** on
a Mac. Pick a page on the left; **Done** or <kbd>Esc</kbd> closes it. Changes are made as you go:
there's nothing to save.

Recording, streaming, clips and canvases are saved with the workspace, so each show keeps its own.
The other pages belong to this computer. Each destination also has its own settings in
**Outputs** ([Destinations](/desktop/go-live/destinations)).

While a recording or stream runs, the top of the page says **Recording or live: changes apply the
next time it starts.**

## General

| Group | Setting | What it does |
|---|---|---|
| **This Mac** (**This PC**) | **Set up for this computer** › **Run setup** | Looks at your processor, graphics, encoders, displays, cameras and upload, and recommends a canvas, bitrates and recording settings. See [Install](/desktop/get-started/install). |
| **Window** | **Appearance** | **Match system**, **Dark** or **Light**. |
| | **Preview frame rate** | The canvas's own rate, **30 fps** or **15 fps** for the previews in the window. Fewer frames cost less graphics work. Recording and streaming keep the canvas's rate. |
| **Going live** | **Review before going live** | Shows the destinations and checks before going live. On at first. |
| | **Start every destination together** | Off at first: destinations start one at a time in list order, each checked before the next, and you choose what to do about one that fails. |
| | **Ask before ending a stream** | Ending takes a second click on the Live button. On at first. |
| **Workspace** | The open workspace | Its folder, with a button to show it. |

## Audio

| Group | Setting | What it does |
|---|---|---|
| **Listening** | **Headphones** | The device **Listen in headphones** plays on. |
| | **Low-latency headphones** | Sends cued sound straight from the mixer, in a few milliseconds, for singing and playing along. On at first. |
| | **Hear** | **Cued tracks** (the tracks you cue) or **The stream** (exactly what viewers hear). |
| **Start from a template** | **Streaming**, **Podcast**, **Music**, **Gaming** › **Use** | Replaces the mixer's tracks, buses and mixes with a ready-made set. Undo brings them back. |
| **Voice isolation** | Its two models › **Download** or **Remove** | A one-time download of the neural model that keeps only the voice: one for live **Noise suppression**, one for the Editor's voice clean-up. macOS only. |
| **Loudness** | **Target** | **−14 Streaming**, **−16 Podcasts** or **−23 Broadcast** (LUFS). The mixer's loudness readout turns green on it. |
| **Engine** | **Sample rate** | **48 kHz** (suits video) or **44.1 kHz** (matches music files). Takes effect the next time Lightair opens. |
| | **Buffer** | **128**, **256** or **512** samples, with the delay each gives. Smaller means less delay when you hear yourself; larger is lighter on the computer. 256 at first. |

See [Audio mixer](/desktop/audio/mixer) and [Voice cleanup](/desktop/audio/voice-cleanup).

## Recording

| Group | Setting | What it does |
|---|---|---|
| **Canvases** | A switch per canvas | **Record** records each canvas that's on, each to its own file. |
| **Files** | **Folder** › **Choose…** | Where recordings go. |
| | **File type** | **MP4** (crash-safe while recording, a normal MP4 after), **MOV** (for editors; ProRes needs it) or **MKV** (survives a crash; no markers). |
| | **New file every** | **Never**, **15 min**, **30 min** or **60 min**: long shows in parts, without a gap. |
| **Video** | **Encoder** | **H.264**, **HEVC**, **ProRes 422** or **x264** (software). Ones this computer can't use are greyed out. |
| | **Hardware encoder** | Windows only. **Graphics card's own** (the default: NVENC, AMF or Intel Quick Sync) or **Media Foundation**. Applies to recordings, streams and the Editor's exports. |
| | **Quality** | The bitrate, in steps of 2 Mbps. About 90 MB a minute at 12 Mbps. |
| | **Resolution** | **Canvas**, **1080p**, **720p** or **480p**. Smaller than the canvas is scaled down. |
| **Audio** | **Quality** | **128**, **192**, **256** or **320** kbps. |
| **Multitrack audio** | **Mixes in the video file** | Extra audio tracks after the program. MOV and MKV keep them all. |
| | **Each track to its own file** | WAV files beside the video, lined up to the sample: the tracks marked **Record**, or all of them. |
| | **Audio only** | The track files and the mix, with no video, for podcasts and music. |
| | **Format** | **24-bit** (opens in every editor) or **32-bit float** (can't clip; for music). |
| | **Record** | **Before effects**, **After effects** (at full level) or **As mixed** (with faders and pan). |

See [Record](/desktop/record-and-edit/record).

## Streaming

| Group | Setting | What it does |
|---|---|---|
| **Quality** | **Bitrate** | For destinations on Automatic, capped at what each platform takes. 1080p60 wants 6–9 Mbps, 720p 3–5. |
| **When the connection drops** | **Reconnect** | **Off**, **5 tries**, **20 tries** or **Keep trying**. |
| | **Between tries** | **2 s**, **5 s** or **10 s**. |
| **NDI** | **Send the program over NDI** | Other apps and computers on your network see the program, with its sound, as an NDI source named **Lightair**. Needs NDI Tools. |
| **RTSP** | **Serve the program over RTSP** | Players on your network open the program by the address shown. |

See [When a stream drops](/desktop/go-live/when-a-stream-drops).

## Clips

| Group | Setting | What it does |
|---|---|---|
| **Clips** | **Keep the last moments** | Keeps a replay buffer; the **Clip** button saves it as a file. |
| | **Length** | **15 s**, **30 s**, **1 min**, **2 min** or **5 min**. |
| **Canvases** | A switch per canvas | Each canvas keeps its own buffer; **Clip** saves them all, a file each. |

See [Replay and clips](/desktop/record-and-edit/replay-and-clips).

## Canvases

Each canvas is another shape of every scene, recorded and streamed on its own.

- The list shows every canvas with its size. **Edit** changes its **Name**, **Size** and **Frame
  rate** (**24**, **25**, **30**, **50** or **60 fps**), then **Apply**. A canvas is 16 to 7680
  pixels each way. Stop recording and streaming to change one.
- **Remove** deletes a canvas. The main one is marked **Main** and can't be removed.
- **Add a canvas** adds **Vertical 1080×1920**, **Square 1080×1080** or **Portrait 1080×1350**,
  whichever the workspace doesn't have yet.

See [Canvases](/desktop/build-your-show/canvases).

## Editor

What a new Editor project starts with, and where exports go.

| Group | Setting | What it does |
|---|---|---|
| **New projects** | **Canvas** | **Landscape** (1920×1080, the default), **Vertical**, **Square**, **Portrait** or **4K**. |
| | **Frame rate** | **24**, **25**, **30** (the default), **50** or **60 fps**. |
| | **Proxies** | Edits large videos through smaller copies. On at first. |
| **Export** | **Preset** | The preset a new export starts with. **Standard** at first. |
| | **Folder** › **Change…** | Where exports go: the recordings folder unless you choose another. |

See [Export](/desktop/record-and-edit/export).

## Camera

Settings for cameras you add from now on. Cameras already added keep theirs; change them in their
Inspector.

| Setting | What it does |
|---|---|
| **Resolution** | **Best** (the most the camera offers), **720p**, **1080p** or **4K**. 1080p at first. |
| **Beauty on** | New cameras start with the Beauty effect on. Off at first. |

## Shortcuts

- **Anywhere on your Mac** (**Anywhere on your PC**): global shortcuts that work from any app.
  **Set** or **Change**, then press keys; **×** removes them. See
  [Global shortcuts](/desktop/control-and-automate/shortcuts).
- **Avatar expressions**: expression keys set in avatars' Inspectors, when there are any.
- **Editor · Clip**, **Editor · Timeline**, **Editor · Playback**: every Editor command's keys,
  each with **Change**, and **↺** to go back to its own.
- **Objects**, **Canvas**, **Show**: Lightair's fixed keys, for reference.

Every default is listed in [Keyboard shortcuts](/desktop/reference/keyboard-shortcuts).

## MIDI

**Controls** lists every MIDI control you've learned, each with what it does and a trash button.
**Learn a control** adds the next one you move. See [MIDI](/desktop/control-and-automate/midi).

## Remote API

| Group | Setting | What it does |
|---|---|---|
| **Remote API** | **Let other apps control Lightair** | Turns the remote API on or off, with its state, such as **On, for this Mac only · 1 client connected**. On at first. |
| | **Port** | 4455 at first, where OBS tools look. |
| | **Other devices on your network** | Lets phones, tablets and other computers connect. Off at first. Always asks for the password. |
| | **Ask for the password** | On at first. Always on while other devices may connect. |
| | **AI agents may go live without asking** | Off at first: Lightair asks you before an agent connected over MCP goes live, ends the stream, starts or stops a destination, switches scenes while live or removes a scene. |
| **Password** | The password | Hidden until you click the eye. Copy it, or **New** to make another. Kept in the Keychain (Windows Credential Manager). |
| **Phones** | **Pair a phone** | Shows a code to pair Lightair Live or Lightair Editor, and lists paired phones with **Remove**. See [Phone remote](/desktop/control-and-automate/phone-remote). |
| **Connect** | **Stream Deck** › **Install plugin** | Installs Lightair's Stream Deck plugin. See [Stream Deck](/desktop/control-and-automate/stream-deck). |
| | **AI agents (MCP)**, **MCP over HTTP**, **OBS tools (obs-websocket 5)**, **Lightair JSON-RPC** | The command or address for each, with a copy button. See [Connect to Lightair](/developers/control/connect). |

## Connections

| Group | What's there |
|---|---|
| **Official sign-in** | **YouTube**, **Twitch**, **Kick** and **X**, each with **Sign in** or **Sign out**. Lightair uses each platform's own API for titles and categories, chat and moderation. |
| **Tips and donations** | **Streamlabs** and **StreamElements** (**Paste token**), and **Ko-fi** (**Paste stream alerts link**). Tips arrive in Activity, alert boxes, goals and automations. |
| **Devices** | **Heart rate (Pulsoid)** (**Paste token**) and **Philips Hue** (**Pair**, **Paste address**, **Forget**). |
| **AI co-host subscriptions** | **Claude Pro or Max**, **ChatGPT**, **GitHub Copilot**, **SuperGrok or X Premium**, each with **Sign in**. |
| **AI co-host** | API keys for the co-host's brain and voice: **ElevenLabs**, **Cartesia**, **Google Gemini**, **Anthropic (Claude)**, **OpenAI**, **OpenRouter**, **Groq**, **xAI (Grok)**, each with **Paste key**. |

Each row shows its state (**Connected**, **Not connected**, **Signed in as …**) and, behind its ⓘ,
where to find the token or key. Lightair keeps tokens and keys in the Keychain (Windows Credential
Manager) and never shows them. See [Chat](/desktop/chat-and-widgets/chat) and
[AI co-host](/desktop/control-and-automate/ai-cohost).

## Permissions

**What Lightair needs** lists each permission with its state (**Allowed**, **Not asked yet**,
**Not allowed**, **Asked on first use**) and what uses it. **Allow…** asks for one not asked yet;
**Open Settings** opens its page in the system's settings.

On a Mac: **Screen recording**, **Camera**, **Microphone**, **System audio recording**, **Input
monitoring**, **Accessibility**, **Control Spotify and Music**, **Bluetooth** and **Local
network**. On Windows: **Camera** and **Microphone**, which Windows switches on or off for desktop
apps under **Settings › Privacy & security**. See [Permissions](/desktop/get-started/permissions).

## Voices

| Group | Setting | What it does |
|---|---|---|
| **Voice track** | **Default voice** | The voice for what alerts, automations, the chat reader and remote tools say. It all plays on the **Voice** mixer track, one thing after another. |
| | **Voice track** | What it's saying now, with **Stop** and **Try it**. |
| **Voices** | Your voices › **New voice** | Voices set up once and picked wherever something speaks: **Provider**, **Voice** and **Speed**. Cartesia, ElevenLabs and Gemini need their key in **Connections**; the system voice is free and offline. |
| **Chat reader** | **Read chat aloud** | Reads chat on the Voice track: **Read** (which messages), **Say who wrote it** and **Longest message**. |
| | **Family friendly** | Nothing on the Voice track says swear words. |

Links and long numbers are never read, and personal data and slurs aren't said at all.

## AI co-host

What the computer allows the [AI co-host](/desktop/control-and-automate/ai-cohost). macOS only.

| Group | Setting | What it does |
|---|---|---|
| **Computer** | **AI drives** | Lets the co-host move the pointer, click and type in the allowed apps when you ask. Off again when Lightair restarts. |
| | **Allowed apps** › **Add app** | The only apps it may act in. |
| **AI streamer mode** | **Mode** | **Off**, **Producer** or **Autonomous**, with the policy it must keep. |
| **Kill switch** | **Stop everything** | Its keys, and **Change** to set others in Shortcuts. |

## About

| Group | What's there |
|---|---|
| **Lightair** | The **Version**. |
| **Where things are** | The **Workspace**, **Recordings** and **Preferences** folders, each with a button to show it. |
| **Updates** | The newest release, **Check now**, **What's new** and **Install and restart**, and **Check for updates automatically** (at launch and every few hours; on at first). |
| **Licences** | The licences of Lightair and everything it includes. |

## Related

- [Keyboard shortcuts](/desktop/reference/keyboard-shortcuts)
- [Troubleshooting](/desktop/reference/troubleshooting)
- [File formats](/desktop/reference/file-formats)
