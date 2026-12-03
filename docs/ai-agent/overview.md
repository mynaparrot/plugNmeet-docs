---
title: "Autonomous AI Agent for Live Video Workspaces: Overview & Concepts"
description: "Learn how the plugNmeet AI Agent works as a voice-first, whiteboard-aware assistant inside a live WebRTC room for virtual teaching, interactive product demos, and technical onboarding."
keywords: [ai agent, agentic ai, ai tutor, virtual teacher, interactive product demo, ai whiteboard, voice ai, webrtc ai, self-hosted ai assistant, plugnmeet ai, sales enablement, customer onboarding, ai video avatar, real-time ai avatar, interactive ai presenter]
sidebar_label: Overview & Concepts
sidebar_position: 1
---

import AiAgentShowcase from '@site/src/components/AiAgentShowcase';

# Autonomous AI Agent for Live Video Workspaces

The plugNmeet AI Agent is a **voice-first AI agent** that joins a live video room as a participant. It talks with people in real time, either by voice alone or **on camera as a lip-synced video avatar**. It reads and draws on the shared whiteboard, writes into the shared notepad, runs quizzes and polls, and then leaves a structured summary behind.

It is built for **virtual teaching, interactive product demos, sales enablement, and customer onboarding** — anywhere a conversation needs visual work to go with it. It runs fully self-hosted inside plugNmeet.

It works as agentic AI inside your WebRTC room — it doesn't just answer, it acts on the whiteboard, notepad, and quizzes to move the lesson or demo forward.

<AiAgentShowcase />

:::info Under Active Development
Live transcription, translation, AI Text Chat, and meeting summarization are stable. Only the voice AI Agent is still under active development. One-click support for **Moodle, WordPress, and Joomla** will come after release. Until then, setup is done through the plugNmeet API.
:::

## What the AI Agent Does

- **Talks by voice.** Have a real conversation. You can interrupt it at any time.
- **Teaches on the whiteboard.** Explains with drawings, diagrams, slides, and examples.
- **Writes notes.** Saves checklists and key points in the shared notepad.
- **Checks understanding.** Runs quick quizzes and polls, then explains each answer.
- **Appears on camera (optional).** Can show as a real-time AI video avatar and lip-synced presenter.
- **Stays on topic.** Follows the lesson or demo topic you set, and politely steers back when needed.

It sees **only the whiteboard and the shared notepad**. It never watches webcams or screen shares.

## Three Ways to Use It

Every session is private **1-on-1** in a breakout room. The main room works as a lobby.

### 1. Teacher-led (`NORMAL_ROOM`)

Everyone joins the normal video conference first. Then the teacher or host sends selected people to separate private breakout rooms for 1-on-1 time with the AI, instead of group discussion. Best for guided practice in class, live sales calls, and assisted onboarding.

### 2. Fixed group (`CONTROLLED_USERS`)

You list in advance who is allowed (up to 32 people). When a listed person joins, they are moved to their own private AI session automatically. Others stay in the lobby and cannot start an AI session. Best for a class roster, new hires, or named customers.

### 3. Self-service link (`OPEN_PER_USER`)

Anyone who opens the link gets their own private AI session right away, 24/7, with no host needed. Best for exam prep rooms, website product demos, and help pages.

:::tip Same three ways, everywhere
Education, product demos, and onboarding all use the same three ways above. Start with teacher-led when you want to be present. Use a fixed group for a known list of people. Use a self-service link when people need help any time.
:::

Your technical team picks the way when the room is created. See the [Developer & API Guide](/docs/ai-agent/developer-guide).

## What You Can Use It For

### 1. Education & Virtual Teacher

Each student gets a patient 1-on-1 AI tutor. It explains in simple words, shows steps on the AI whiteboard, asks questions, and writes a mastery report for the teacher.

See the [Education & Virtual Teacher guide](/docs/ai-agent/educator-guide).

### 2. Interactive Product Demos & Sales

A visitor opens your demo link any time. The agent walks through your slides, sketches how your product fits, answers from your approved docs, asks short discovery questions, and sends a summary to your sales team.

See [Product Demos, Sales & Business](/docs/ai-agent/business-and-use-cases).

### 3. Technical Onboarding & Support

A new customer or engineer meets the agent to follow a checklist in the notepad and a simple diagram on the board. They leave with clear next steps.

See [Product Demos, Sales & Business](/docs/ai-agent/business-and-use-cases).

