---
title: "Build a Custom Video Conferencing UI Without Forking the Client"
slug: custom-video-conferencing-ui-templates
authors: [jibon]
tags: [developer, video-conferencing, customization, open-source, self-hosted, white-label]
description: "Learn how plugNmeet templates let developers build a custom video conferencing interface, choose which meeting features appear, and reuse the core meeting experience."
keywords: ["custom video conferencing UI", "custom video conferencing interface", "video conferencing templates", "white-label video conferencing UI", "open-source video conferencing customization", "custom meeting room interface", "plugNmeet templates"]
---

A meeting room for a focused one-to-one call does not need the same interface as a collaborative class or a live webinar. Developers need a way to shape the experience around each use case, including deciding which meeting tools belong on screen.

plugNmeet templates make that possible. Build a custom video conferencing UI by composing supported interface blocks, while the plugNmeet client continues to manage shared meeting behavior, permissions, and connections. You can tailor the layout and the visible feature set without rebuilding those core flows yourself.

<!--truncate-->

---

### The Problem: One Meeting Interface Does Not Fit Every Product

A general-purpose meeting interface has to accommodate many kinds of sessions. That can mean controls and panels that are useful for a workshop but distracting in a short customer call. Branding alone does not solve this: changing colors or a logo still leaves the same components and room structure in place.

A custom video conferencing interface needs control over both presentation and composition. Developers may want a focused camera room, a presentation-first stage, or a branded join flow that feels consistent with the rest of their product.

### The Solution: Compose a Room from the Features You Need

A plugNmeet template is a presentation module built into the client. The template author chooses which SDK blocks to include and where they appear. Available blocks cover pieces such as webcams, screen sharing, chat, participants, whiteboard, polls, and header information.

That makes feature curation a first-class design choice. A focused room can include webcams and essential call controls without adding a whiteboard or polls panel. A training room can compose those collaboration tools when they are part of the session. The interface stays aligned with the purpose of the room instead of showing every possible tool by default.

The built-in `default` template provides the standard plugNmeet meeting room and serves as the fallback for screens another template does not provide.

<figure>
  <img src="/img/templates/default_template_room.webp" alt="The classic plugNmeet meeting room with participant videos and familiar meeting controls" />
  <figcaption>Default — the classic plugNmeet meeting room.</figcaption>
</figure>

The built-in `media-room` template is a more curated composition: it arranges webcams, active speakers, screen sharing, chat, and participants around a compact control rail, without adding Whiteboard or Polls blocks to its room composition. A custom template can be narrower still.

<figure>
  <img src="/img/templates/media-room_template_room.webp" alt="The plugNmeet media-room template with a media stage and compact control rail" />
  <figcaption>Media Room — a media-focused composition with panels and a compact rail.</figcaption>
</figure>

The `stage` template takes a presentation-first approach, with its own bottom control console and a room composition that looks distinctly different from the standard meeting room.

<figure>
  <img src="/img/templates/stage_template_room.webp" alt="The plugNmeet stage template with a presentation-style room and dedicated bottom control console" />
  <figcaption>Stage — a presentation-style room with its own bottom control console.</figcaption>
</figure>

### How It Works: Add Only the UI Blocks Your Template Uses

Create a folder under `src/templates/` and define the template. The room screen is required; other screens, such as landing or waiting room, can be replaced individually and otherwise fall back to `default`.

The built-in templates also show how screens can be reused: `media-room` uses the `default` pre-room screens, while `stage` supplies its own loading, error, landing, and waiting screens. These landing screenshots show the difference without repeating the shared `media-room` screen.

<figure>
  <img src="/img/templates/default_template_landing.webp" alt="The default plugNmeet landing screen for checking devices before joining a room" />
  <figcaption>Default landing — also used by Media Room.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_landing.webp" alt="The stage template's custom plugNmeet landing screen before entering a meeting" />
  <figcaption>Stage landing — a template-specific pre-room experience.</figcaption>
</figure>

```ts
// src/templates/focused-room/index.ts
import { lazy } from 'react';
import { defineTemplate } from '../sdk';

export default defineTemplate({
  id: 'focused-room',
  name: 'Focused Room',
  Room: lazy(() => import('./Room')),
});
```

