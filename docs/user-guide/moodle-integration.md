---
title: plugNmeet Moodle Plugin | Add Video Conferencing to Moodle
description: How to install and configure the plugNmeet Moodle plugin to add a live video conference activity to your Moodle courses for online classes.
keywords: [moodle, plugin, moodle integration, virtual classroom, online class, e-learning, moodle webrtc]
sidebar_position: 5
sidebar_label: Moodle Integration
---

# How to Add a Video Conferencing Activity to Moodle with Plug-N-Meet

Welcome to the definitive guide for integrating **plugNmeet**, a powerful, open-source **Moodle video conferencing** platform, into your Moodle courses. This document provides a comprehensive walkthrough, from initial setup to leveraging advanced features, ensuring you can build a seamless and engaging **virtual classroom** experience. With this **free video conference software**, you can host **live online classes**, webinars, and meetings without ever leaving your Moodle site.

---

## 1. Introduction: Why plugNmeet is the Best Choice for Moodle

plugNmeet is not just another video meeting tool; it's a complete **virtual classroom** solution built for deep integration with Moodle.

-   **Seamless Native Experience**: The classroom loads directly within your Moodle layout. To your students and teachers, it feels like a natural part of your site, not a third-party tool. This boosts user adoption and reduces confusion.
-   **Open Source and Free**: As a leading **open source video conferencing** solution, plugNmeet gives you complete ownership. You control your data, your infrastructure, and your costs.
-   **Deep Moodle Integration**: plugNmeet hooks directly into Moodle's core systems, including the calendar, activity completion, grading, and user permissions, for a truly integrated experience.
-   **Rich Feature Set**: It's packed with tools designed for education, including an interactive whiteboard, breakout rooms, live polling, and advanced analytics.
-   **Unmatched Customization**: Brand the entire virtual classroom—from logos and colors to the layout itself—to perfectly match your institution's identity.

---

## 2. Installation and Configuration

To get started with plugNmeet, your Moodle administrator must install the plugin and connect it to a plugNmeet server. This section covers the installation and configuration of the Moodle plugin itself.

### Step 2.1: Install the plugNmeet Moodle Plugin

