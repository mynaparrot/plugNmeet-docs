---
title: plugNmeet WordPress Plugin | Add Video Conferencing to Your Site
description: How to install and configure the plugNmeet WordPress plugin to add secure, self-hosted video conferencing directly to your WordPress website.
keywords: [wordpress, plugin, wordpress integration, video conference wordpress, webrtc wordpress, zoom alternative wordpress, ai agent wordpress, ai tutor wordpress]
sidebar_position: 4
sidebar_label: WordPress Integration
---

# How to Add Video Conferencing to WordPress with the Plug-N-Meet Plugin

Welcome to the definitive guide for integrating **plugNmeet**, the powerful, open-source video conferencing solution, into your WordPress website. This document provides a complete walkthrough, from installation to leveraging advanced features, enabling you to host secure, feature-rich video meetings directly from your own domain. With plugNmeet, you can create a seamless virtual meeting experience that feels like a native part of your site.

---

## 1. Key Features of the WordPress Integration

The plugNmeet plugin is more than just a way to embed a video call; it's a deep integration that brings powerful management tools directly into your WordPress dashboard.

*   **Seamless Shortcode Integration:** Embed a full-featured video conference room into any page or post with a simple WordPress shortcode.
*   **Backend Management:** Create rooms, manage recordings, view analytics, and access meeting artifacts without ever leaving your WordPress admin area.
*   **Advanced Post-Session Analytics:** Go beyond simple attendance. Get detailed reports on participant engagement, talk time, and connection quality, all exportable to Excel.
*   **Full Asset Control:** Easily access, download, and manage all room assets, including recordings, speech transcripts, and AI-generated meeting summaries.
*   **Role-Based Permissions:** Use standard WordPress user roles to control who can join meetings as a moderator and who can manage recordings.
*   **AI Agent Rooms (beta):** Run an autonomous 1-on-1 voice and whiteboard agent, or let an agent join a normal conference, from the same room configuration screen.
*   **Developer Friendly:** Extend the plugin's functionality by hooking into webhook events to process real-time meeting data.

---

## 2. Installation & Initial Setup

This section covers installing the plugin and connecting it to your PlugNmeet server.

### Step 2.1: Install and Activate the Plugin

1.  From your WordPress dashboard, navigate to **Plugins > Add New**.
2.  In the search bar, type **plugnmeet**.
3.  Find the official Plug-N-Meet plugin and click **Install Now**, then **Activate**.


### Step 2.2: Connect to Your Server (API Settings)

This is the most important step. The plugin requires a connection to a working PlugNmeet server.

1.  From your WordPress dashboard, navigate to the new **Plug-N-Meet** menu item and select **Settings**.
2.  Fill in the three fields: **Server URL**, **API Key**, and **API Secret** with the credentials from your self-hosted or PlugNmeet Cloud server.
3.  **You must replace the default demo credentials for the plugin to work.**

**Note:** The plugin includes pre-configured demo credentials to help you test its features immediately. This demo server is a shared resource and is **not intended for production use** as it can be unreliable. For any important meetings, we strongly recommend using your own server to ensure a stable and professional experience for you and your users.

#### Client Load Method

In the settings, you will also find the **Client Load** option. This important setting changes *how* the video meeting is displayed to your users and how you can customize its appearance.

*   **Remote (Recommended for most users):** This option loads the video conferencing interface directly from your main plugNmeet server and embeds it seamlessly into your WordPress page. It is the simplest method and always uses the most up-to-date software.
    *   **Customization:** You can easily customize the branding (logos, colors, etc.) for each room using the **Design Customization** tab when creating or editing a room.

*   **Redirect:** This option sends the user to a separate browser tab to join the meeting directly on your plugNmeet server. It is simple and keeps the meeting interface separate from your website's layout.
    *   **Customization:** Branding is controlled by the **default configuration on your plugNmeet server**. Any changes made in the "Design Customization" tab within WordPress will **not** apply with this method.

*   **Local (Advanced, for developers):** This option is for users who need to make deep, structural changes to the meeting interface. It requires you to download the client application files, modify the source code, and host them on your own server. This provides maximum control but requires web development experience and manual updates.

![API settings page for the PlugNmeet WordPress video conferencing plugin.](/img/wordpress/1.png)

:::warning IMPORTANT: Refresh Your Permalinks
After saving your settings for the first time, you **must** refresh your WordPress permalinks. This ensures that the direct links to your meeting rooms (e.g., `yoursite.com/plugnmeet/room/your-room-id`) will work correctly and not result in a "404 Not Found" error.

