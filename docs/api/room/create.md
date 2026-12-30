---
title: Create Room API | plugNmeet API Reference
description: API endpoint documentation for creating a new video conference room. Learn about the required parameters like room_id, participant names, and custom settings.
keywords: [api, create room, new room, generate room, room api, video api, endpoint]
sidebar_position: 1
sidebar_label: Create
---

# Create Room

Endpoint: `/room/create`

Before you create your first room, it's helpful to understand how rooms work in Plug-N-Meet. Think of a room not as a permanent space, but as a **temporary live session**.

Here's the typical lifecycle:
1.  You create a room using this API endpoint.
2.  You generate access tokens for users to join the session.
3.  The session remains active as long as participants are present.
4.  The session ends automatically when the last participant leaves or can be terminated via an API call.

Once a session is over, the room is finalized, and all associated data (like chat messages and user lists) is cleared. This ensures that each new session starts fresh.

> **Pro Tip: Simulating Permanent Rooms**
>
> If you want to create the experience of a "permanent" room that users can join at any time, you can build this logic into your application.
>
> When a user attempts to join, your application should:
> 1.  Check if an active session for that `room_id` already exists (e.g., using the `isRoomActive` API).
> 2.  If no session exists, call this `create` endpoint to start a new one.
> 3.  Finally, generate an access token to allow the user to join.
>
> This approach gives you the flexibility of persistent-like rooms while leveraging Plug-N-Meet's temporary session model.

## Request Parameters

