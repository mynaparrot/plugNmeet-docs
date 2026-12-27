---
title: "Build a 24/7 AI Product Demo Agent for SaaS Sales"
slug: ai-product-demo-agent-for-saas-sales
authors: [bob]
tags: [ai-agent, product-demo, saas, sales-enablement, customer-onboarding, self-hosted, wordpress, joomla]
description: "Build a 24/7 AI product demo agent for SaaS: let prospects explore slides, ask grounded questions, answer qualification polls, and hand the session summary to your CRM through a webhook."
keywords: ["AI product demo agent", "AI sales demo agent", "24/7 product demo", "AI sales engineer", "AI customer onboarding assistant", "AI lead qualification", "interactive SaaS demo", "WordPress AI product demo", "Joomla AI product demo", "AI agent plugin"]
image: /img/ai-agent/ai-agent-product-demo.jpeg
date: 2026-12-27
---

A prospect finds your SaaS product after your sales team has signed off for the day. A static product tour can show a prepared path; a human demo usually means waiting for a meeting. An **AI product demo agent** offers another option: a private, live conversation that can present approved materials, answer product questions, and leave useful context for your team.

With plugNmeet, the agent joins a video room as a participant. It can talk with a visitor, present uploaded slides on the shared whiteboard, draw a diagram, ask discovery questions, and write a session summary. If you already run WordPress or Joomla, the ready-to-use plugNmeet plugin can create that demo room from your site administration—no custom room-creation code required.

<!--truncate-->

![AI agent presenting on camera and drawing on a shared whiteboard during a product walkthrough](/img/ai-agent/ai-agent-product-demo.jpeg)

> **Related reading:** [AI Agent for Meetings](/blog/ai-agent-for-meetings-in-the-room) explains how an in-room agent differs from after-call note-takers. [How to Add an Interactive AI Assistant](/blog/how-to-add-ai-meeting-assistant-features) covers live captions, translation, and meeting summaries.

---

## A product demo agent is more than a tour or a note-taker

An interactive tour guides visitors through a fixed sequence of screens. A meeting note-taker listens and summarizes after the call. A product demo agent takes part in the conversation while it is happening: it can ask what the visitor wants to learn, choose relevant material, explain it, and respond to follow-up questions.

| Approach | What the visitor gets | Where an AI product demo agent differs |
| --- | --- | --- |
| Self-guided product tour | A prepared, click-through path | A live conversation that can adapt its explanation and use shared visual material |
| Meeting note-taker | A transcript or summary after a call | A participant that can answer, present, draw, and ask questions during the session |
| Website chatbot | Text answers in a chat widget | A private voice conversation with a shared whiteboard, slides, polls, and a session summary |

One important distinction: this is **not** an agent that autonomously clicks through your production SaaS interface or changes customer data. It guides a conversation using materials you provide—such as slides and approved documentation—and can draw diagrams to explain a workflow. If prospects need a hands-on sandbox, pair the AI demo with your existing trial environment.

## What the visitor experiences

A useful AI sales demo should feel like a short discovery conversation, not a feature dump. A visitor opens a demo link and gets a private session with the agent. A typical flow looks like this:

1. **Find the visitor's goal.** The agent asks what the person wants to solve and what kind of team or workflow they have.
2. **Show the relevant material.** It presents selected PDF or Office slides page by page on the shared whiteboard, instead of walking through the whole deck.
3. **Make the explanation visual.** When the visitor describes a current setup, the agent can draw a simple architecture or process diagram and write key points in the shared notepad.
4. **Answer from approved sources.** It can answer from documentation pages and files you explicitly allow. If enabled, it can also use a connected read-only MCP server with a narrow tool allow-list.
5. **Ask a short qualification question.** A poll can ask about team size, the workflow the visitor needs, or which capability matters most.
6. **Hand off context.** At the end, a structured session summary can give a salesperson the visitor's needs, questions, and suggested next steps.

The shared workspaces make the demo concrete: the visitor can see the diagram and notes produced during the conversation. The agent sees the shared whiteboard and notepad, not the visitor's webcam or screen share.