1.  Go to **Settings > Permalinks** in your WordPress dashboard.
2.  You do not need to change any settings. Simply click the **"Save Changes"** button.

You must repeat this step anytime you change the **Room Slug Path** in the Plug-N-Meet settings.
:::

---

## 3. Creating & Publishing Your First Meeting

### Step 3.1: Navigating to the Room Creation Page

To create a new meeting room, navigate to **Plug-N-Meet > Rooms** from your WordPress dashboard and click the **"Add New"** button. This will take you to the detailed room configuration page, which is organized into several tabs.

![Navigating to the 'Add New' room page in the PlugNmeet WordPress conferencing plugin.](/img/wordpress/2.png)

### Step 3.2: Detailed Room Configuration

This form gives you granular control over every aspect of the session.

![The detailed room configuration interface for the PlugNmeet WordPress plugin, showing multiple tabs for customization.](/img/wordpress/3.png)

#### Room Mode
When the AI Agent is enabled site-wide, the page header shows a **Room mode** switch above the tabs:

-   **Live Web Conference:** A normal multi-user room. An AI agent can take part in it once you enable **Run AI agent in this room** under **Insights**.
-   **Autonomous AI Agent (1-on-1):** The room hosts only AI agent sessions. Each participant gets their own session, and several can run at the same time up to the room's concurrent session limit. See [Section 4](#4-ai-agent-rooms).

#### Basic
This tab covers the essential information for your room.
- **Title & Description:** Give your meeting room a clear title and an optional description.
- **Passwords:** Set separate passwords for moderators and attendees.
- **Welcome Message:** Customize the initial message that appears in the chat when users join.
- **Max Participants:** Set a limit on the number of users who can join (use `0` for unlimited).

#### Room Features
This section allows you to enable or disable the core interactive features of the meeting room, such as webcams, screen sharing, and chat.

#### Other Features
This tab provides a wide range of settings to control specific functionalities within the room:
- **Recording:** Enable or disable cloud recording.
- **External Broadcasting:** Configure options for streaming your meeting to external platforms.
- **Chat, Shared Notepad, Whiteboard:** Toggle these collaborative tools on or off.
- **External Media Player:** Allow moderators to play media from external sources.
- **Waiting Room:** Enable a waiting room to screen participants before they join.
- **Breakout Rooms:** Allow moderators to split participants into smaller groups.
- **Display External Link:** Configure a custom link to be displayed to participants.
- **Ingress:** Set up options for bringing external media streams into the meeting.
- **Polls:** Enable the polling feature for interactive feedback.
- **SIP Dial-in:** Configure options for users to join via a SIP phone call.
- **End-to-End Encryption:** Enable E2EE for maximum security.