1.  Download the latest version of the plugin from the [Moodle Plugin Directory](https://moodle.org/plugins/mod_plugnmeet) or the [official GitHub repository](https://github.com/mynaparrot/moodle-mod_plugnmeet).
2.  Log in to your Moodle site as an administrator.
3.  Navigate to `Site administration > Plugins > Install plugins`.
4.  Upload the plugin's ZIP file and click **"Install plugin from the ZIP file"**.
5.  Moodle will check the plugin and prompt you to **"Upgrade Moodle database now"**. Proceed with the upgrade.

### Step 2.2: Configure the Plugin Connection

This is the most critical step. You need to tell Moodle how to connect to your plugNmeet server. Your server administrator will provide you with the necessary credentials.

1.  After installation, you will be taken to the settings page. You can also find it later at `Site administration > Plugins > plugNmeet`.
2.  **API Configuration**:
    -   **Server URL**: Enter the full URL of your plugNmeet server (e.g., `https://pnm.yourdomain.com`).
    -   **API Key**: Enter the `PLUGNMEET_API_KEY` provided by your server administrator.
    -   **API Secret**: Enter the `PLUGNMEET_SECRET` provided by your server administrator.
3.  **Client Loading Method**:
    -   Choose **Remote (Embedded)**. This is the recommended setting for a seamless, white-label experience where the classroom loads inside your Moodle page.
    -   `Redirect` is a fallback that sends users to the plugNmeet server's default interface, which is not ideal for branding.
4.  **Save changes**. The plugin will attempt to connect to the server. If successful, you're ready to go! If not, double-check your credentials and server URL.

![Screenshot of the Moodle admin settings page with fields for API credentials and the client loading method highlighted.](/img/moodle/moodle_1.png)

---

## 3. Creating and Managing a Live Session

Adding a video conference to a course is simple.

1.  Navigate to the Moodle course where you want to add the session.
2.  Turn **Edit mode** on.
3.  In the desired section, click **Add an activity or resource**.
4.  Select **plugNmeet** from the activity chooser. You will be taken to the activity settings page.

![add plugnmeet activity](/img/moodle/moodle_2.png)

### Detailed Configuration Options

This form gives you granular control over every aspect of the session.

-   **General Settings**:
    -   **Room Title**: The name of your session (e.g., "Weekly Biology Seminar"). This is what students will see.
    -   **Activity mode**: Appears right below the room title once the AI agent is enabled site-wide. Keep **Live Web Conference (Standard)** for a normal room that can also run the agent as a co-tutor, or choose **AI Autonomous Tutor (1-on-1 Study Room)** to run the activity as a private AI study room. See [section 5](#5-ai-agent--ai-tutor-activities).
    -   **Welcome Message**: A custom message that appears in the chat when users join. Great for posting an agenda or instructions.
    -   **Max Participants**: Limit the number of users who can join the session.

-   **Room Features (Collapsible Section)**:
    -   **Moderator must join first**: Prevents students from starting the session without a teacher present.
    -   **Mute on start**: A great classroom management tool to ensure a quiet start to the session.
    -   **Allow Screen Share / Webcams**: Enable or disable these core features. You can even set it to "Admin only webcams" for a presentation-style webinar.
    -   **Allow Breakout Rooms / Max Breakout Rooms**: Lets moderators split the session into smaller groups. Set the maximum number of rooms you may need.
    -   **Pre-assign breakout rooms from course groups**: When enabled, each Moodle course group becomes a breakout room automatically — the room title is the group name and members are pre-assigned. Requires plugNmeet server v2.5.0+ and Moodle plugin v3.0.13+. Takes effect from the next session start; the moderator can still rearrange rooms live.
    -   **Allow Polls**: Enables live polls and quizzes in the session. Required if you want to push polls from Moodle quiz questions during a live class (see below).

-   **Recording Features**:
    -   **Allow Recording**: Master switch to enable/disable all recording types.
    -   **Allow Cloud Recording**: Enables recording directly to the server. This is the most common and useful option.
    -   **Enable Auto Start Cloud Recording**: The session will automatically start recording as soon as the first person joins.

-   **Default Lock Settings**:
    -   These settings establish the *initial* state of the room locks for participants (not moderators).
    -   For a secure-by-default classroom, you can **Lock Screen Sharing**, **Lock Whiteboard**, and **Lock Shared Notepad**. Participants will have to ask for permission (raise their hand) to use these tools.

-   **Availability**:
    -   **Available from**: Sets the start time for the session. This automatically creates an event in the Moodle Calendar, making it a crucial tool for scheduling your **Moodle webinar** or class.
    -   **Deadline**: Sets the end time. After this time, the "Join" button will disappear.

---

## 4. In-Room Features for Engaging Online Classes

plugNmeet is packed with tools to foster interaction and collaboration.

-   **Interactive Whiteboard**: A powerful tool for real-time collaboration. You can draw, write text, upload and annotate PDFs/presentations, and work together with students.
-   **Screen Sharing**: Share your entire screen, a single application window, or a browser tab with high-quality resolution.
-   **Breakout Rooms**: Split your main session into smaller, private groups for focused discussions or project work. Moderators can move between rooms and broadcast messages to all. With Moodle course groups, rooms can be pre-assigned automatically (see below).
-   **Polls**: Create polls on the fly to engage students, check for understanding, or vote on topics. Results can be published live. Teachers can also push a poll straight from a Moodle quiz or question bank question into the live room (see below).
-   **Shared Notepad**: A simple, real-time collaborative text editor for taking shared notes.
-   **AI-Powered Features**: If enabled on the server, you can access:
    -   **Live Transcription & Translation**: Get a real-time transcript of the conversation, which can be translated by users into their preferred language.
    -   **AI Meeting Summarization**: Automatically generate and download a summary of the meeting's key points.
    -   **AI Agent / Tutor**: A voice agent can join a conference room as a co-tutor, or run the whole activity as a private 1-on-1 study room. See [section 5](#5-ai-agent--ai-tutor-activities).

---

## 5. AI Agent & AI Tutor Activities

:::warning Important for administrators
-   **Teachers, admins and moderators always start in the parent room.** They land in the main conference room first, even when their user ID is on the assigned-student list. From there they can view the active sessions and join one, including their own assigned session.
-   **Assigned students go straight to their own 1-on-1 tutoring session.** With a controlled session, a student who is not assigned is denied.
-   **Each participant has a separate 1-on-1 AI session.** Participants join their own session directly, while admins can open any running session from the main room to observe and help.
-   **An admin in the main room is an observer, not the assigned participant.** Microphone, private chat and AI chat are unavailable; public chat works. Moderator agent controls stay available.
:::

:::info AI Agent Availability (beta)
The plugNmeet AI Agent is still in **beta** and has not been released for general availability. Everything in this section describes the beta Moodle plugin implementation and may change before general release. See the [AI Agent overview](/docs/ai-agent/overview) and the [Education guide](/docs/ai-agent/educator-guide).
:::

The AI agent is a realtime voice tutor that runs on your plugNmeet server. Moodle adds two things on top of it: an **AI Autonomous Tutor** activity mode that turns the whole activity into a private 1-on-1 study room, and an optional in-room agent for standard conference activities.

### Prerequisites and Site-Wide Settings

The agent cannot start without server support. Your plugNmeet server must have the AI Agent (Insights) service enabled, either through the plugNmeet hosted AI service or your own AI provider credentials.

Use a Moodle plugin release that includes the AI settings page. Administrators find the defaults and limits at `Site administration > Plugins > plugNmeet > AI Agent & Tutor`.

-   **Enable AI Agent**: On by default. Turning it off hides the AI tutor/agent controls in activity settings and strips the agent from room metadata, so no AI session can start.
-   **Maximum concurrent AI sessions**: The upper bound a teacher may allow for one activity (default 16).
-   **Default / maximum AI session duration**: The pre-filled duration for new activities (default 30 minutes) and the highest value a teacher may set (default 60, hard cap 120).
-   **Allow web fetch globally**: Master switch for web access. When off, no activity can enable it.
-   **Optional provider credentials (BYOK)**: Custom AI provider (Google Gemini or OpenAI), realtime/delegation/summarize models, endpoint and authorization header, plus a talking avatar provider (Beyond Presence, Anam, Simli) with its own avatar ID and key. These secrets stay in the site settings and are never written to room metadata.
-   **External MCP servers**: Up to two HTTPS MCP servers with optional headers, an allowed-tools filter, and a scope (AI Agent, Text Chat, or Shared).

### Activity Modes

When the AI agent is enabled site-wide, the activity settings gain an **Activity mode** selector under the room title:

-   **Live Web Conference (Standard)**: A normal room with all room, recording, chat, and lock features. The agent joins as an in-room co-tutor only when you tick **Enable AI** under **Insights & AI Features** *and* **Enable AI Agent / Co-Tutor** under **AI Tutor & Agent Settings**.
-   **AI Autonomous Tutor (1-on-1 Study Room)**: The activity runs as a private AI study room. Standard conference settings are hidden, including max participants, room duration, "moderator must join first", and auto-generated user IDs. A lesson topic and instructions are required.

The agent is forced into normal-room mode for conference activities; session mode and participant assignment only apply to AI tutor activities. AI tutor rooms are created with analytics and the workspace tools the tutor needs (whiteboard, shared notepad, polls, chat) enabled, and with end-to-end encryption disabled.

### AI Tutor Session Modes

For AI tutor activities, choose how many private sessions the room serves:

-   **Open session for each user** (default): every participant who enters gets their own session, started automatically. Cap this with **Maximum concurrent AI sessions** (1 up to the site limit, pre-filled with the smaller of 5 and the site limit). Enabling guest access forces this mode.
-   **Controlled session for selected students**: only the students you assign get a session. Pick up to **32** enrolled users (the picker only lists users with `mod/plugnmeet:view`); use **Select all**, **Clear all**, or **Add course group** to fill the list quickly. At least one student is required, and guests cannot be assigned. The list is sent to the plugNmeet server with the room, which starts sessions only for those students.

AI tutor rooms do not wait for a moderator: any user allowed into the activity can open the room, including guests with a valid guest link. This is intentional, since the agent is the session host.

### Configuring the Agent

The **AI Tutor & Agent Settings** section configures the agent per activity:

-   **Agent display name** (default `AI Tutor`): what students see on the activity page and in the room.
-   **Lesson topic** (required, 200 characters max) and **Instructions (system prompt)** (required): what the session is about and how the tutor should teach.
-   **Tutor preset**: STEM whiteboard tutor, language coach, or exam preparation coach. Choosing a preset fills the instructions field after a confirmation prompt; **Custom** lets you write your own.
-   **Tool permissions** (all on by default): whiteboard writing, whiteboard vision capture, creating polls/quizzes, notepad writing, and chat messages.
-   **Web access**: **Allow fetching web content** is off by default and only offered when web fetch is enabled site-wide, with an optional list of allowed knowledge sources. Add **Knowledge files** (PDF, Word, Excel, PowerPoint, PNG, JPG, JPEG, or WebP, up to 10 MB each, at most 20 sources including URLs) and/or **Knowledge URLs** (HTTPS pages or direct file links) — the plugNmeet server downloads and reads them for the agent.
-   **Topic guardrails**: strictly enforce the lesson topic (on by default), allowed subtopics, forbidden topics, and topic re-anchoring every 3–12 turns (default 6).
-   **Language and voice**: spoken, target, and instruction language codes, a voice name, and speaking rate (0.5–2.0).
-   **Maximum session duration (minutes)**: one cap drives the AI session, the AI audio, and the talking avatar — 1 minute up to the site limit (hard cap 120).
-   **Remember student progress across sessions** (on by default): the previous session's context is sent with the next join, so the tutor continues where the student stopped.
-   **Use AI tutor score for the gradebook** (default on in AI tutor activities): the best AI session score becomes the grade instead of attendance progress.
-   **Talking avatar**: available only when the administrator allows it. Avatar video minutes are billed separately from AI audio and token usage.
-   **Mandatory agent actions & milestones** (advanced): how often the tutor must draw on the whiteboard, run quizzes, write notes, and give exercises (each 0–20), plus required milestones (up to 16 entries of 240 characters). Leave them at 0 or empty to skip. A quota is only sent for a tool you allowed.

:::tip Make the AI session more helpful: give it the right pages
The tutor can only teach well what you give it. Without your material, it answers from generic training data, which may be outdated or wrong for your course. With the right pages, it teaches your chapter, follows your steps, and quizzes from your material.

- **Don't upload the whole book.** Attach only the pages each lesson covers. Extra files cost more (the server reads and prepares every file) and distract the tutor.
- **Split a chapter across activities.** One activity = one slice. Example: Chapter 5 on fractions becomes Activity 1 (pages 1–3: what a fraction means), Activity 2 (page 4 only: adding fractions — harder, so it gets its own session), Activity 3 (pages 5–6: word problems). Set each activity's lesson topic to its slice.
- **Carry the story forward.** Turn on **Remember student progress across sessions**, so the next activity knows what was already taught without re-reading those pages. The tutor then continues instead of starting over.
:::

### What Students Experience

1.  The activity page shows an AI banner with the agent name and lesson topic instead of a live-session dashboard.
2.  Students in an AI tutor activity get **Start AI tutoring session** the first time, and **Continue AI tutoring session** once a session summary exists for them.
3.  Clicking it fetches a join token and opens the room in a new tab. The tutor session starts automatically: there is no moderator to wait for and no separate agent login.
4.  Students never see the in-activity live dashboard in AI tutor activities; only users with `mod/plugnmeet:manage` do. Whiteboard upload and "Add Poll from Quiz" belong to conference activities and are hidden here.
5.  Guests join with a valid guest link when guest access is enabled for the activity, and always get an open session of their own.

### Reports, Completion, and Grades

AI sessions are reported from the session summary artifact that the server generates when a session ends:

-   The Moodle webhook folds each summary into the student's activity stats: sessions completed, best score, session duration, plus poll, whiteboard, and microphone signals. Each artifact is counted only once.
-   **Activity completion** gains two rules: **AI tutoring session completed** and **minimum AI score** (0–100). They only appear when the activity actually runs an agent.
-   The teacher attendance report adds **AI sessions completed** and **AI best score** columns, and the per-student attendance view shows the last mastery report (score, best score, mastery level, concepts mastered/practiced/struggled with, quiz accuracy, next focus, recommended warm-up) with a continuity notice.
-   The **Artifacts** tab lists the AI tutor session summary with a mastery report (narrative summary, rubric notes, quiz evaluation, workspace activity, token and avatar usage with estimated cost, progress log, and the plan for the next session), plus AI agent transcript, AI agent usage, and AI agent avatar usage artifacts.
-   The AI summary can be downloaded as an XLSX report by users with `mod/plugnmeet:downloadanalyticsreport` or `mod/plugnmeet:downloadartifacts`. Raw JSON downloads remain analytics-only.
-   AI tutor activities hide the raise-hand and webcam progress items, because the agent does not use them.

### Access Controls and Limits

-   **Capabilities**: `mod/plugnmeet:view` gates the activity, `mod/plugnmeet:manage` gates the teacher dashboard, and `mod/plugnmeet:viewartifacts`, `downloadartifacts`, and `downloadanalyticsreport` gate the AI reports.
-   **Guest access**: still governed by the site-wide guest switch and the per-activity checkbox. In AI tutor activities guest access forces open session mode, since guests can never be controlled users.
-   **Hard limits** enforced by the plugin: 32 assigned students per controlled session; concurrent sessions capped by the site setting; 1–120 minutes per session; 200-character lesson topic; 3–12 turn re-anchoring; 0–20 per mandatory action; 16 milestones of 240 characters; two MCP servers, HTTPS only, with up to 16 headers.
-   **Encryption**: AI tutor rooms are created with end-to-end encryption disabled, because the server has to process the audio.
-   Because this is a beta integration, test AI sessions, completion rules, and grades on a test course before using them for real assessment.

---

## 6. Advanced Analytics, Attendance, and Completion Tracking

plugNmeet's integration with Moodle provides unparalleled insights into student engagement.

### Cumulative Attendance Reporting

Unlike tools that only report on a single session, plugNmeet aggregates data across *all* sessions within a single Moodle activity.

-   **For Teachers**: Access the **Attendance** report from the activity page to see a summary of each student's total participation. This includes total time attended, whether they raised their hand, sent chat messages, etc.
-   **For Students**: Students have their own self-service dashboard where they can see their attendance status and track their own engagement against the activity's requirements.

![Screenshot of the teacher's attendance report, showing a list of students with their status and participation metrics.](/img/moodle/moodle_3.png)
![Screenshot of the students's attendance report, showing their participation metrics.](/img/moodle/moodle_4.png)

### Advanced Activity Completion

This is one of the most powerful features for **Moodle virtual classrooms**. You can set highly specific, automated completion rules based on active participation.

1.  In the activity settings, go to the **Activity completion** section.
2.  Set **Completion tracking** to "Show activity as complete when conditions are met".
3.  Check the boxes for the criteria you want to enforce. Examples:
    -   Require students to attend for a cumulative total of **45 minutes**.
    -   Require students to **send at least one chat message**.
    -   Require students to **enable their webcam** at least once.

For activities that run the AI agent, two extra criteria appear: **AI tutoring session completed** and **minimum AI score** (0–100). See [section 5](#5-ai-agent--ai-tutor-activities).

This system moves beyond passive viewing and encourages active, measurable engagement.

![Screenshot of the activity completion settings, with custom plugNmeet rules like "completionminutes" and "completionchatmessages" checked.](/img/moodle/moodle_5.png)

---

## 7. Real-Time Session Monitoring and Interaction

### In-Activity Live Dashboard

Once a session is live, teachers and moderators gain access to a real-time dashboard directly on the Moodle activity page. This powerful tool provides an at-a-glance overview of the session's status and allows for direct interaction. You can instantly see:

*   **Live Participant List**: A list of all users currently in the session.
*   **Activity Status**: See who has their webcam or microphone active.
*   **Session Summary**: A summary of key metrics, including participant count, recording status, and active media.

This live data allows moderators to manage the classroom effectively without having to constantly switch between windows.

![Screenshot of the Active live sessions with participant details.](/img/moodle/moodle_7.png)

### Upload to Whiteboard from Moodle

While a session is running, administrators and teachers can upload files directly to the whiteboard from Moodle's file repository. This feature streamlines the process of sharing course materials without leaving the virtual classroom.

1.  From the live dashboard on the Moodle activity page, click the new **"Upload to Whiteboard"** button.
2.  This will open the familiar Moodle file picker.
3.  You can select an existing file from your course files.
4.  Once selected, the file is automatically added to the whiteboard's file list inside the live session, ready for you to present to the class.

![Screenshot of the Moodle file picker being used to upload a file to the whiteboard.](/img/moodle/moodle_11.png)

### Add Poll from Quiz / Question Bank (Live)

While a session is running, teachers can push a poll into the live room straight from a Moodle quiz or question bank question — powered by the [Create Poll API](/docs/api/room/create-poll). Requires plugNmeet server v2.5.0+ and Moodle plugin v3.0.13+.

1.  From the live dashboard on the Moodle activity page, click **"Add Poll from Quiz"** (visible only while the room is active).
2.  Choose the source: a course **Quiz** or the **Question Bank** category.
3.  Pick a supported question (single-answer multiple choice or true/false).
4.  Choose the mode: **Quiz** (correct answer revealed after the poll ends) or **Vote** (responses only), plus **Anonymous voting** and **Auto-close after** (minutes, max 60).
5.  Submit — the poll appears in the live room immediately and participants can vote right away. The moderator manages it like any other poll (close, publish results, reopen).

Poll voting also feeds Moodle completion: enable **Voted in Poll** in the activity completion settings to require participation.

### Pre-Assigned Breakout Rooms from Course Groups

Instead of sorting students manually, let Moodle groups do the work. Requires plugNmeet server v2.5.0+ and Moodle plugin v3.0.13+.

1.  In the activity settings, under **Room Features**, enable **Pre-assign breakout rooms from course groups**.
2.  Make sure the course has groups with members (e.g. `Site administration` or course `Participants > Groups`).
3.  From the next session start, each group becomes a breakout room: the room title is the group name and members are automatically assigned. Users with no group stay unassigned for the moderator to place live.
4.  The moderator can still rearrange, remove, broadcast, extend, or end rooms from the in-meeting breakout management panel.

Note: room details are fixed at session start, so group changes apply to the next session, not the running one.

### Site-Wide Active Session Report (Admin Data Pull)

For administrators, plugNmeet offers a real-time "live data pull" of all active sessions across the entire Moodle site. This is an essential tool for monitoring site-wide activity.

-   **How to Access**: An administrator can add a custom link to their admin dashboard or simply navigate to `https://youmoodlesite.com/mod/plugnmeet/index.php`.
-   **What it Shows**: The report displays a list of all currently running rooms, showing the room title, course, number of participants, and session duration. This allows admins to see at a glance how the **Moodle video conferencing** system is being used.

![Screenshot of the Active Rooms Report, showing a table of live sessions with participant counts.](/img/moodle/moodle_6.png)

---

## 8. Managing Post-Session Recordings and Artifacts

All files generated during your sessions are neatly organized and accessible directly from the Moodle activity page.

### Recordings Tab
Here you can find all cloud recordings. Teachers can:
-   Play the recording.
-   Control visibility (show/hide from students).
-   Download the recording file.
-   Delete the recording.

![Screenshot of the Active Recordings.](/img/moodle/moodle_8.png)

### Merge Multiple Recordings

If a session was recorded in multiple segments, you can now easily merge them into a single, continuous video directly from the Moodle interface.

1.  Navigate to the **Recordings** tab for the plugNmeet activity.
2.  You will see checkboxes next to each recording. Select the recordings in the specific order you want them to appear in the final video.
3.  Click the **"Merge Recordings"** button that appears at the bottom of the list.
4.  A confirmation pop-up will show the list of recording IDs you are about to merge, verifying the sequence of your selection.
5.  Confirm the action to start the merge process. The new, merged recording will appear in the list once it's ready.

![Screenshot of the Moodle recordings list with checkboxes and a merge button, showing the merge confirmation pop-up.](/img/moodle/moodle_12.png)

### Artifacts Tab
This tab contains all other session-generated files, governed by Moodle permissions. This includes:
-   AI-generated meeting summaries.
-   Transcription files (e.g., VTT, SRT).
-   Detailed per-session analytics reports in JSON format.

![Screenshot of the Artifacts.](/img/moodle/moodle_9.png)

![Screenshot of the Analytics.](/img/moodle/moodle_10.png)

---

## 9. Security and Privacy

plugNmeet is designed with security in mind for educational institutions.

-   **Role-Based Permissions**: The plugin respects Moodle's roles. For example, only users with the `mod/plugnmeet:viewrecordings` capability can see the recordings tab. The Active Rooms Report is also protected by a specific capability (`mod/plugnmeet:viewactiveroomsreport`).
-   **Secure by Default**: Use the **Default Lock Settings** in your activity to create a controlled environment where students must request permission to share their screen or whiteboard.
-   **End-to-End Encryption (E2EE)**: For maximum security, you can enable E2EE for your sessions. AI tutor rooms are the exception: they are created with E2EE disabled, because the AI server has to process the audio.
-   **Guest Access Control**: Guest access can be disabled globally from the admin settings, and each session's guest link has a configurable expiration time.

This concludes the detailed guide to the **plugNmeet Moodle plugin**. You are now ready to build a secure, engaging, and fully-branded **Moodle video conferencing** experience for your users.
