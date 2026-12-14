---
title: "Looking for LiveTutor AI? Meet plugNmeet's Live AI Tutor"
slug: live-ai-tutor-avatar-alternative
authors: [simon]
tags: [ai, ai-tutor, ai-agent, ai-avatar, virtual-classroom, ai-for-education, moodle, wordpress, joomla, self-hosted]
description: "Looking for LiveTutor AI? See how a live AI tutor with an optional avatar works in plugNmeet: private 1-on-1 tutor rooms, or 1-on-1 AI sessions inside a lesson you are teaching, grounded in your own material from Moodle, WordPress, or Joomla."
keywords: ["livetutor ai", "livetutor", "live ai tutor with avatar", "personalized ai tutor", "ai tutor for moodle", "ai tutor for wordpress", "ai tutor for joomla", "livetutor alternative", "ai tutor with own material", "ai tutor sessions in live class"]
---

If you searched for **LiveTutor AI**, **LiveTutor**, or a live tutor with an AI avatar, you are after the same thing most educators describe: a tutor that talks with a student in real time, shows a face on screen, and teaches from the school's own material instead of generic answers.

plugNmeet brings that use case to your own server and to the tools you already use. You can add an AI co-tutor to a live conference or give each learner a private 1-on-1 tutor session. The **avatar is optional**; the tutor can also draw on the whiteboard, write in the shared notepad, and quiz learners on the same screen.

plugNmeet is independent software and is **not affiliated with, endorsed by, or connected to LiveTutor AI or any product called LiveTutor**.

<!--truncate-->

![AI tutor presenting on the whiteboard as a video avatar](/img/ai-agent/ai-agent-product-demo.jpeg)

---

## Two ways to use a live AI tutor

The first decision is not the voice or the face. It is where the tutor sits.

### Mode 1: A private 1-on-1 tutor room

Here the room *is* the lesson. A student opens the link or the activity, and their own tutor session starts on entry — no teacher waiting in the room, no scheduling step.

- The tutor speaks, pauses, and lets the student cut in at any point.
- It works the problem step by step on the whiteboard and writes the key points in the shared notepad.
- It can run a quiz or a poll and respond to the answer within seconds.
- A session report is saved afterwards, with what was covered and what to practise next.

This is the mode most people mean by a **personalized AI tutor**: one learner, one conversation, at the learner's own pace. In Moodle it is the **AI Autonomous Tutor** activity mode; in WordPress and Joomla it is the **Autonomous AI Agent (1-on-1)** room mode — open to anyone with the link, or limited to a list of students you choose.

### Mode 2: An AI co-tutor in your live lesson

Keep your regular multi-user class and enable the AI agent in the room. It joins as another participant, ready to talk through a question, work on the shared whiteboard, add key points to the notepad, or run a quiz or poll. You remain the teacher and moderator.

This mode is different from private tutoring: the AI agent is in the live conference with the participants. If each student needs a private conversation, choose an **Autonomous AI Agent (1-on-1)** room instead. You can make those sessions open to everyone with the link or restrict them to a selected student list.

Both modes are described in the [AI Agent overview](/docs/ai-agent/overview), and the step-by-step setup is in [Get your AI tutor room live in under an hour](/blog/launch-ai-tutor-room-in-under-an-hour).

<figure>
  <img src="/img/ai-agent/ai_avatar_whiteboard01.png" alt="AI tutor's shared notepad with lesson notes and no poll open" />
  <figcaption>Shared notes: the tutor's lesson summary stays visible as the student works.</figcaption>
</figure>

<figure>
  <img src="/img/ai-agent/ai_avatar_poll_whiteboard02.png" alt="AI tutor presents a poll alongside whiteboard material" />
  <figcaption>Quick check: the student answers a poll while the tutor's whiteboard remains in view.</figcaption>
</figure>

## It teaches from your material

A tutor that invents answers is worse than no tutor. plugNmeet answers from the sources you attach, and every session stays on the topic you set.

In the integration plugins, the knowledge fields sit in the room or activity settings. You can attach:

- **Knowledge files** — PDF, Word, Excel, PowerPoint, text, or images, up to 10 MB per file.
- **Knowledge URLs** — HTTPS pages or direct file links.

Files and URLs share one limit of **20 sources**, so the practical approach is to attach the pages this lesson covers rather than the whole handbook. Why that matters: [your AI tutor needs the right pages, not the whole book](/blog/ai-agent-study-material-focused-sources).

### Teaching from a phone photo

This is the case educators ask about most, because it solves a daily problem: the worksheet exists only on paper, and the lesson starts in ten minutes.

1. Photograph the worksheet or the textbook page with your phone.
2. Upload the photo through your LMS or CMS media picker — the Moodle file picker, the WordPress media library, or the Joomla media manager.
3. Select that image as a **knowledge file** for the room or activity.
4. Set the topic and instructions to that page, then start the session.

The tutor reads the page, so the questions it asks and the problems it draws are the ones printed there. A clear photo of a single page often works better than the full PDF, because the tutor is not guessing which chapter you meant.

Two practical notes: the documented image formats are **PNG, JPG, JPEG, and WebP** (convert HEIC photos from your phone to JPG first if needed), and image reading needs a vision-capable model on the server. With a text-only configuration, documents are still read for their text; only images are skipped.

Material reaches the tutor as attached sources. It is not a camera feed — the tutor looks at the whiteboard and the shared notepad, never at a webcam or a screen share.