#### Insights AI
This tab holds two cards. **Insights & AI meeting tools** enables transcription, chat translation and meeting summaries. **AI Agent & 1-on-1 autonomous session** (beta, visible when the AI Agent is enabled site-wide) holds the agent instructions, guardrails, workspace tools and limits — see [Section 4](#4-ai-agent-rooms).

#### Default Lock Settings
Configure the initial "locked" state for various features when a participant joins. For example, you can start the meeting with microphones, webcams, or the whiteboard locked to maintain order. Moderators can unlock these features during the meeting.

#### Design Customization
This tab allows you to override the global design settings for this specific room. You can change the logo, background, and color scheme to match your brand or the topic of the meeting.

#### Permission
This powerful tab allows you to define exactly how different WordPress user roles interact with the meeting room and its recordings.

![The user role permission table in the PlugNmeet WordPress video conferencing plugin, allowing granular control over meeting access.](/img/wordpress/4.png)

**Smart Defaults:** The plugin starts with sensible defaults. Roles with administrative capabilities (like `edit_users` or `edit_posts`, which typically apply to Administrators and Editors) are automatically set to join as **moderators** with full access to recordings. All other roles, including non-logged-in **Guests**, default to joining as **attendees** with more restricted permissions.

**Customization:** These defaults are just a starting point. You can override them for each role using the following options:
- **Join as Moderator/Attendee:** Determines the user's in-room privileges.
- **Require Password:** If checked, users with this role must enter the attendee password to join, even if they are logged in.
- **Allow View/Play/Download/Delete Recordings:** Provides granular control over how each role can interact with the room's recordings. The "Guest/Public" role cannot be granted permission to delete recordings.

### Step 3.3: Publish the Room

You have two primary methods for making a room available to your users.

#### Option A: Embed in a Page with a Shortcode

This method is ideal for integrating a meeting room into an existing page or post alongside other content.

1.  Go to **Plug-N-Meet > Rooms** and find the room you just created.
2.  In the **Shortcode** column, copy the unique shortcode for that room.
3.  Paste the shortcode into the content area of any WordPress page or post.
4.  Publish the page. When a user visits, they will see a customizable form to join the meeting.

![Copying a room shortcode to embed a self-hosted video conference in a WordPress page with the PlugNmeet plugin.](/img/wordpress/5.png)

#### Option B: Use a Clean, Shareable Direct Link

Every room you create automatically has a direct, shareable link. This is perfect for sending in emails or for a clean, professional look. The URL structure consists of a base slug and the unique room ID: `yoursite.com/[slug]/[room-id]`.

You have full control over this structure:

1.  **Customize the URL Slug (Optional):**
    -   Go to **Plug-N-Meet > Settings > Options**.
    -   Find the **Room Slug Path** field. By default, it is `plugnmeet/room`.
    -   You can change this to something more unique, like `meetings`. Your new URL structure will be `yoursite.com/meetings/your-room-id/`.

2.  **Ensure a Clean Layout with a Host Page:**
    -   By default, visiting the direct link may show the meeting inside your theme's standard post layout (with sidebars, etc.). To ensure a clean, distraction-free view, you should assign a blank page as a template.
    -   **Create a Blank Page:** Go to **Pages > Add New** and create a new, empty page. Name it "Meeting Host" or something similar.
    -   **Assign the Host Page:** Go back to **Plug-N-Meet > Settings > Options** and select the page you just created from the **Room Host Page** dropdown.

3.  **Refresh Permalinks:**
    -   After customizing the slug or setting the host page, you **must** refresh your permalinks.
    -   Go to **Settings > Permalinks** and simply click **"Save Changes."**

Now, all your direct room links will open in a clean, professional layout using your custom URL structure.

---

## 4. AI Agent Rooms

:::warning Important for administrators
-   **Admins and moderators always start in the parent room.** They land in the main room first, even when their user ID is on the **Allowed participants** list. From there they can view the active sessions and join one, including their own assigned session.
-   **Allowed non-admin users go straight to their own 1-on-1 agent session.** In controlled mode, a logged-in user who is not on the list is denied.
-   **Each participant has a separate 1-on-1 AI session.** Participants join their own session directly, while admins can open any running session from the main room to observe and help.
-   **An admin in the main room is an observer, not the assigned participant.** Microphone, private chat and AI chat are unavailable; public chat works. Moderator agent controls stay available.
:::

:::info AI Agent Availability (beta)
The plugNmeet AI Agent is still in beta and has not been released for general availability. The WordPress integration described in this section documents the beta implementation and may change before general release. See the [AI Agent overview](/docs/ai-agent/overview) and the [Developer & API Guide](/docs/ai-agent/developer-guide).
:::

The agent runs on your plugNmeet server, so the server must have the AI Agent service enabled — either the plugNmeet hosted AI service or your own provider (BYOK). WordPress cannot start a session without it.

### Site settings

Configure the site-wide behaviour under **Plug-N-Meet > Settings**:

-   **Enable AI Agent** (default **Yes**). Turning it off removes the **Room mode** switch and the agent card, and rooms saved in AI agent mode fall back to a normal conference.
-   **Maximum concurrent AI sessions** (default 10) caps what a room may request.
-   **Default AI session duration** (default 30 minutes) and **Maximum AI session duration** (default 60, up to 120) bound each session.
-   **Allow web fetch globally** (default **No**) must be on before a room can let the agent read knowledge URLs.
-   **Allow AI avatar** (default **No**) must be on before a room can enable the talking avatar.
-   **MCP servers** — three slots are available, and each slot has an enabled toggle, a name, URL, headers, allowed tools and a scope (AI agent only, AI text chat only, or shared).
-   **AI Avatar (BYOK)** and **Enable custom AI provider** let you use your own avatar provider (Beyond Presence, Anam, Simli) or AI provider (Google Gemini, OpenAI-compatible) credentials and models instead of the plugNmeet defaults.

### Room modes

Set the **Room mode** switch at the top of the room edit form:

-   **Live Web Conference** — a normal multi-user room. Enable **Run AI agent in this room** in the agent card to let the agent take part as an additional participant. No per-user autonomous session is created.
-   **Autonomous AI Agent (1-on-1) → Open session for each user** (default) — every visitor, guests included, gets a private session that starts on entry, up to the room's **Maximum concurrent sessions**.
-   **Autonomous AI Agent (1-on-1) → Controlled session for selected users** — only the WordPress users you pick may start a session. Use **Select users** to search by name, email or role; between 1 and 32 users are allowed.

The rooms list has a **Mode** column so you can tell conference and agent rooms apart.

### Agent configuration

The **AI Agent & 1-on-1 autonomous session** card accepts:

-   **Session topic** (200 characters or fewer) and **Agent instructions** — both required. **Preset instructions** fills the instructions with a ready-made prompt (customer support, product demo, 1-on-1 tutor, language coach, interview screener); keep **Custom instructions** to write your own.
-   **Agent display name** (default "AI Assistant") and **Maximum session duration**. Under **Language & voice**: spoken language, reply language, instructions language, voice and speaking rate (0.5–2.0).
-   **Workspace tools** — whiteboard writing, whiteboard vision, polls, notepad writing and chat messages, plus **Allow web fetch** with **Knowledge files** (PDF, Word, Excel, PowerPoint, image, TXT, or MD from the media library, up to 10 MB each) and **Knowledge URLs** (HTTPS pages or direct file links) when web fetch is allowed site-wide, and **Enable MCP servers** when at least one server is configured. Files and URLs share one limit of 20 sources.
-   **Topic boundaries & guardrails** — allowed subtopics, forbidden topics, strict topic enforcement and the topic reminder interval (3–12 turns).
-   **Mandatory agent actions & milestones** — minimum whiteboard drawings, quizzes, notepad entries and participant exercises (0–20 each) and up to 16 required milestones of 240 characters each.

:::tip Make the AI session more helpful: give it the right material
The agent can only answer well what you give it. Without your pages or files, it answers from generic training data, which may be outdated or wrong for your product. With the right material, it explains your docs, follows your steps, and quizzes from your content.

- **Don't attach everything.** Add only the pages each room covers. Extra files cost more and distract the agent.
- **Split a guide across rooms.** One room = one slice. Example: a setup guide becomes Room 1 (pages 1–3: concepts), Room 2 (page 4 only: the hard configuration step), Room 3 (pages 5–6: examples). Set each room's topic to its slice.
- **Let it remember.** The agent picks up from the last session's summary, so the next room continues instead of starting over.
:::

### What AI agent mode changes

An autonomous AI agent room always enables the whiteboard, shared notepad, polls, chat, analytics and breakout rooms, and forces end-to-end encryption off. It ignores the room's participant limit and default lock settings, and **Moderator join first** does not apply — the session starts with the first allowed participant. The **Run AI agent in this room** toggle is hidden because the agent always runs.

### Joining an AI agent room

Agent rooms use the same shortcode or direct link as any other room. The page shows the agent name and session topic with a **1-on-1 Autonomous AI Session** badge, and the join button reads **Start AI Session**. The session starts on entry — there is no separate agent login, external agent URL or extra start step.

What a visitor needs depends on the session mode:

-   **Open session for each user** — every visitor joins immediately, within the concurrent session limit.
-   **Controlled session for selected users** — the visitor must be logged in and on the **Allowed participants** list. Guests see a notice asking them to log in, and logged-in users outside the list are rejected. A user whose WordPress role makes them a moderator is never rejected: they enter the main room instead, as the note above describes.

Logged-in users are tied to their WordPress account, so the session report is attached to a real user. Room passwords still apply per role, and the recordings table is not shown on agent room pages because a 1-on-1 session has no recording to display.

### Limits and guardrails

-   **Session length:** the room may request up to the site maximum (default 60, up to 120 minutes). The same duration caps the AI audio budget and the avatar.
-   **Concurrency:** the effective limit is the lower of the room setting and the site-wide maximum.
-   **Web fetch:** needs the site-wide toggle, the room opt-in and HTTPS URLs only (up to 32).
-   **Avatar:** needs the site-wide toggle plus **Enable a talking avatar** in the room, and runs at most for the session duration.
-   **MCP tools:** only servers enabled in the settings with the AI agent or shared scope, and only while **Enable MCP servers** stays on.

### AI session reports

Open **Plug-N-Meet > Artifacts**, choose the room and open the artifact the agent session produced. Its details page shows the **AI Session Report**: agent, topic, start and end time, end reason, off-topic redirects, duration, turns, total tokens and estimated cost, the overall score and mastery level, narrative summary, rubric notes, concepts mastered, practiced or struggled with, key terms, quiz evaluation, progress log, workspace activity (whiteboard, notepad and tools used), the next session plan, token usage per role and avatar usage. **Download Excel** exports the report.

---

## 5. Post-Session Management

After a meeting concludes, all generated assets are neatly organized and accessible from the **Plug-N-Meet > Rooms** page in your WordPress admin area. From the rooms list, you can access the **Recordings** and **Artifacts** for each session.

### Managing Recordings

![The recordings management page in the PlugNmeet WordPress plugin, showing options to download and merge video files.](/img/wordpress/7.png)

The **Recordings** page for each room allows you to:
- Download and delete recordings.
- **Merge multiple recording segments** into a single, continuous MP4 file for easy distribution.

### Accessing Artifacts

![The artifacts management page in the PlugNmeet WordPress plugin, showing downloadable analytics reports and AI summaries.](/img/wordpress/6.png)

The **Artifacts** page contains all other files and data generated during the session. This includes:
- **Analytics Reports:** Download comprehensive post-meeting analytics in Excel format, detailing participant engagement, talk time, connection quality, and more.
- **AI-Generated Summaries:** Access and download meeting summaries created by the AI.
- **Transcription Files:** Download speech-to-text transcripts of the meeting audio.
- **AI Session Reports (beta):** Open a 1-on-1 agent session artifact to see its report — scores, narrative summary, quiz evaluation, progress log, workspace activity, token usage and avatar usage — and export it with **Download Excel**. See [Section 4](#4-ai-agent-rooms).

![Artifact details](/img/wordpress/8.png)

---

## 6. Advanced Configuration

### Overriding Plugin Templates for Theme Developers

For maximum flexibility, the plugNmeet plugin allows theme developers to override any of its front-end template files by creating copies in their own theme directory. The plugin follows the standard WordPress template hierarchy, searching for files in this order:

1.  `[your-child-theme]/plugnmeet/`
2.  `[your-parent-theme]/plugnmeet/`
3.  `[plugin-directory]/public/partials/` (the default)

**How to Override:**

1.  **Locate the original file:** Find the template you want to change inside the plugin's `/wp-content/plugins/plugnmeet/public/partials/` directory.
2.  **Replicate the structure:** In your theme's folder (preferably a child theme), create a `plugnmeet` directory. If the original file is in a subfolder (e.g., `parts/`), create that subfolder inside your `plugnmeet` directory as well.
3.  **Copy and modify:** Copy the original file to the new location in your theme and customize it to your needs.

**Example 1: Minor Customization**
To change the layout of the join form, you would copy:
`[plugin-dir]/public/partials/parts/login-form.php`
to
`[your-theme]/plugnmeet/parts/login-form.php`
and then edit the file in your theme.

**Example 2: Major Structural Changes**
To completely change the overall structure of the room view, you can override the main display file. Copy:
`[plugin-dir]/public/partials/plugnmeet-public-display.php`
to
`[your-theme]/plugnmeet/plugnmeet-public-display.php`
This allows you to add custom wrapper divs, change the order of template parts, or even conditionally load different parts based on your own logic.

### Developer Hooks

The plugin fires a `plugnmeet_webhook_data` action hook, allowing you to process real-time event data from your meetings. You can hook into this in your theme's `functions.php` or a custom plugin.

```php
add_action( 'plugnmeet_webhook_data', 'my_plugnmeet_webhook_handler', 10, 1 );

function my_plugnmeet_webhook_handler( $data ) {
  // Process the webhook data here
  // e.g., log to a file, send to a CRM, etc.
}
```

---

## 7. Security and Privacy

Security is a core strength of the plugNmeet platform.
*   **Data Control:** Because you control the server (either self-hosted or through our private cloud), you control your data.
*   **On-Premises Hosting:** For maximum privacy, the open-source plugNmeet server can be installed on your own on-premises hardware, ensuring sensitive data never leaves your network. This is ideal for organizations with strict data compliance needs (e.g., GDPR, HIPAA).
*   **Encryption:** All communication is encrypted by default using WebRTC standards. For maximum security, you can enable **End-to-End Encryption (E2EE)** for your meetings. Autonomous AI agent rooms force E2EE off.
*   **AI credentials:** Bring-your-own-key values saved in **Plug-N-Meet > Settings** (custom AI provider key, avatar API key, MCP headers) are stored in the WordPress options table in plain text. Restrict administrator access accordingly.
