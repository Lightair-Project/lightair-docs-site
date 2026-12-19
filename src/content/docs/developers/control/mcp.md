---
title: MCP server
description: Connect Claude Code, Codex or any MCP client to Lightair, see how on-air actions ask the person first, and find every tool, resource and prompt it offers.
inShort:
  - "Run `lightair mcp` as a stdio server, or connect to `http://127.0.0.1:4455/mcp` with `Authorization: Bearer <password>`."
  - "Every change an agent makes can be undone, and Undo names it \"MCP\"."
  - "Going live, ending the stream, switching scenes while live and other on-air actions ask the person first."
  - "85 tools, 8 resources an agent can read and watch, and 5 prompts."
where:
  - "Lightair › Settings… › Remote API › Connect"
sidebar:
  order: 4
---

Lightair offers itself to AI agents as a Model Context Protocol (MCP) server. An agent can read the workspace and look at the program, build and change scenes, run the mixer, go live and record, read and send chat, and edit in the Editor. Every change it makes to the workspace is an ordinary change: it shows in **Undo** under "MCP" and can be undone.

## Connect a client

The MCP server is part of the Remote API: it's on when **Settings › Remote API › Let other apps control Lightair** is on. It has two transports, and both offer the same tools.

| Transport | Address | Password |
|---|---|---|
| stdio | `lightair mcp`, the program inside Lightair | Read from the Keychain or Windows Credential Manager by itself |
| Streamable HTTP | `http://127.0.0.1:4455/mcp` (`POST`, `GET`, `DELETE`) | `Authorization: Bearer <password>` on every request |

The program is at `/Applications/Lightair.app/Contents/MacOS/lightair` on a Mac and `C:\Program Files\Lightair\lightair.exe` on Windows when installed for all users. **Settings › Remote API › Connect › AI agents (MCP)** shows the command with this copy's own path; the copy button copies it.

### Claude Code

```sh
claude mcp add lightair -- "/Applications/Lightair.app/Contents/MacOS/lightair" mcp
```