```mermaid
flowchart LR
  A["Visitor opens demo link"] --> B["Private agent session"]
  B --> C["Slides, diagram and notes"]
  B --> D["Short qualification poll"]
  C --> E["Session summary"]
  D --> E
  E --> F["Backend webhook to CRM"]
```

The diagram above is a workflow summary, not a screenshot: visitors see the slides, diagram, and notes created during their own session.

## Choose how the AI sales demo starts

The room mode determines who gets a session and when:

| Goal | Session mode | How it works |
| --- | --- | --- |
| Offer a self-service demo link on your site | `OPEN_PER_USER` | Each visitor gets a separate 1-on-1 session automatically, without a host starting it. |
| Let a salesperson lead a scheduled demo | `NORMAL_ROOM` | A moderator starts a private AI session from the room's breakout controls. |
| Give demos or onboarding to a known customer list | `CONTROLLED_USERS` | Only the participants you authorize can start their own sessions. |

For a demo visitors can start without waiting for a host, `OPEN_PER_USER` is usually the natural fit. Set `max_concurrent_sessions` to a number your server capacity, provider budget, and support process can handle. The server caps this setting at 16 concurrent sessions per room, so round-the-clock availability still depends on free capacity.

## Start without custom development: WordPress and Joomla plugins

If you manage a WordPress or Joomla site, start with the plugNmeet plugin for that platform. You can configure the demo from the site administration UI and share it through your existing site—no room-creation JSON or custom visitor entry flow is needed. The plugin handles the room setup, but it does not install the AI service for you: the plugNmeet server still has to be configured for AI Agent, using either its hosted AI service or your own provider account. If your server is already configured, you can create the room from the plugin UI.

**Before you start**

- A working plugNmeet server with the AI Agent service enabled (hosted AI or your own provider/BYOK).
- A short slide deck for one product area and only the documentation pages that support that demo.
- The topic, instructions, and the point at which the agent should hand the conversation to a person.

### WordPress: use the product-demo preset

In the plugNmeet WordPress plugin:

1. Enable **AI Agent** in **Plug-N-Meet > Settings**.
2. Create or edit a room and choose **Autonomous AI Agent (1-on-1) → Open session for each user**.
3. In the **AI Agent & 1-on-1 autonomous session** card, set the topic and choose **Product demo** under **Preset instructions**.
4. Add the slides and approved knowledge files or URLs for the demo, then publish the room using the plugin's usual shortcode or direct link.

Each visitor gets a separate private session, subject to the room's concurrency limit. See the [WordPress integration guide](/docs/user-guide/wordPress-integration) for the plugin setup and room options.

### Joomla: configure the demo in the room form

In Joomla, enable **AI Agent** under **System > Global Configuration > plugNmeet > AI Agent**. Then edit a room, choose **Autonomous AI Agent → Open session for each user**, and enter the topic and instructions. Add the approved knowledge files or URLs, then publish the room through a Joomla menu item so visitors can start their own private sessions.

The Joomla guide documents these room controls but does not list a dedicated product-demo preset; you can adapt the instructions in the example below. See the [Joomla integration guide](/docs/user-guide/joomla-integration).

For a scheduled demo with a salesperson, choose the normal conference mode in either plugin and enable the agent as an additional participant. Use this quick decision guide:

| Choose | Best when |
| --- | --- |
| WordPress or Joomla plugin | You are publishing the demo on an existing site and can configure the room in the admin UI. |
| plugNmeet API | You are building a custom SaaS portal, creating rooms from your backend, or automating the handoff. |

Use the API section below only for the second case.

## For custom integrations, configure a focused room with the API

If you are building a custom SaaS portal or want to create demo rooms from your backend, the example below shows the core of an `OPEN_PER_USER` room. It is an illustrative fragment of the room-creation request; add the other room fields required by your integration.

