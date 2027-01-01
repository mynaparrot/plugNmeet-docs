---
title: "Custom Video Conferencing Templates | plugNmeet"
description: "Build a custom plugNmeet video conferencing interface with unique meeting, join, or waiting-room screens. Select templates per room, join link, or recording."
keywords: [plugNmeet templates, custom video conferencing template, white-label video conferencing UI, custom meeting interface, custom join screen, meeting room customization]
sidebar_position: 3.5
sidebar_label: Templates
---

# Custom Video Conferencing Templates

Change the plugNmeet meeting interface to fit your product: build a custom room design, create a unique join or waiting-room screen, or rearrange how meeting features appear. Select a compiled-in template per room, join link, or recording. The plugNmeet client continues to manage connections, permissions, and shared room behavior.

A custom template is a presentation module built into the plugNmeet client. Start with ready-made SDK blocks to compose a new meeting room, or replace just one screen and use the `default` template for everything else. Add a template folder, rebuild the client, and select the new template wherever you need it.

:::caution[Compiled in, not uploaded]
Templates are trusted code compiled into the client bundle. There is no runtime upload or marketplace: adding your own template requires rebuilding the plugNmeet client once. Selecting among already-compiled templates needs no rebuild — see [Choosing a template](#choosing-a-template).
:::

## Templates vs. design customization

| | Design customization | Template |
| --- | --- | --- |
| Changes | Colors, logo, background, custom CSS | Arrangement, components, CSS, individual screens |
| Applied | At runtime via `config.js`, `custom_design` URL parameter, or API defaults | Compiled into the client |
| Selection | Per deployment or per join link | Per room (API), per join link, per user in-session, or per recording |

The two combine: `designCustomization` continues to work on top of any template.

## Built-in templates

| ID | Description | Custom screens |
| --- | --- | --- |
| [`default`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/default) | The standard plugNmeet interface. Also the automatic fallback for anything a template does not provide. | All screens |
| [`media-room`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/media-room) | Minimal media-focused arrangement: header, stage (webcams, screen share, active speakers), chat/participants panels, and a compact right-hand control rail. Room screen only; pre-room screens come from `default`. | None |
| [`stage`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/stage) | Presentation-style arrangement with a bottom control console, plus its own loading, error, landing (join), and waiting room screens. The E2EE key screen falls back to `default`. | Loading, Error, Landing, Waiting |

Browse the built-in templates and the SDK they are built with in the [plugNmeet client source on GitHub](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates) — the fastest way to see how a real template is put together before writing your own.

<figure>
  <img src="/img/templates/default_template_room.webp" alt="The default plugNmeet template showing the standard meeting room interface" />
  <figcaption>Default — the standard plugNmeet meeting room.</figcaption>
</figure>

<figure>
  <img src="/img/templates/media-room_template_room.webp" alt="The media-room template with webcams, chat, participants, and a compact control rail" />
  <figcaption>Media Room — a media-focused room with chat and participant panels.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_room.webp" alt="The stage template showing a presentation-style meeting room with a bottom control console" />
  <figcaption>Stage — a presentation-style room with its own bottom control console.</figcaption>
</figure>

Try a built-in template immediately by adding `template` to the join link — for example `?access_token=<TOKEN>&template=stage`. See [Join Room](/docs/api/room/join#template) for how the join link is built.

## Choosing a template

No rebuild is needed to select among compiled-in templates. The same id can be set in several places:

- **Per room (API):** set `template_id` in [`template_features`](/docs/api/room/create#template-features) when creating the room.
- **Per join link:** append `?template=<id>` to the meeting URL.
- **Per deployment:** set `defaultTemplate: '<id>'` in `config.js` (`window.plugNmeetConfig`).
- **In-session:** participants can switch template for themselves in **Room Settings → Application**; admins can additionally **sync** their choice so it applies to everyone in the room.

### How the template is resolved

The first matching value wins; an unknown id is skipped with a warning and the final fallback is always `default`, so a wrong id never produces a blank screen.

| Screen | Resolution order |
| --- | --- |
| Room (regular participant) | In-session selection (room template, picker choice, or admin sync) → `?template=` → `defaultTemplate` → `default` |
| Pre-room screens (loading, error, E2EE key, landing, waiting) | `?template=` → `defaultTemplate` → `default` |
| Recorder / RTMP bot | Pre-room screens always use `default` (so recording can always join); the room screen uses `?template=` → recording `template_id` → `defaultTemplate` → `default` |

### Locking a room to a template

`template_features` also controls whether participants may switch during the session:

- `disable_runtime_change: true` — the template is fixed: the picker and admin sync are hidden, and the plugNmeet server rejects in-session template updates.
- `lock_for_users: true` — participants cannot pick their own template, but admins can still pick one and sync it to everyone.

Both default to `false`, so existing integrations keep working: anyone may switch locally, and only an admin sync changes the template for the whole room.

## Recording with a template

A recording shows whatever the recorder sees, so full-screen cloud recordings and RTMP broadcasts can select their own template with `template_id` in [`recorder_bot_options`](/docs/api/room/create#recorder-bot-options) — independently of the template participants use.

## Build your own template

Work in the `src/templates/` directory of the [plugNmeet client source on GitHub](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates). The registry auto-discovers every folder containing an `index.ts`, so there is nothing else to register: add the folder, rebuild, done.

### 1. Define the template

`Room` is required. Every other screen is optional — a missing screen falls back to the `default` template's screen for that screen.

```ts
// src/templates/acme/index.ts
import { lazy } from 'react';
import { defineTemplate } from '../sdk';

export default defineTemplate({
  id: 'acme', // unique, stable id used everywhere (API, URL, config)
  name: 'Acme',
  Room: lazy(() => import('./Room')),
  Landing: lazy(() => import('./screens/Landing')), // optional
});
```

### 2. Compose the room from SDK blocks

Blocks are self-contained: each one checks feature flags, permissions, and locks internally and renders nothing when it must not show. Your template only decides *where* things go. For example, a minimal media-first room:

```tsx
// src/templates/acme/Room.tsx
import { Chat, Participants, ScreenShare, Webcams } from '../sdk';
import { ChatIcon, LeaveButton, MicIcon, ParticipantsIcon, WebcamIcon } from '../sdk/controls';
import './style.css';

export default function Room() {
  return (
    <main className="acme-room">
      <section className="acme-stage">
        <Webcams mode="grid" />
        <ScreenShare />
      </section>
      <Participants />
      <Chat />
      <footer className="acme-controls">
        <MicIcon />
        <WebcamIcon />
        <ChatIcon />
        <ParticipantsIcon />
        <LeaveButton />
      </footer>
    </main>
  );
}
```

Other available blocks include `ActiveSpeakers`, `Whiteboard`, `SharedNotepad`, `ExternalMediaPlayer`, `ExternalLink`, `Transcription`, `InsightsAiChat`, `Polls`, `BreakoutRooms`, header blocks such as `Logo`, `RoomTitle`, and `ConnectionStatus`, and a ready-made `DefaultStage` if you only want to change the header/footer around the standard stage. You can also reuse pieces from other templates, as the built-in `stage` template reuses the `default` header.

When you need conditional rendering in your own UI, ask the same state the blocks use:

```tsx
const whiteboard = useBlockState('whiteboard');
if (!whiteboard.allowed) return null;
```

`useBlockState(id)` returns `{ allowed, active, isLocked? }`. Prefer rendering a locked control disabled over hiding it, so users can discover features that a moderator will unlock.

### 3. Replace a single screen (optional)

Screens are fully replaceable without re-implementing any join logic. The SDK exposes the same controllers the `default` screens use:

- `useLandingController()` and `useDeviceSetupController()` — device selection, join / join-as-listener actions, and lock states for the landing screen.
- `useWaitingRoomController()` — waiting message and queue state.
- `useE2EEKeyController()` — E2EE key submission and validation.

The built-in `stage` template is a working reference: its landing and waiting screens are small components built on these controllers plus the shared `DevicePanel`/`QueuePanel` pieces from `sdk/landing`. Copy one, restyle it, and the join flow — including landing-skip rules, waiting-room approval, and device handling — keeps working unchanged.

These screenshots show how a template can replace just the join screen while retaining the same core flow:

<figure>
  <img src="/img/templates/default_template_landing.webp" alt="The default template's join screen with device setup before entering a meeting" />
  <figcaption>Default — the standard join screen, also used by the media-room template.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_landing.webp" alt="The stage template's custom join screen with a distinct presentation-style design" />
  <figcaption>Stage — a custom join screen using the same core device and join flow.</figcaption>
</figure>

### 4. Style it

Import your CSS from the template entry and scope every rule under your template id. The plugNmeet client sets `data-template="<effective-id>"` on `<html>` (including for dialogs rendered in portals), and template CSS lives in the `template` cascade layer, so Tailwind utilities in your JSX still behave predictably:

```css
@layer template {
  [data-template='acme'] {
    .acme-room {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
  }
}
```

### SDK surface

Import only from the SDK and from files inside `src/templates/` (including sibling templates). Do not import plugNmeet client internals (`components`, `store`, `helpers`, …) directly — the SDK is the stable contract, and core code may be refactored freely behind it.

| Import | Contents |
| --- | --- |
| `../sdk` | Stage/panel/header blocks, `useBlockState`, `useTemplate`, actions (`openPanel`, `closePanel`, `openDialog`, `switchTemplate`, `updateRoomTemplate`, `setWhiteboardActive`, …), landing controllers |
| `../sdk/controls` | Icon controls (`MicIcon`, `WebcamIcon`, `LeaveButton`, …) |
| `../sdk/landing` | `DevicePanel`, `QueuePanel`, `JoinModal`, and related pieces |
| `../sdk/ui` | Shared UI primitives (modal, dropdown, tabs, tooltip, …) |
| `../sdk/unstable` | Low-level escape hatch (store, API, LiveKit/NATS accessors). Trusted templates only: you own cleanup, reconnects, and duplicate-subscription risks. The plugNmeet server and LiveKit remain the security authority. |

### Rules for template authors

- Keep views remount-safe: template switching is live (no page reload), so anything that must survive a switch lives in the plugNmeet client core, not in your components. Clean up listeners/subscriptions you create.
- Always keep a way to leave the meeting, and give icon-only controls an `aria-label`.
- A block for a disabled feature renders empty — showing an empty area for it is your template's responsibility.
- Test your template on desktop, tablet, and mobile in portrait and landscape, in light and dark mode, and with RTL languages. Responsive behavior is part of the template.
- Validate from the plugNmeet client root with `pnpm test`, `pnpm lint`, and `pnpm build`.

If your template fails to render or its code fails to load, the plugNmeet client automatically falls back to the `default` template for that screen while keeping the connection alive — but treat that as a safety net, not a deployment strategy.