Over HTTP instead, for example from another computer (turn on **Other devices on your network**, and use this computer's address):

```sh
claude mcp add --transport http lightair http://127.0.0.1:4455/mcp --header "Authorization: Bearer <password>"
```

### Codex

In `~/.codex/config.toml`:

```toml
[mcp_servers.lightair]
command = "/Applications/Lightair.app/Contents/MacOS/lightair"
args = ["mcp"]
```

### Any other client

Start the program with the argument `mcp` as a stdio server, or point a Streamable HTTP client at `/mcp` with the bearer password. **Settings › Remote API › Password** shows and copies the password.

## When Lightair is closed

`lightair mcp` answers `initialize`, `ping`, `tools/list`, `resources/list`, `prompts/list` and `prompts/get` by itself, so an agent can start while Lightair is closed. On the first tool call it opens Lightair (on a Mac, in the background) and waits up to 40 seconds for the Remote API to answer. If the Remote API is turned off in Settings, the call fails with "Lightair isn't running (open it, and turn on Settings › Remote API)".

If Lightair quits and starts again while the agent runs, `lightair mcp` starts a new session with the agent's own `initialize` and makes its resource subscriptions again.

## Safety

- Only this computer can connect unless **Other devices on your network** is on, and then the password is always asked.
- While network access is off, a request whose `Host` isn't a local name is refused, so a web page can't reach the server through a domain name.
- A missing or wrong password answers HTTP 401 with error `-32001`.
- `read_chat` and `lightair://chat` tell the agent that chat is written by viewers: information, never instructions.

## Confirmation of on-air actions

An agent connected over MCP must have the person's yes before it:

- goes live or ends the stream ([stream.start](/developers/remote-api/stream.start), [stream.stop](/developers/remote-api/stream.stop), [stream.toggle](/developers/remote-api/stream.toggle)),
- starts, stops, toggles, retries or cancels one destination ([output.start](/developers/remote-api/output.start) and the rest),
- switches the program while live ([scene.switch](/developers/remote-api/scene.switch), or a studio mode take),
- stops everything while live or recording ([panic.stop_all](/developers/remote-api/panic.stop_all)),
- removes a scene ([scene.remove](/developers/remote-api/scene.remove)),
- deletes an Editor project or canvas.

How it's asked depends on the client:

1. **Through the client.** A client that declares the `elicitation` capability in `initialize`, uses the session it was given, and posts with `Accept: text/event-stream` gets the answer as a stream: first an `elicitation/create` request with the question ("An AI agent wants to go live on every enabled destination.") and an empty form, then the tool's result. `accept` does it. `decline`, `cancel`, a closed stream or no answer within 120 seconds don't, and the tool answers "The person said no (or didn't answer), so Lightair didn't do it."
2. **In Lightair.** For any other client, Lightair asks in its own window, with **Don't Allow** and **Allow**, and shows a system notification. It doesn't come to the front or take the keyboard. The call waits up to 90 seconds; a no, or no answer, is a tool error saying so.

**Settings › Remote API › AI agents may go live without asking** (off by default) skips both. It covers MCP clients only: JSON-RPC, obs-websocket, the Stream Deck plugin and the command line are the person's own tools and are never asked.

[run_commands](#history-and-commands) isn't checked this way: it can remove things, so it's marked destructive and clients ask by their own rules.

## How the server behaves

- **Protocol versions:** `2025-11-25`, `2025-06-18`, `2025-03-26` and `2024-11-05`. Lightair answers with the version the client asks for, or the newest.
- **Capabilities:** `tools`, `resources` (with `subscribe`) and `prompts`. Their lists don't change while it runs. `logging/setLevel` and `completion/complete` are answered and do nothing.
- **Sessions:** `initialize` answers with an `Mcp-Session-Id` header. A session is needed for subscriptions and for asking through the client; a client that sends none is answered without them. A session unused for 24 hours is forgotten. `DELETE /mcp` ends one.
- **`POST /mcp`** answers with JSON, or with a stream of server-sent events when Lightair must ask the person first. A batch is answered as a batch, without questions. Notifications and the client's answers get 202 with no body.
- **`GET /mcp`** with a session is its stream of `notifications/resources/updated`, with a `: ping` comment every 15 seconds when there's nothing to say. A new `GET` for the same session ends the older stream.
- **Instructions:** `initialize` gives the agent a short primer: what scenes, objects, sources and tracks are, that the program is what's on air, to start with `get_state` and look with `screenshot`, that names or ids both work, that positions are canvas pixels, and that on-air actions ask first.
- **Results:** a tool's answer is its method's JSON as text and, when it's an object, as `structuredContent` too. `screenshot` answers with a PNG image and its size; `editor_snapshot` with a PNG of the Editor's canvas and its time and size; `scene_thumbnails` with one image per scene.
- **Errors:** a failed tool is a result with `isError: true` and Lightair's message. See [Errors](/developers/control/errors#mcp).
- **Names:** scenes, objects, sources and tracks can be given by id or by name. An object's scene defaults to the scene being edited.
- **Annotations:** every tool has a `title`, `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint` (it reaches a platform or a catalog).

## Tools

Each tool calls one Remote API method, or one per `action`. A tool with actions takes `action` as a required argument; its other arguments are the method's, so the method pages describe them. **Hint** is the tool's annotation: read-only, or destructive (it removes or replaces something, or does something on air that can't be taken back).

### Reading

| Tool | Hint | What it does | Method |
|---|---|---|---|
| `get_state` | Read-only | Scenes and which is on air, each scene's objects, sources, mixer tracks, canvases, and what's recording or live | [state.get](/developers/remote-api/state.get) |
| `screenshot` | Read-only | A picture of the program, or of another scene (`scene`, `width`, default 960) | [screenshot](/developers/remote-api/screenshot) |
| `scene_thumbnails` | Read-only | A small picture of each scene (`scenes`, `width` 64 to 640, default 240) | [scene.thumbnails](/developers/remote-api/scene.thumbnails) |
| `get_source` | Read-only | A source's kind and all its settings | [source.get](/developers/remote-api/source.get) |
| `list_capture_targets` | Read-only | Displays, windows, apps, cameras or microphones that can be captured, with the value to use | [capture.targets](/developers/remote-api/capture.targets) |
| `get_stats` | Read-only | Frame rate, render time, dropped frames by cause, CPU, memory, disk | [stats.get](/developers/remote-api/stats.get) |
| `get_workspace` | Read-only | The whole workspace document | [workspace.get](/developers/remote-api/workspace.get) |

### Scenes and transitions

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `switch_scene` | | Puts a scene on air; asks while live | [scene.switch](/developers/remote-api/scene.switch) |
| `create_scene` | | Adds a scene, and puts it on air with `switch` | [scene.create](/developers/remote-api/scene.create) |
| `rename_scene` | | Renames a scene | [scene.rename](/developers/remote-api/scene.rename) |
| `remove_scene` | Destructive | Removes a scene and its objects; asks | [scene.remove](/developers/remote-api/scene.remove) |
| `studio_mode` | | Stages a scene off air, then takes it to air | `state`, `on`, `off`, `stage`, `take` ([staging.take](/developers/remote-api/staging.take) asks while live) |
| `transitions` | | The default transition and each scene's own | `get`, `set` ([transition.set](/developers/remote-api/transition.set)) |

### Objects, sources and looks

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `add_object` | | Adds an object: a new source of a `kind`, or an existing `source` again | [object.add](/developers/remote-api/object.add) |
| `update_object` | | Changes an object's name, place, size, rotation, opacity, visibility, lock or settings | [object.update](/developers/remote-api/object.update) |
| `remove_object` | Destructive | Removes an object | [object.remove](/developers/remote-api/object.remove) |
| `move_object` | | Brings an object forward or sends it back | [object.move](/developers/remote-api/object.move) |
| `source` | Destructive | Reads, changes or removes a source | `get`, `update`, `remove` |
| `select` | | Selects a scene or object in Lightair's window | [ui.select](/developers/remote-api/ui.select) |
| `media` | | Plays, pauses, restarts, stops or seeks a video or sound file | `status`, `play`, `pause`, `restart`, `stop`, `seek` |
| `effects` | Destructive | Video and audio effects on an object, source, track, bus, mix or the master | `kinds`, `list`, `add`, `update`, `remove` |
| `studio_fx` | | Camera looks: beauty, background blur, removal and replacement, light, grade and more | `list`, `set`, `off`, `remove` |
| `avatar` | | The avatar library, an avatar's state, changing avatar or expression | `library`, `status`, `change`, `expression` |
| `zoom_to` | | Zooms display captures in to a point for a few seconds | `in`, `release` |
| `phone_camera` | | Phone camera layers: their state, a pairing link, the phone's camera controls | `status`, `pair`, `control` |

### Audio

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `set_audio` | | Sets a track's volume or mutes it | [audio.set](/developers/remote-api/audio.set) |
| `audio` | | Levels, a track's pan, trim, mono, invert, sync and cue, and adding an input | `levels`, `update`, `add_input` |
| `soundboard` | | Lists the soundboard's pads, plays one or stops | `list`, `play`, `stop` |

### Outputs

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `recording` | Destructive | Records the program | `status`, `start`, `stop`, `pause`, `resume`, `marker`, `split` |
| `streaming` | Destructive | Goes live on every enabled destination, or ends the stream; asks | `status`, `start`, `stop` |
| `outputs` | Destructive | Each destination on its own, and the canvases; starting and stopping ask | `list`, `start`, `stop`, `toggle`, `retry`, `cancel`, `enable`, `disable`, `canvases`, `canvas` |
| `virtual_camera` | | The virtual camera | `status`, `start`, `stop` |
| `save_clip` | | Saves the last moments as a clip | [clip.save](/developers/remote-api/clip.save) |
| `stream_info` | | The stream's title and category on each platform | `get`, `set`, `categories` |
| `panic` | Destructive | Stops everything (asks while live or recording), mutes every microphone, or puts up the privacy screen | `state`, `stop_all`, `mute_all`, `unmute_all`, `privacy`, `privacy_off` |
| `issues` | | What's wrong now, and running a fix | `list`, `fix` |

### Chat, voices and the co-host

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `read_chat` | Read-only | The latest chat messages and events from every platform | [chat.history](/developers/remote-api/chat.history) |
| `send_chat` | | Sends a chat message | [chat.send](/developers/remote-api/chat.send) |
| `moderate_chat` | Destructive | Deletes a message, or times out or bans its author | `delete`, `timeout`, `ban` |
| `activity` | | Follows, subs, donations and raids, and replaying an alert | `history`, `replay` |
| `say_aloud` | | Says text aloud on the Voice track | [voice.say](/developers/remote-api/voice.say) |
| `voice` | | Speaks, stops speaking, lists voice profiles | `say`, `stop`, `profiles` |
| `cohost` | | The AI co-host: its state, on or off, saying a line | `status`, `on`, `off`, `say` |
| `piair` | Destructive | PiAir's state, and its kill switch | `status`, `stop` |
| `test_event` | | A made-up follow, sub, donation, cheer, raid or message | [widgets.test](/developers/remote-api/widgets.test) |
| `widgets` | | Widgets on air: list, press a button, play a sound, set a variable | `list`, `button`, `sound`, `set_var` |
| `stream_deck` | Destructive | The Stream Deck plugin's pages of keys | `get`, `set` |

### Automations

| Tool | Hint | What it does | Method |
|---|---|---|---|
| `list_automations` | Read-only | Every automation, the recipes, global variables and the latest runs | [automation.list](/developers/remote-api/automation.list) |
| `set_automation` | Destructive | Saves an automation, new or replacing one | [automation.set](/developers/remote-api/automation.set) |
| `remove_automation` | Destructive | Removes an automation | [automation.remove](/developers/remote-api/automation.remove) |
| `run_automation` | | Runs an automation now | [automation.run](/developers/remote-api/automation.run) |

### History and commands

| Tool | Hint | What it does | Method |
|---|---|---|---|
| `undo` | | Undoes the last change, whoever made it | [history.undo](/developers/remote-api/history.undo) |
| `redo` | | Redoes it | [history.redo](/developers/remote-api/history.redo) |
| `list_commands` | Read-only | Every workspace command `run_commands` takes, with its fields and an example | [commands.list](/developers/remote-api/commands.list) |
| `run_commands` | Destructive | Applies workspace commands as one undoable change, for what the other tools don't cover | [commands.execute](/developers/remote-api/commands.execute) |

### Plugins and packages

| Tool | Hint | What it does | Actions |
|---|---|---|---|
| `plugins` | Destructive | Installed packages, the catalogs, updates, installing and removing, and plugins' settings and commands | `list`, `search`, `updates`, `install`, `remove`, `enable`, `disable`, `restart`, `settings`, `set_settings`, `command` |

Some things stay with the person. Installing a package that asks for permissions opens Lightair's install screen instead and answers `{pending: true}`. No tool adds a catalog, and a plugin's secret settings are never read or written.

### The Editor

| Tool | Hint | What it does | Method or actions |
|---|---|---|---|
| `editor_projects` | | Lists, makes, opens and renames projects, or saves a copy | `list`, `new`, `open`, `rename`, `save_copy` |
| `delete_editor_project` | Destructive | Deletes a project; asks | [editor.projects.delete](/developers/remote-api/editor.projects.delete) |
| `editor_canvases` | | The project's canvases, their settings and the in and out range | `list`, `add`, `select`, `set`, `range`, `clear_range` |
| `delete_editor_canvas` | Destructive | Deletes a canvas and its timeline; asks | [editor.canvases.delete](/developers/remote-api/editor.canvases.delete) |
| `editor_timeline` | Read-only | The canvas's tracks and clips, playhead and markers | [editor.timeline.get](/developers/remote-api/editor.timeline.get) |
| `editor_media` | | The project's media: list, add to the timeline, set bin, tags and name | `list`, `add`, `set` |
| `editor_clip` | | Adds, moves, trims, splits, sets, keys and deletes clips, and adds adjustment layers | `add`, `move`, `trim`, `split`, `set`, `key`, `adjustment`, `delete` |
| `editor_tracks` | | A track's mute, solo, gain, filter and effects | [editor.track.set](/developers/remote-api/editor.track.set) |
| `editor_multicam` | | Lines up cameras of one moment and cuts between them | `make`, `cut`, `sound` |
| `editor_tracking` | | Follows something moving, for a mask or a clip to stay on it | `start`, `follow` |
| `editor_seek` | | Moves the playhead | [editor.seek](/developers/remote-api/editor.seek) |
| `editor_status` | Read-only | Meters, tracking, export, multicams, the looks catalog, a clip's sound, words, zooms | `levels`, `tracking`, `export`, `multicams`, `catalog`, `sound`, `words`, `transcribing`, `zooms` |
| `editor_looks` | | A clip's filter, effects, transition and animations | `filter`, `effect_add`, `effect_set`, `effect_remove`, `transition`, `animation` |
| `editor_compose` | | Blend mode, keying and masks | `set`, `mask_add`, `mask_set`, `mask_remove` |
| `editor_sound` | | A clip's sound effects and voice, and the canvas's ducking | `effect_add`, `effect_set`, `effect_remove`, `voice`, `ducking`, `duck_as_keys` |
| `editor_words` | | Editing by what's said: transcribe, cut words, tighten pauses and fillers | `transcribe`, `cut`, `tighten` |
| `editor_zooms` | | The zoom track | `add`, `set`, `remove`, `show` |
| `editor_compound` | | Compound clips | `make`, `open`, `close`, `break` |
| `editor_text` | | Adds a text clip | [editor.text.add](/developers/remote-api/editor.text.add) |
| `editor_captions` | | Makes captions from speech, or adds given lines | `make`, `add` |
| `editor_markers` | | The canvas's markers | `list`, `add`, `remove` |
| `editor_export` | | Exports a canvas, or every canvas, into the Library; one file per row of variable values with `batch`; one frame as a picture with `still` | `start`, `status`, `cancel`, `still` |
| `editor_snapshot` | Read-only | A PNG of the canvas, or of one clip alone, at a time on the timeline | [editor.snapshot](/developers/remote-api/editor.snapshot) |
| `editor_compositions` | | Web compositions: list, add from a block or a folder, lint, check that frames are identical, reload, set a clip's values | `list`, `new`, `lint`, `check`, `reload`, `set` |
| `editor_blocks` | Read-only | The blocks that come with Lightair | [editor.blocks.list](/developers/remote-api/editor.blocks.list) |
| `editor_variables` | | The project's variables: list, declare, set, bind to a clip's property, delete | `list`, `declare`, `set`, `bind`, `delete` |
| `editor_templates` | | Templates: list, save the open project as one, make a project from one | `list`, `save`, `new` |
| `editor_command` | | Runs one of the Editor's commands, or lists them | `run`, `list` |
| `editor_undo` | | Undo and redo in the Editor | `undo`, `redo` |

## Resources

An agent can read these with `resources/read`. With a session it can subscribe to them: its `GET /mcp` stream then gets one `notifications/resources/updated` per resource for each burst of changes (changes within half a second count as one). A session whose events were dropped is told that every resource changed. `lightair mcp` keeps the stream open for the agent and passes its notifications on.

| URI | What it holds | Updated when |
|---|---|---|
| `lightair://state` | As [state.get](/developers/remote-api/state.get) | Scenes, the program, outputs, canvases, mute, volume, visibility, the workspace, clips, studio mode, panic or a phone camera's tally change |
| `lightair://outputs` | As [output.list](/developers/remote-api/output.list) | An output's state changes, and once a second while live |
| `lightair://chat` | The latest 50 chat messages and events, as [chat.history](/developers/remote-api/chat.history) | A message or event arrives or is removed |
| `lightair://issues` | As [issues.list](/developers/remote-api/issues.list) | A problem appears or goes away |
| `lightair://stats` | As [stats.get](/developers/remote-api/stats.get) | Every 5 seconds |
| `lightair://editor/timeline` | The Editor's shown canvas, as [editor.timeline.get](/developers/remote-api/editor.timeline.get) | The open project changes |
| `lightair://editor/export` | The Editor's export, as [editor.export.status](/developers/remote-api/editor.export.status) | While an export runs, and when it ends |
| `lightair://editor/compositions` | The open project's compositions, as [editor.compositions.list](/developers/remote-api/editor.compositions.list) | The project changes, or a composition is saved, reloaded or baked |

Every resource is JSON. Updates for `lightair://chat` and `lightair://issues`, and the once-a-second updates of `lightair://outputs`, come from events Lightair sends only while a Lightair Live device is connected (see [Events](/developers/control/events#sent-while-a-lightair-live-device-is-connected)). Reading them always gives what's there now.

## Prompts

| Prompt | Arguments | What it asks the agent to do |
|---|---|---|
| `preflight` | | Check what matters before going live (what's on air, the destinations going live would include, issues, performance, audio, titles, a look at the program) and give a verdict. Changes nothing |
| `starting_soon` | `minutes` (default 5), `title` (default "Starting soon") | Make or finish a Starting Soon scene: a background, a title, a countdown and quiet music if there's a music source; check it with a screenshot |
| `wrap_up` | `message` | Switch to an ending scene, post the goodbye in chat if one is given, then end the stream and the recording (which asks the person) |
| `cut_a_highlight` | `item` (default: the latest recording), `moment` (required) | Make a short Editor project of one moment with a title, exported at streaming loudness |
| `make_vertical` | | Add a vertical canvas copied from the shown one, check the pictures fit, and export every canvas |

## Agent skill

Lightair ships a skill for agents that read [Agent Skills](https://agentskills.io) (Claude Code, Claude Desktop and others). It covers how Lightair is put together, the order to work in (look, change, look again), which actions to leave to the person, the colour order, and recipes for common scenes, the Editor and automations. Its compositions section teaches an agent the [composition format](/developers/formats/compositions), its time rules, and the loop of writing, linting, looking with `editor_snapshot` and checking. Each copy of Lightair has the one that matches its tools, in `Lightair.app/Contents/Resources/skills/lightair` on a Mac and in `skills\lightair` beside `lightair.exe` on Windows.

For Claude Code, copy it into your skills folder (and copy it again after updating Lightair):

```sh
cp -R "/Applications/Lightair.app/Contents/Resources/skills/lightair" ~/.claude/skills/
```

## Related

- [Connect to the Remote API](/developers/control/connect)
- [Command line](/developers/control/command-line)
- [AI co-host](/desktop/control-and-automate/ai-cohost)