The room component composes only the webcam block and the controls needed for a basic call:

```tsx
// src/templates/focused-room/Room.tsx
import React from 'react';
import { Webcams } from '../sdk';
import { LeaveButton, MicIcon, WebcamIcon } from '../sdk/controls';

export default function Room() {
  return (
    <main className="focused-room">
      <section className="focused-room-video" aria-label="Video meeting">
        <Webcams mode="grid" />
      </section>
      <footer className="focused-room-controls" aria-label="Meeting controls">
        <MicIcon />
        <WebcamIcon />
        <LeaveButton />
      </footer>
    </main>
  );
}
```

There is no `Whiteboard`, `Polls`, or `Chat` block in this composition. For a real deployment, add responsive styles and test the template across desktop and mobile, light and dark mode, and RTL languages. The [template developer guide](/docs/developer-guide/templates) describes the SDK surface, optional screens, and authoring rules in more detail.

### Keep Feature Visibility Separate from Room Permissions

The template author decides how a locked feature appears: keep a preset SDK icon visible but disabled, show a custom explanation, reveal a control only in a relevant context, or omit it from a deliberately focused interface. The SDK provides controls such as `WhiteboardIcon`, `PollsIcon`, `MicIcon`, and `WebcamIcon`; developers can also build their own controls. Use `useBlockState()` to read `allowed`, `active`, and `isLocked` in a custom control, and prefer documented SDK actions for supported operations. Keep room configuration and server permissions as the enforcement layer.

Visibility is not authorization. Hiding a button or leaving a block out of a template does not by itself disable a room capability. When a feature must be unavailable to participants, configure the room's feature settings and permissions through the server/API as well. The server and LiveKit remain the authority for access. See the [Create Room API's template and feature settings](/docs/api/room/create#template-features) for room configuration.

#### The Import Rule Is a Guardrail, Not a Sandbox

For template source files, the client's lint rules block the `~` alias and selected direct imports from core internals such as `components`, `helpers`, `store`, `engine`, `styles`, and `assets`, steering core integrations through the SDK. This is an architectural boundary to reduce coupling: it protects the import surface, but does not prescribe a layout or decide how locked controls appear. It is not a sandbox. Templates are compiled into the client rather than uploaded or loaded remotely, so the deployment model assumes the template author is trusted. The `sdk/unstable` entry point is an explicit escape hatch; authors who use it own cleanup, reconnect, and subscription risks.

### Choose a Template for Each Meeting Experience

Templates are compiled into the plugNmeet client. Adding a new template requires rebuilding the client, but selecting among templates already included in that build does not. You can select one through room settings, a join link such as `?template=stage`, deployment configuration, or the recording options.

This works well when an application has distinct meeting modes: a minimal support call, an interactive learning room, or a presentation-focused event. Each mode can use a different template while reusing the same core meeting behavior. For API options and resolution details, see [Choosing a template](/docs/developer-guide/templates#choosing-a-template) and the [Join Room API](/docs/api/room/join#template).

Templates complement rather than replace design customization. Use `designCustomization` for visual branding, and templates when you need to change component arrangement, select visible blocks, or replace individual screens. The [design customization guide](/docs/developer-guide/design-customisation) explains the branding options. For more on the different levels of white-label customization, see [Beyond the Logo: What True White-Label Video Conferencing Looks Like](/blog/true-white-label-video-conferencing) and [Why Your Business Needs a White-Labeled Video Conferencing Solution](/blog/why-your-business-needs-a-white-labeled-video-conferencing-solution).

### Build the Meeting Interface Your Product Needs

A well-designed meeting room does not have to expose every feature to every audience. With plugNmeet templates, developers can build a custom video conferencing UI from reusable blocks, present a focused set of controls, and keep the underlying meeting flows in the client.

Start with the [template guide](/docs/developer-guide/templates), browse the [client template examples on GitHub](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates), and choose the composition that fits your product. Add the blocks your users need, leave out the ones they do not, and keep capability enforcement in the room configuration.