| Field                 | Type   | Required | Description                                                                            |
| --------------------- | ------ | -------- |----------------------------------------------------------------------------------------|
| room_id               | string | Yes      | A unique identifier for the room. Since rooms are temporary, you can reuse a `room_id` after a session has ended. |
| max_participants      | number | No       | The maximum number of participants allowed in the room.                                |
| empty_timeout         | number | No       | The number of seconds the room will remain active after creation if no one joins.      |
| [metadata](#metadata) | object | Yes      | Additional room configuration details.                                                 |

### Metadata

| Field                                           | Type                | Required | Description                                                                                      |
| ----------------------------------------------- |---------------------| -------- | ------------------------------------------------------------------------------------------------ |
| room_title                                      | string              | Yes      | The title of the room or meeting.                                                                |
| welcome_message                                 | string              | No       | A message displayed to participants when they join.                                              |
| webhook_url                                     | string              | No       | URL to receive webhook events from Plug-N-Meet.                                                  |
| logout_url                                      | string              | No       | URL to redirect users after the meeting or session ends.                                         |
| [room_features](#room-features)                 | object              | Yes      | Settings to enable or disable various room features.                                             |
| [default_lock_settings](#default-lock-settings) | object              | No       | Default settings to lock specific features for users.                                            |
| [copyright_conf](#copyright-configuration)             | object              | No       | Copyright configuration.                                                                         |
| extra_data                                      | map | No       | A map of custom key-value pairs. Both keys and values must be strings. e.g. `{"key": "value"}`|.                                                           |

### Room Features

| Field                                                                | Type    | Required | Description                                                                                            |
| -------------------------------------------------------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------ |
| allow_webcams                                                        | boolean | Yes      | Enable or disable webcam support.                                                                      |
| mute_on_start                                                        | boolean | Yes      | Automatically mute microphones when participants join.                                                 |
| allow_screen_share                                                   | boolean | Yes      | Enable or disable screen sharing.                                                                      |
| admin_only_webcams                                                   | boolean | Yes      | Allow webcam access only for admins.                                                                   |
| allow_view_other_webcams                                             | boolean | Yes      | Allow participants to view each other's webcams. If `false`, only moderators can see all webcams. |
| allow_view_other_users_list                                          | boolean | Yes      | Restrict viewing of the user list to moderators only.                                                  |
| enable_analytics                                                     | boolean | No       | Enable or disable analytics reporting for the session. Default: false                                  |
| allow_virtual_bg                                                     | boolean | No       | Enable or disable virtual background options.                                                          |
| allow_raise_hand                                                     | boolean | No       | Enable or disable the "raise hand" feature.                                                            |
| auto_gen_user_id                                                     | boolean | No       | PlugNmeet requires a unique `userId` for each participant. Enable this if you prefer not to manage `userId`s or need to allow the same user to join from multiple devices. When `true`, PlugNmeet generates a unique `user_id` for each session. Any `user_id` you provide will be stored as `ex_user_id`, retrievable via the `getActiveRoomInfo` API. Default: `false` |
| room_duration                                                        | number  | No       | Set a fixed duration for the room in minutes. 0 means unlimited.                                       |
| [recording_features](#recording-features)                            | object  | Yes      | Recording settings.                                                                                    |
| [chat_features](#chat-features)                                      | object  | Yes      | Chat settings.                                                                                         |
| [shared_note_pad_features](#shared-notepad-features)                | object  | Yes      | Shared notepad settings.                                                                               |
| [whiteboard_features](#whiteboard-features)                          | object  | Yes      | Whiteboard settings.                                                                                   |
| [external_media_player_features](#external-media-player-features)    | object  | Yes      | External media player settings.                                                                        |
| [external_broadcasting_features](#external-broadcasting-features)    | object  | No       | External broadcasting settings.                                                                        |
| [waiting_room_features](#waiting-room-features)                      | object  | Yes      | Waiting room settings.                                                                                 |
| [breakout_room_features](#breakout-room-features)                    | object  | Yes      | Breakout room settings.                                                                                |
| [display_external_link_features](#display-external-link-features)    | object  | Yes      | Settings for displaying external links.                                                                |
| [ingress_features](#ingress-features)                                | object  | No       | RTMP ingress settings.                                                                                 |
| [polls_features](#polls-features)                                    | object  | No       | Polls settings.                                                                                        |
| [insights_features](#insights-features)                              | object  | No       | AI-powered insights, transcription, and translation settings.                                          |
| [sip_dial_in_features](#sip-dial-in-features)                        | object  | No       | SIP dial-in settings.                                                                                  |
| [end_to_end_encryption_features](#end-to-end-encryption-e2ee-features) | object  | No       | End-to-End Encryption (E2EE) settings.                                                                 |
| [template_features](#template-features)                              | object  | No       | Default template for the room and whether participants may switch templates during the session.        |

### Recording Features
<details>
<summary>View Details</summary>

| Field                       | Type    | Required | Description                                                                           |
| --------------------------- | ------- | -------- | ------------------------------------------------------------------------------------- |
| is_allow                    | boolean | Yes      | Enable or disable recording for the meeting.                                          |
| is_allow_cloud              | boolean | Yes      | Enable or disable cloud recording.                                                    |
| is_allow_local              | boolean | Yes      | Enable or disable local recording.                                                    |
| enable_auto_cloud_recording | boolean | No       | Automatically start cloud recording when a moderator or admin joins.                  |
| [recorder_bot_options](#recorder-bot-options) | object | No | Advanced options for the recorder bot.                                        |

</details>

### Chat Features
<details>
<summary>View Details</summary>

| Field               | Type    | Required | Description                             |
| ------------------- | ------- | -------- | --------------------------------------- |
| is_allow            | boolean | Yes      | Enable or disable chat for the meeting. |
| is_allow_file_upload | boolean | Yes      | Enable or disable file uploads in chat. |

</details>

### Shared Notepad Features
<details>
<summary>View Details</summary>

| Field    | Type    | Required | Description                                   |
| -------- | ------- | -------- | --------------------------------------------- |
| is_allow | boolean | Yes      | Enable or disable the shared notepad feature. |

</details>

### Whiteboard Features
<details>
<summary>View Details</summary>

| Field        | Type    | Required | Description                                                                                                   |
| ------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| is_allow     | boolean | Yes      | Enable or disable the whiteboard feature.                                                                     |
| preload_file | string  | No       | Preload a remote (http/https) presentation file for the whiteboard. The file must be directly accessible without redirection. |

</details>

### External Media Player Features
<details>
<summary>View Details</summary>

| Field    | Type    | Required | Description                                                                              |
| -------- | ------- | -------- | ---------------------------------------------------------------------------------------- |
| is_allow | boolean | Yes      | Enable or disable playback of video/audio from external sources. Moderators can also upload local media. |

</details>

### External Broadcasting Features
<details>
<summary>View Details</summary>

| Field                | Type   | Required | Description                                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------------------------ |
| is_allow             | boolean| Yes      | Enable or disable external broadcasting features.                        |
| is_allow_rtmp        | boolean| Yes      | When enabled, moderators can start live streaming the room to external platforms like YouTube. |
| [recorder_bot_options](#recorder-bot-options) | object | No | Advanced options for the recorder bot used for broadcasting. |

</details>

### Waiting Room Features
<details>
<summary>View Details</summary>

| Field     | Type    | Required | Description                                                                                                     |
| --------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| is_active | boolean | Yes      | Enable to activate the waiting room feature. Users remain in the waiting room until allowed to join by a moderator. |

</details>

### Breakout Room Features
<details>
<summary>View Details</summary>

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| is_allow | boolean | Yes | Enable or disable breakout rooms. |
| allowed_number_rooms | number | No | Maximum number of breakout rooms that can be created simultaneously. Default: 6. |
| allow_return_to_main_room | boolean | No | Allow participants to return to the main room from a breakout room. Default: `true`. |
| allow_self_select | boolean | No | Allow participants to self-select which breakout room to join. Default: `false`. |
| preassigned_rooms | array | No | Pre-assign participants to specific breakout rooms. |

#### Preassigned Breakout Room

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| title | string | Yes | The title of the pre-assigned breakout room. |
| user_ids | array(string) | No | A list of user IDs to be automatically assigned to this breakout room. |

</details>

### Display External Link Features
<details>
<summary>View Details</summary>

| Field    | Type    | Required | Description                                                                                                                                                                                                                                                                                       |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| is_allow | boolean | Yes      | Enable or disable the display of external links inside an iframe. Useful for showing websites, quizzes, or games. **Note:** The external site must allow being embedded in an iframe. Moderators can pass values like `name`, `userId`, `role`, and `meetingId` to the URL. |

</details>

### Ingress Features
<details>
<summary>View Details</summary>

| Field    | Type    | Required | Description                                                                                                   |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| is_allow | boolean | Yes      | Enable media ingress to stream content directly into the session. This is useful for professional broadcasting using software like OBS Studio. Plug-N-Meet supports both RTMP and WHIP (WebRTC-HTTP Ingestion Protocol) for low-latency streaming. |

</details>

### Polls Features
<details>
<summary>View Details</summary>

| Field    | Type    | Required | Description                       |
| -------- | ------- | -------- | --------------------------------- |
| is_allow | boolean | Yes      | Enable or disable polls features. |

</details>

### Insights Features
<details>
<summary>View Details</summary>

:::note[Server Configuration Required]
For any of these features to work, you must first configure the `insights` section of your server's main `config.yaml` file.

The configuration has a powerful two-part structure:
1.  First, you define your **provider accounts**, such as `azure` or `google`, and add your API credentials for each.
2.  Second, you map each **service** (e.g., `transcription`, `ai_text_chat`) to a specific provider account.

This flexible design allows you to use different providers for different tasks (e.g., Azure for translation and Google for AI chat) and even select different models for cost-performance optimization (e.g., a powerful model for chat and a cheaper one for summarization). Please refer to the server configuration guide for detailed setup instructions.
:::

This object controls all AI-powered features provided by the Insights Platform. Each feature has a dedicated guide: [live captions, STT & translation](/docs/ai-agent/speech-to-text-and-translation), [meeting summarization](/docs/ai-agent/meeting-summarization), [AI text chat](/docs/ai-agent/ai-text-chat), and the [AI Agent & Insights overview](/docs/ai-agent/overview).

| Field                                       | Type   | Required | Description                                           |
| ------------------------------------------- | ------ | -------- | ----------------------------------------------------- |
| is_allow                                    | boolean| Yes      | Enable or disable all Insights Platform features.     |
| [transcription_features](#transcription-features) | object | No       | Settings for speech-to-text and spoken translation.   |
| [chat_translation_features](#chat-translation-features) | object | No       | Settings for chat translation.                        |
| [ai_features](#ai-features)                 | object | No       | Settings for generative AI features.                  |
| [ai_agent_features](#ai-agent-features)     | object | No       | Autonomous 1-on-1 voice and whiteboard AI agent (education, demos, onboarding). Includes `mcp_servers`. |

#### Transcription Features

| Field                       | Type    | Required | Description                                                 |
| --------------------------- | ------- | -------- | ----------------------------------------------------------- |
| is_allow                    | boolean | Yes      | Enable or disable real-time transcription.                  |
| is_allow_translation        | boolean | No       | Enable or disable translation of the transcription.         |
| is_allow_speech_synthesis   | boolean | No       | Enable or disable spoken translations (text-to-speech).     |

See [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) for the runtime lifecycle.

#### Chat Translation Features

| Field    | Type    | Required | Description                                           |
| -------- | ------- | -------- | ----------------------------------------------------- |
| is_allow | boolean | Yes      | Enable or disable real-time translation of chat messages. |

See [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) for the moderator and participant controls.

#### AI Features

| Field                                              | Type   | Required | Description                                |
| -------------------------------------------------- | ------ | -------- | ------------------------------------------ |
| is_allow                                           | boolean| Yes      | Enable or disable all generative AI features.  |
| [ai_text_chat_features](#ai-text-chat-features)    | object | No       | Settings for the AI Chat Assistant.        |
| [meeting_summarization_features](#meeting-summarization-features) | object | No       | Settings for AI-powered meeting summaries. |

##### AI Text Chat Features

| Field    | Type    | Required | Description                          |
| -------- | ------- | -------- | ------------------------------------ |
| is_allow | boolean | Yes      | Enable or disable the AI Chat Assistant. |
| mcp_servers | map | No | Up to 2 external read-only MCP servers. See [In-Meeting AI Text Chat](/docs/ai-agent/ai-text-chat). |

##### Meeting Summarization Features

| Field    | Type    | Required | Description                                      |
| -------- | ------- | -------- | ------------------------------------------------ |
| is_allow | boolean | Yes      | Enable or disable the generation of meeting summaries. |
| summarization_prompt | string | No | Custom instruction that shapes the summary output. See [AI Meeting Summarization](/docs/ai-agent/meeting-summarization). |

#### AI Agent Features

The AI Agent is a 1-on-1 voice assistant with a shared whiteboard and notepad. It supports three session modes: `AI_AGENT_SESSION_MODE_NORMAL_ROOM` (moderator-started breakouts), `AI_AGENT_SESSION_MODE_CONTROLLED_USERS` (up to 32 pre-authorized participants), and `AI_AGENT_SESSION_MODE_OPEN_PER_USER` (self-service, capped at 16 concurrent sessions). The table lists the key fields. For the full field reference, request examples, and BYOK rules, see the [AI Agent Developer & API Guide](/docs/ai-agent/developer-guide).

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| is_allow | boolean | Yes | Master switch for the AI agent in this room. |
| session_mode | enum | Yes | `NORMAL_ROOM`, `CONTROLLED_USERS`, or `OPEN_PER_USER`. |
| auto_session_config | object | Depends on mode | `allowed_participant_ids` (up to 32) and `max_concurrent_sessions` (server cap 16). |
| [avatar](/docs/ai-agent/developer-guide#avatar) | object | No | Realtime lip-synced video avatar: `is_enabled`, `provider` (`beyond_presence`, `anam`, `simli`, `tavus`, `heygen`, `livekit_datastream`, `websocket`), `avatar_id`, `max_avatar_minutes` (up to 240), and BYOK `api_key`, `endpoint`, `auth_header`. Requires E2EE disabled. |
| system_prompt | string | Yes, when `is_allow` | Host instructions for the agent. |
| topic | string | Yes, when `is_allow` | The topic the agent stays within. |
| [activity_rules](/docs/ai-agent/developer-guide#activity_rules) | object | No | Mandatory quotas `min_whiteboard_drawings`, `min_quizzes`, `min_notepad_entries`, `min_participant_exercises` (each 0–20), plus up to 16 `required_milestones`. |
| agent_lang | string | No | Default language for the agent's speech, conversation, explanations, and text (BCP-47). Empty defaults to `en`. |
| allow_web_fetch | boolean | No | Allow fetching approved HTTPS pages. Default `false`. |
| allowed_knowledge_urls | string[] | No | Up to 20 HTTPS URL prefixes the agent may fetch, each up to 1024 characters. |
| [mcp_servers](/docs/ai-agent/developer-guide#external-mcp-servers-mcp_servers) | map | No | Up to 2 external MCP servers. Each has `url` (HTTPS), `headers`, `allowed_tools` (up to 8, read-only), and an optional `scope`. |
| max_session_seconds | integer | No | Session cap, `60` to `7200`. Default `1800`. |
| custom_provider | object | No | Per-room BYOK for Google, OpenAI, or xAI (`xai`): `provider`, `api_key`, `endpoint`, `auth_header`, and model overrides. Never broadcast; stored only in Redis. |

:::note External URL Hook
If the server configures an [`external_url_hook`](/docs/others/hooks#external-url-hook-server), it is called once for each `allowed_knowledge_urls` prefix and each `mcp_servers` key. A refusal returns the hook's message and no room is created.
:::

</details>

### SIP Dial-In Features
<details>
<summary>View Details</summary>

:::note[Server Configuration Required]
For SIP dial-in to function, you must first configure the `livekit_sip_info` section of your server's main `config.yaml` file. This involves setting up the SIP gateway (e.g., `livekit/sip`) and integrating it with an external SIP trunking provider.

Please refer to the server configuration guide and the [livekit/sip GitHub repository](https://github.com/livekit/sip) for detailed setup instructions.
:::

| Field                      | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| is_allow                   | boolean | Yes      | Enable or disable SIP dial-in for the room.                                                                                                                                                                                                                                                                                                                                                                                    |
| enable_dial_in_on_create   | boolean | No       | If `true`, the SIP dial-in service will automatically start when the room is created. If `false`, a moderator must manually start it from within the meeting. Default: `false`.                                                                                                                                                                                                                                                |
| hide_phone_number          | boolean | No       | If `true`, the dial-in phone number will be masked in the participant list, showing only the last 4 digits. Default: `false`.                                                                                                                                                                                                                                                                                                   |

</details>

### End-to-End Encryption (E2EE) Features
<details>
<summary>View Details</summary>

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| is_enabled | boolean | Yes | Enable or disable E2EE. Supported browsers: Chromium 83+, Google Chrome, Microsoft Edge, Safari, Firefox 117+. **Note:** Users cannot join if their browser does not support E2EE. |
| included_chat_messages | boolean | No | Enable or disable E2EE for chat messages. |
| included_whiteboard | boolean | No | Enable or disable E2EE for whiteboard messages (SCENE_UPDATE, POINTER_UPDATE). May increase CPU usage; enable only if necessary. |
| encryption_key | string | No | Optional. If you provide a key, it will be used as the E2EE key. If not provided, a key will be generated automatically. The key must be a string of any length. |
| enabled_self_insert_encryption_key | boolean | No | If `true`, users will be prompted to enter a secret key upon joining. This enables a zero-trust model where the key is **never sent to the server**. If `false`, the server generates and distributes the key. Default: `false`. <br/><br/> **Important:** When this is `true`, all audio-based AI features (like transcription and summarization) are automatically disabled. This is because the server does not have the key and therefore cannot provide it to the AI agent to access the audio stream. |

</details>

### Template Features
<details>
<summary>View Details</summary>

| Field                       | Type   | Required | Description                                                                                                                                                                                              |
| --------------------------- | ------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| template_id                 | string | No       | ID of a template compiled into the plugNmeet client (built-ins: `default`, `media-room`, `stage`). The plugNmeet server does not validate the ID against the client bundle; an unknown ID falls back to `default`. If omitted or empty, the client decides (in-session selection, `?template=` URL parameter, then `config.js` `defaultTemplate`). See [Templates](/docs/developer-guide/templates). |
| disable_runtime_change      | boolean| No       | If `true`, nobody can switch templates during the session: the in-meeting picker is hidden and the server rejects in-session template updates. Default: `false`.                                             |
| lock_for_users              | boolean| No       | If `true`, participants cannot switch templates for themselves, but admins can still pick a template and sync it to everyone. Default: `false`.                                                              |

See [Templates](/docs/developer-guide/templates) for how template selection and locking work.

</details>

### Recorder Bot Options
<details>
<summary>View Details</summary>

| Field                         | Type   | Required | Description                                                              |
| ----------------------------- | ------ | -------- | ------------------------------------------------------------------------ |
| enable_auto_close_chat_panel  | boolean| No       | If `true`, the chat panel will be closed automatically after a certain duration. |
| duration_after_last_message   | number | No       | Duration in seconds. After this duration, the chat panel will be closed. |
| template_id                   | string | No       | ID of a template compiled into the plugNmeet client to use for full-screen cloud recordings and RTMP broadcasts, independent of the template participants see. See [Recording with a template](/docs/developer-guide/templates#recording-with-a-template). |

</details>

### Default Lock Settings
<details>
<summary>View Details</summary>

| Field                  | Type    | Required | Description                  |
| ---------------------- | ------- | -------- | ---------------------------- |
| lock_microphone        | boolean | No       | Lock microphone for users.   |
| lock_webcam            | boolean | No       | Lock webcam for users.       |
| lock_screen_sharing    | boolean | No       | Lock screen sharing for users.|
| lock_chat              | boolean | No       | Lock chat for users.         |
| lock_chat_send_message | boolean | No       | Lock sending messages in chat.|
| lock_chat_file_share   | boolean | No       | Lock file sharing in chat.   |
| lock_private_chat      | boolean | No       | Lock private chat for users. |

</details>

### Copyright Configuration
<details>
<summary>View Details</summary>

This feature is available only if the server configuration `client > copyright_conf > allow_override` is set to `true`.

| Field   | Type   | Required | Description                                                                 |
| ------- | ------ | -------- | ----------------------------------------------------------------------------- |
| display | boolean| Yes      | Enable or disable the display of copyright text.                           |
| text    | string | Yes      | Copyright text. Keep it concise. Supported HTML tags: `b`, `i`, `em`, `strong`, `a` |

</details>

### Example

```json
{
  "room_id": "room01",
  "metadata": {
    "room_title": "Test room",
    "welcome_message": "Welcome to room",
    "room_features": {
      "allow_webcams": true,
      "mute_on_start": false,
      "allow_screen_share": true,
      "admin_only_webcams": false,
      "allow_view_other_webcams": true,
      "allow_view_other_users_list": true,
      "enable_analytics": true,
      "allow_virtual_bg": true,
      "allow_raise_hand": true,
      "auto_gen_user_id": false,
      "recording_features": {
        "is_allow": true,
        "is_allow_cloud": true,
        "is_allow_local": true,
        "enable_auto_cloud_recording": false,
        "recorder_bot_options": {
          "enable_auto_close_chat_panel": true,
          "duration_after_last_message": 10
        }
      },
      "chat_features": {
        "is_allow": true,
        "is_allow_file_upload": true
      },
      "shared_note_pad_features": {
        "is_allow": true
      },
      "whiteboard_features": {
        "is_allow": true
      },
      "external_media_player_features": {
        "is_allow": true
      },
      "external_broadcasting_features": {
        "is_allow": true,
        "is_allow_rtmp": true,
        "recorder_bot_options": {
          "enable_auto_close_chat_panel": true,
          "duration_after_last_message": 10
        }
      },
      "waiting_room_features": {
        "is_active": false
      },
      "breakout_room_features": {
        "is_allow": true,
        "allowed_number_rooms": 2,
        "allow_return_to_main_room": true,
        "allow_self_select": false,
        "preassigned_rooms": [
          {
            "title": "Team A",
            "user_ids": ["user1", "user2"]
          }
        ]
      },
      "display_external_link_features": {
        "is_allow": true
      },
      "ingress_features": {
        "is_allow": true
      },
      "polls_features": {
        "is_allow": true
      },
      "insights_features": {
        "is_allow": true,
        "transcription_features": {
          "is_allow": true,
          "is_allow_translation": true,
          "is_allow_speech_synthesis": true
        },
        "chat_translation_features": {
          "is_allow": true
        },
        "ai_features": {
          "is_allow": true,
          "ai_text_chat_features": {
            "is_allow": true
          },
          "meeting_summarization_features": {
            "is_allow": true
          }
        }
      },
      "sip_dial_in_features": {
        "is_allow": true,
        "enable_dial_in_on_create": true,
        "hide_phone_number": false
      },
      "end_to_end_encryption_features": {
        "is_enabled": false,
        "enabled_self_insert_encryption_key": false
      },
      "template_features": {
        "template_id": "stage",
        "disable_runtime_change": false,
        "lock_for_users": false
      }
    },
    "default_lock_settings": {
      "lock_microphone": false,
      "lock_webcam": false,
      "lock_screen_sharing": true,
      "lock_whiteboard": true,
      "lock_shared_notepad": true,
      "lock_chat": false,
      "lock_chat_send_message": false,
      "lock_chat_file_share": false,
      "lock_private_chat": false
    },
    "copyright_conf": {
      "display": true,
      "text": "Powered by <a href=\"https://www.plugnmeet.org\" target=\"_blank\">plugNmeet</a>"
    }
  }
}
```

## Response

| Field                                           | Type                           | Description               |
|:------------------------------------------------| ------------------------------ | ------------------------- |
| status                                          | boolean                        | Indicates if the request was successful. |
| msg                                             | string                         | Response message.         |
| status_code | number      | Response [status code](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10). |
| [room_info](/docs/api/room/room-info#room-info) | object | Details about the room.   |
| msg_key | string | Optional machine-readable key for the response message, useful for localizing `msg`. |