## How It Differs From Other Tools

| Tool type | What it does | What the plugNmeet AI Agent adds |
| --- | --- | --- |
| **Meeting transcription bot** | Listens quietly and writes notes after the meeting. | Speaks, responds, and works with you during the session. It joins as a participant, not an observer. |
| **Text chatbot** | Answers typed questions in a chat box. | Talks by voice and works on the shared whiteboard and notepad. You can interrupt it mid-sentence. |
| **Webcam or screen AI** | Watches faces, cameras, or screens. | Looks **only** at the whiteboard and shared notepad. It never watches webcams or screen shares. |
| **Generic voice assistant** | Answers from a general prompt. | Stays on your lesson or demo topic and gently steers back when asked off-topic questions. |

## What the AI Agent CAN and CANNOT Do

| Area | Can do | Cannot do |
| --- | --- | --- |
| **Conversation** | Hold a live spoken conversation, let you interrupt, and speak in your chosen language and pace. | Talk about topics outside the one you set, or keep going after time runs out. |
| **Vision** | See the **whiteboard** and the **shared notepad**. | See webcams, screen shares, or any other video. |
| **Video avatar** | Appear on camera as a real-time, lip-synced AI video avatar and interactive presenter. | Run with end-to-end encryption turned on. The avatar needs encryption off to join as a video participant. |
| **Whiteboard** | Draw shapes and text, show slides page by page, sketch diagrams, point with a laser pointer, and zoom to details. | Remove or change work that you or students created. |
| **Shared notepad** | Read the notes and add checklists and key points block by block. | Write when you have turned notepad writing off for the room. |
| **Quizzes and polls** | Create quizzes and polls, close them, read results, and explain each answer right away. | Grade work that was never shared on the board, in the notepad, or in conversation. |
| **Knowledge** | Answer from your approved docs and pages when you allow it. | Browse the open web or reach private internal pages on its own. |
| **Memory** | Pick up from the last summary when your system passes it back in. | Remember people automatically between visits. |
| **Summary and cost** | Leave a written session summary and track usage for the room. | Bill you when you use your own provider key (BYOK). |

Details are in [Agent Capabilities & Guardrails](/docs/ai-agent/tools-and-capabilities).

The agent grounds its answers in your approved sources: documentation pages plus PDF, Word, Excel, PowerPoint, text, and image files you list as knowledge sources. See the [Developer & API Guide](/docs/ai-agent/developer-guide#external-knowledge--external-mcp-security).

## What Happens After Each Session

1. **You get a summary.** What was covered, what was mastered, quiz results, and what to do next. Teachers use it to plan the next lesson. Sales teams send it to the CRM.
2. **Usage is tracked.** Time and cost are reported to the parent room.
3. **You can continue later.** Pass the last summary back in, and the agent picks up where it left off.

## Other AI Helpers in the Same Room

The voice agent is not alone. The same room can also provide live captions and translation, automatic meeting notes, and a text copilot for the host:

- [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation)
- [AI Meeting Summarization](/docs/ai-agent/meeting-summarization)
- [In-Meeting AI Text Chat](/docs/ai-agent/ai-text-chat)

Server setup, providers, and pricing are in [Server & Provider Setup](/docs/ai-agent/configuration).

## Where to Go Next

| If you want to… | Start here |
| --- | --- |
| Run 1-on-1 AI tutoring | [Education & Virtual Teacher](/docs/ai-agent/educator-guide) |
| Run demos or onboarding | [Product Demos, Sales & Business](/docs/ai-agent/business-and-use-cases) |
| See limits and safety rules | [Agent Capabilities & Guardrails](/docs/ai-agent/tools-and-capabilities) |
| Connect the API | [Developer & API Guide](/docs/ai-agent/developer-guide) |

## Related Reading

- [How to Add AI Meeting Assistant Features](/blog/how-to-add-ai-meeting-assistant-features)
- [How AI Transforms the Virtual Classroom](/blog/ai-transforms-virtual-classroom)
- [Self-Hosted Video Conferencing with OpenAI](/blog/2026/07/13/self-hosted-video-conferencing-ai-openai-plugnmeet)
- [Security Overview](/docs/security-overview): how AI data flows and E2EE interact.
- [Mobile & Desktop App Integration](/docs/developer-guide/mobile-app-integration): build interactive AI mobile or desktop apps (iOS, Android, Flutter, React Native, Electron) using native media and WebView.
