---
title: "Why Your AI Tutor Needs the Right Pages, Not the Whole Book"
slug: ai-agent-study-material-focused-sources
authors: [simon]
tags: [ai-agent, ai-tutor, virtual-classroom, ai-for-education, product-demo, self-hosted]
description: "An AI tutor is only as good as the material you give it. Why focused pages beat a full handbook, how to split a chapter across sessions, and how to keep costs down."
keywords: ["ai tutor with course material", "ai agent knowledge base", "ai study material upload", "ai tutor accuracy", "ai agent cost per session", "ai tutor for moodle", "interactive product demo ai"]
image: /img/ai-agent/whitebaord_with_shared_notepad.png
date: 2026-12-03
---

You upload a 200-page handbook to your AI tutor, start a 20-minute lesson, and the answers feel vague. Another teacher uploads three pages for the same lesson — and her students get precise explanations, examples from their chapter, and quizzes that match the syllabus.

The difference is not the model. It is the material. A plugNmeet AI agent teaches, demos, and onboards on a shared whiteboard, and it grounds every answer in the sources you attach: documentation pages, PDFs, Word and Excel files, PowerPoint slides, or even images. Give it the right pages and the session becomes specific and useful. Give it nothing — or everything — and it falls back to generic training data.

<!--truncate-->

![AI tutor teaching from focused study material on the shared whiteboard](/img/ai-agent/whitebaord_with_shared_notepad.png)

---

## The problem: no material means generic answers

Without your sources, the agent answers from its own training data. That data may be outdated, too general, or simply wrong for your course or product. A fractions lesson becomes "fractions in general" instead of *your* chapter 5. A product demo becomes plausible-sounding features instead of *your* documentation.

The fix is simple: attach the pages this session actually covers. Our free [Moodle](/docs/user-guide/moodle-integration#configuring-the-agent), [WordPress](/docs/user-guide/wordPress-integration#agent-configuration), and [Joomla](/docs/user-guide/joomla-integration#what-agent-rooms-turn-on) plugins all include knowledge file upload plus knowledge URLs right in the AI room settings — see the plugin guides for examples. For API setups you list them as `allowed_knowledge_urls`. The server downloads and reads them for the agent — up to 20 sources per room, 10 MB and the first 25 pages per document.

## Rule 1: attach only the slice, never the library

Every extra document is ingested, cached, and shown to the model, which costs tokens on every session. A full handbook attached to a short lesson wastes money and distracts the agent with chapters nobody asked about.

A good rule: if the lesson covers pages 1–3, attach pages 1–3. Nothing else.

## Rule 2: split a chapter across sessions

One topic rarely fits one session. Set the topic and instructions to one slice at a time:

- **Session 1:** pages 1–3, "what a fraction means". The tutor teaches only those pages.
- **Session 2:** page 4 only, "adding fractions". It is harder, so it gets its own session.
- **Session 3:** pages 5–6, "word problems".

The same pattern works for onboarding: concepts first, the hard configuration step alone, examples last. Each room in WordPress or Joomla — or each activity in Moodle — covers one slice with its own topic.

```mermaid
flowchart LR
  A["Whole book attached"] --> B["Vague answers and higher cost"]
  C["Focused slice attached"] --> D["Precise answers"]
  D --> E["Session summary"]
  E --> F["Next slice, with context carried over"]
```

## Rule 3: let the summary carry the context

You do not need to re-attach old pages to keep continuity. The agent writes a structured summary after every session, and the next session picks it up automatically — in Moodle, turn on **Remember student progress**; on API rooms, pass the summary as `previous_session_context`.

A one-line summary ("learned numerators and denominators on pages 1–3") is enough. The full pages stay behind, answers stay accurate, and you pay only for the pages each session actually reads.

## Try it this week

Pick one lesson, attach its three pages, and set the topic to that slice. Then compare it with a session that had the whole book. The difference — in precision, in quizzes, in cost — is the whole point of focused material.

Start with the [AI Agent overview](/docs/ai-agent/overview), the [Education guide](/docs/ai-agent/educator-guide), or [Product demos and business workflows](/docs/ai-agent/business-and-use-cases). For setup details, see [external knowledge in the Developer guide](/docs/ai-agent/developer-guide#external-knowledge--external-mcp-security) — and for the classroom angle, [how AI transforms the virtual classroom](/blog/ai-transforms-virtual-classroom).