## What makes it a lesson and not a talking avatar

A moving face is easy to watch. On its own it does not teach anything. What turns the session into a lesson is a loop the tutor repeats — **ask, wait, draw, keep, check** — using your page as the material.

Here it is with one photographed worksheet on fractions:

1. **It asks before it tells.** "Before I go on — what would you do with 3/4 and 1/6?" The student answers out loud, in their own words, and the tutor waits for it.
2. **It draws one step at a time.** The common denominator goes on the whiteboard, then the first fraction is converted, then the second, then they are added. If the reasoning slipped, the tutor points at that step and asks a guiding question instead of starting the page again.
3. **It keeps the takeaway.** The rule and the worked example go into the shared notepad, so the student leaves with notes to reread instead of the memory of a conversation.
4. **It checks understanding immediately.** A short quiz or poll appears, the student answers in the poll panel, and the tutor replies to that specific answer — confirming it, correcting it, or asking the next question up.
5. **It hands the pen over.** For a practice step the tutor can unlock the board so the student writes the working, then reads it and comments. With a countdown timer running, it checks the board and the notepad when time is up.

Two details keep this comfortable in a real class: the tutor's own actions are tracked separately and it can undo its last changes without erasing a student's work; and only one poll or quiz is active at a time, keeping each step clear for the learner.

Compare that with an assistant that only talks while a face moves: the student listens, nods, and forgets. The board, the notes, the quiz, and the student's own turn to solve something are what make the difference.

What the tutor can do on each surface, and what it deliberately cannot, is covered in [an AI agent in the room, not just on the recording](/blog/ai-agent-for-meetings-in-the-room) and in [Agent Capabilities & Guardrails](/docs/ai-agent/tools-and-capabilities). If you want the whiteboard side in more depth, see [the integrated whiteboard experience](/blog/integrated-whiteboard-experience).

## After the session: a report you can act on

A 1-on-1 session that leaves no trace is hard to build on. Every session therefore ends with an **AI Session Report**, and it is written for the person who plans what comes next:

- **What was covered** — the concepts worked on, and the questions that were asked.
- **How the student did** — overall score and mastery level, plus the concepts mastered, still practised, and struggled with, and the key terms the student used.
- **Quiz results** — how many questions were answered, the accuracy, and which ones were wrong.
- **Where the session stopped** — the last activity and the exact point it reached.
- **What to do next** — a suggested focus for the next session, the first concrete action to take, a short warm-up, and the success criteria to check.
- **A short written summary** you can paste into a course note, a parent message, or a student record.

The full transcript of the session is stored next to the report, so you can read exactly what was said. In the plugins the report opens from the artifacts list and exports to Excel with one click; through the API it arrives as an artifact you can feed into your own systems. The report structure is documented in [Summaries & Usage Artifacts](/docs/ai-agent/artifacts-and-billing), and how teachers use it is in the [education guide](/docs/ai-agent/educator-guide#reading-post-session-mastery-reports).

The report can also carry the session forward: pass its context into the student's next session, and the tutor resumes from the exact stopping point instead of starting over. That is what makes a weekly tutoring rhythm possible instead of a series of disconnected demos.

## The avatar is a face, not the teacher

The avatar is optional. The conversation is handled by the voice tutor; an avatar provider renders that voice as a real-time, lip-synced video participant in the room. If students engage better with a face on screen, switch it on. If audio is enough, skip it — avatar video minutes are billed separately from AI audio and token usage.

Be precise about what the face adds: it does not add the interactivity. The tutor decides to ask a question, draw a step, write the note, or react to an answer; the avatar only gives that voice something to look at. Voice-only and avatar sessions run the same lesson loop.

Supported providers, per-room credentials, and how the avatar joins are covered in the [avatar providers guide](/docs/ai-agent/providers/avatar). For the visual side in a live call, see [real-time AI avatar video calls](/blog/real-time-ai-avatar-video-calls).

## Where it runs

plugNmeet is self-hosted, so you control where the meeting platform runs and how it is configured. You can connect the AI service or provider that fits your deployment needs. Inside your teaching platform, the setup is a setting on a room or activity:

- **Moodle** — [AI tutor activities and knowledge files](/docs/user-guide/moodle-integration#configuring-the-agent)
- **WordPress** — [autonomous rooms and agent configuration](/docs/user-guide/wordPress-integration#agent-configuration)
- **Joomla** — [agent rooms and what they turn on](/docs/user-guide/joomla-integration#what-agent-rooms-turn-on)
- **Any other platform** — [the developer guide](/docs/ai-agent/developer-guide) covers creating and joining rooms through the API

For private 1-on-1 rooms, admins and moderators land in the main room first—even if they are on the allowed-participant list—and can open a running session to observe and help. A participant who is allowed into a private session goes straight to their own tutor. In a regular live conference, the AI co-tutor joins the same room as the class. The AI Agent is in beta, so plugin screens may still change before general release.

## Start with one lesson

Pick a single topic, photograph or export the two or three pages it really covers, and run one 10-minute test session yourself in each mode. The difference between a tutor that has your material and one that does not is usually obvious in the first minute — and the report afterwards will tell you where to take the next lesson.

Start with the [AI Agent overview](/docs/ai-agent/overview) and the [education guide](/docs/ai-agent/educator-guide), or follow [Get your AI tutor room live in under an hour](/blog/launch-ai-tutor-room-in-under-an-hour).