```json
{
  "room_id": "acme-product-demo",
  "metadata": {
    "room_title": "Acme product demo",
    "room_features": {
      "insights_features": {
        "is_allow": true,
        "ai_agent_features": {
          "is_allow": true,
          "session_mode": "AI_AGENT_SESSION_MODE_OPEN_PER_USER",
          "auto_session_config": {
            "max_concurrent_sessions": 4,
            "auto_start_agent": true
          },
          "agent_display_name": "Acme Product Guide",
          "system_prompt": "You are Acme's product guide. Ask what problem the visitor wants to solve. Present only the most relevant slides. Answer from approved product sources. Draw a simple diagram when useful. Ask at most two qualification questions. If a question is not covered by approved sources, say so and offer a human follow-up. Never ask for secrets or credentials.",
          "topic": "Acme Analytics product demo",
          "allowed_subtopics": ["product features", "common workflows", "technical setup"],
          "forbidden_topics": ["pricing negotiation", "contract commitments", "roadmap promises"],
          "allow_whiteboard_write": true,
          "allow_polls": true,
          "allow_web_fetch": true,
          "allowed_knowledge_urls": ["https://docs.acme.example/product/"],
          "max_session_seconds": 1200,
          "max_audio_minutes": 25
        }
      }
    }
  }
}
```

A few choices in this configuration matter more than the prompt's length:

- **Keep the topic narrow.** Give the agent a clear product area and a short list of allowed subtopics. Direct pricing negotiations, legal commitments, and roadmap promises to a person.
- **Use sources you control.** Turn on `allow_web_fetch` only when needed and set `allowed_knowledge_urls` to the product pages and documents the visitor may use. The agent does not browse the open web freely.
- **Limit external tools.** If you connect an MCP server, make it read-only and allow only the specific lookup tools the demo needs. Do not expose an internal admin API.
- **Set session and concurrency limits.** Use `max_session_seconds`, `max_audio_minutes`, and `max_concurrent_sessions` to contain usage and provider costs.
- **Do not collect credentials in the conversation.** Ask visitors to use a secure signup or support flow for account access, keys, or sensitive implementation details.

For provider setup and the complete field reference, see the [Developer & API Guide](/docs/ai-agent/developer-guide) and [Server & Provider Setup](/docs/ai-agent/configuration).

## Turn the demo summary into a useful handoff

When the session ends, plugNmeet creates an `AI_AGENT_SESSION_SUMMARY` artifact and sends an `artifact_created` webhook. plugNmeet does not write directly to your CRM: your backend listens for the webhook, fetches the artifact, and maps the relevant fields into your CRM or support system.

For example, the sales handoff can include:

- The visitor's stated goal and the product areas discussed.
- Questions the agent could not answer from the approved sources.
- Poll responses and points the visitor wants to explore next.
- A short narrative summary and a suggested follow-up focus.

Treat the summary as a starting point for the human follow-up, not as an automatic buying-intent score. Review the content before using it to make pipeline decisions. The artifact fields and retrieval flow are documented in [Summaries & Usage Artifacts](/docs/ai-agent/artifacts-and-billing).

## Start with one use case

Before adding an AI demo agent to every product page, test one focused workflow:

1. Pick one product area and prepare a short slide deck.
2. Allow only the documentation pages that support that demo.
3. Write a prompt that asks a couple of discovery questions and defines when to hand off to a human.
4. Create an `OPEN_PER_USER` room with a conservative concurrency cap.
5. Test it with common visitor questions, an unanswered question, and a request that should go to a salesperson.
6. Review the summaries and adjust the sources and prompt before sharing the link publicly.

For the full set of business workflows, see [Product Demos, Sales & Business](/docs/ai-agent/business-and-use-cases). For what the agent can and cannot see or do, read [Agent Capabilities & Guardrails](/docs/ai-agent/tools-and-capabilities).

A well-scoped AI product demo agent will not replace a sales engineer. It can make the first product conversation easier to start, keep routine questions grounded in your own material, and give your team a better-informed handoff when a prospect is ready to talk with a person.

---

**Start your demo without custom development.** Follow the [WordPress integration guide](/docs/user-guide/wordPress-integration) or [Joomla integration guide](/docs/user-guide/joomla-integration) to create an AI demo room from your site. If you are building a custom app, start with the [AI Agent overview](/docs/ai-agent/overview) and the [Developer & API Guide](/docs/ai-agent/developer-guide).