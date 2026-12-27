---
title: "Get Your AI Tutor Room Live in Under an Hour"
slug: launch-ai-tutor-room-in-under-an-hour
authors: [simon]
tags: [ai, ai-tutor, ai-agent, virtual-classroom, tutorial, how-to, self-hosted, moodle, wordpress, joomla, whiteboard]
description: "Launch a self-hosted AI tutor room in under an hour: 1-on-1 voice tutor on whiteboard, your study material, quizzes, and mastery report. Moodle, WordPress, Joomla, or API."
keywords: ["launch ai tutor room in under an hour", "build ai tutor app", "ai tutor room tutorial", "self-hosted ai tutor", "ai agent room setup", "voice ai tutor whiteboard", "moodle ai tutor", "wordpress ai tutor", "joomla ai tutor"]
image: /img/ai-agent/whitebaord_with_shared_notepad.png
date: 2026-12-05
---

You already run live classes on plugNmeet. The next step takes less than an hour: give each student a private 1-on-1 voice tutor that teaches on the whiteboard, writes in the shared notepad, runs quizzes, and leaves you a mastery report.

No ML team. No model training. You bring the lesson pages, plugNmeet brings the tutor.

<!--truncate-->

![AI tutor teaching from your study material on the shared whiteboard](/img/ai-agent/whitebaord_with_shared_notepad.png)

## What you launch

- **1-on-1 voice tutor** that talks, pauses, and lets students interrupt.
- **Whiteboard + notepad:** draws steps, writes key points, runs polls and quizzes with instant feedback.
- **Your material only:** PDF, Word, PowerPoint, or pages you attach. Nothing else.
- **Mastery report after each session:** what was mastered, quiz scores, what to review next.

It sees only the whiteboard and notepad. No webcam watching. Details: [AI Agent overview](/docs/ai-agent/overview).

```mermaid
flowchart LR
  A["Prepare server and keys"] --> B["Pick a room mode"]
  B --> C["Attach the focused lesson slice"]
  C --> D["Launch the tutor session"]
  D --> E["Read the mastery report"]
  E -.->|"Too generic? Shrink the slice"| C
```

## Before you start (5 minutes)

1. plugNmeet server with Insights AI enabled (hosted AI or your own keys).
2. One lesson slice: 2-3 pages, not the whole book.
3. Moodle, WordPress, or Joomla plugin **or** API access.

> Beta note: the AI Agent is in beta but working. Plugin UI may change before release.

## Step 1: Pick a room mode (15 minutes)

Same screen, 2 choices:

- **Live Web Conference:** normal class. Tick **Run AI agent in this room** to add the tutor as co-tutor.
- **Autonomous AI Agent (1-on-1):** the room *is* the tutor. Each student gets a private session on entry.
  - **Open session for each user:** anyone with the link, 24/7 study room.
  - **Controlled session for selected users:** only the 1-32 users you pick. Best for a class roster.

Plugin paths:

- Moodle: activity **Activity mode** → **Live Web Conference (Standard)** or **AI Autonomous Tutor** — [Moodle AI Tutor setup](/docs/user-guide/moodle-integration)
- WordPress: **Room mode** switch at top of room form — [WordPress AI Agent Rooms](/docs/user-guide/wordPress-integration)
- Joomla: per-room **Room mode** — [Joomla AI Agent Rooms](/docs/user-guide/joomla-integration)

API: create the room with `ai_agent_features`, pick `NORMAL_ROOM`, `CONTROLLED_USERS`, or `OPEN_PER_USER`. See [Developer guide](/docs/ai-agent/developer-guide).

Agent rooms force whiteboard, notepad, polls, and E2EE off — the tutor needs them to teach.

## Step 2: Teach it your lesson (20 minutes)

Attach only what this lesson covers. Extra files cost tokens and distract the agent.

- **Knowledge files + URLs:** up to 20 sources total, 10 MB each, first 25 pages per document.
- **Topic (under 200 chars):** `Fractions chapter 5, pages 1-3`
- **Instructions:** one paragraph, plain words. Example:

```text
You are a patient math tutor for Grade 9. Teach fractions pages 1-3 only.
Work one step at a time on the whiteboard. Ask the student to predict the next step.
Run a 1-question quiz after every two examples. Stay within this chapter.
```

- **Voice:** pick spoken language, reply language, and speaking rate (0.5-2.0, start with 0.9 for beginners).
- Optional: 2-3 milestones, e.g. `warm-up, worked example, student solves alone, exit quiz`. See [Educator guide](/docs/ai-agent/educator-guide).

Language tip: for speaking practice the tutor can score pronunciation with `evaluate_speech` and keep a session scorecard. No extra setup.

![AI agent on camera as video avatar, presenting on the whiteboard](/img/ai-agent/ai-agent-product-demo.jpeg)

## Step 3: Launch and read the report (10 minutes)

1. Open the room link. Button reads **Start AI Session**. Session starts on entry — no moderator wait.
2. Do a 5-minute test lesson yourself. Interrupt once, answer one quiz.
3. Open the mastery report:
   - Plugins: room **Artifacts** tab → session summary (narrative, quiz evaluation, progress log, next steps).
   - API: `AI_AGENT_SESSION_SUMMARY` artifact + `AI_AGENT_USAGE` for tokens/cost. See [Summaries & Usage](/docs/ai-agent/artifacts-and-billing).

If answers feel generic, your slice is too big. Cut pages, sharpen the topic, try again.

## Cost in one paragraph

You pay provider tokens per session, tracked per room. Attach fewer pages, keep sessions short. Bring your own keys (BYOK) to pay the provider directly — then usage shows tokens with no estimated cost. Avatar video, if you enable it, bills per minute separately.

## Try it this week

Pick one struggling topic, attach its 3 pages, open an autonomous room, send it to 5 students. Compare their reports on Friday. That is the whole pilot.

Start with the [AI Agent overview](/docs/ai-agent/overview), then [why focused pages beat the whole book](/blog/ai-agent-study-material-focused-sources) and [how to build your video app in under an hour](/blog/build-video-conferencing-app-in-under-an-hour).
