---
title: "AI Agent Session Summary & Usage Artifacts: JSON Schema, Billing & BYOK"
description: "Full reference for the plugNmeet AI_AGENT_SESSION_SUMMARY and AI_AGENT_USAGE artifacts, including the summary JSON schema, per-role and per-modality token and audio cost accounting, parent-room attribution, and billing suppression for bring-your-own-key sessions."
keywords: [ai agent summary json, ai session report, ai usage billing, token usage artifact, ai cost tracking, plugnmeet artifacts, session summary schema, ai agent billing, byok billing, learning analytics ai, lms ai report, ai avatar billing, ai avatar usage tracking, pronunciation assessment, speech evaluation scorecard, speech_eval usage, vision token usage]
sidebar_label: Summaries & Usage Artifacts
sidebar_position: 11
---

# AI Agent Summaries & Usage Artifacts

Every AI Agent session produces a summary and a usage artifact, plus a transcript when anything was spoken or taught, and a fourth when a realtime avatar ran. All are stored against the **parent room**:

| Artifact | Purpose |
| --- | --- |
| `AI_AGENT_SESSION_SUMMARY` | A structured JSON report of the session: what was learned, what was practised, quiz results, workspace activity, and the continuation context for the next session. Links to its transcript via `transcript_artifact_id`. |
| `AI_AGENT_TRANSCRIPT` | The full session record: every spoken turn plus teaching tool calls, in sequence. Written before the summary, so it survives even if summary synthesis times out. |
| `AI_AGENT_USAGE` | Token and audio usage, broken down by role and modality, with estimated costs. |
| `AI_AGENT_AVATAR_USAGE` | Avatar video duration and cost, for sessions that ran a realtime avatar. |

This page describes all three, with the exact field names used in `plugnmeet_room_artifacts.proto`.

:::info Under Active Development
**Live transcription (STT), translation, speech synthesis (TTS), AI Text Chat, and meeting summarization are stable production features**, and their artifact formats are stable. Only the Voice AI Agent (`ai_agent`) and the newer agentic MCP tool-calling capabilities are under active development: their artifact fields, and fields not yet listed here, may change before general release. One-click UI integration for **Moodle, WordPress, and Joomla plugins** is planned once the agent is finalized and released.
:::

## How You Receive Artifacts

1. The session ends, and the server writes the artifacts to the parent room.
2. Your server receives an [`artifact_created`](/docs/others/webhooks#artifact-created) webhook for each artifact.
3. Your server retrieves the JSON with [`/auth/artifact/fetch`](/docs/api/artifact/fetch), filtering by `type` (`AI_AGENT_SESSION_SUMMARY`, `AI_AGENT_USAGE`, or `AI_AGENT_AVATAR_USAGE`).

:::tip Use the Webhook as the Trigger
Do not poll for artifacts. Listen for `artifact_created`, check `room_artifact.type`, and then fetch only the artifact you need.
:::

## All Insights Artifact Types

`RoomArtifactType` covers every artifact the Insights platform produces. Speech, summarization, and text-chat services produce the `MEETING_*`, `SPEECH_*`, `CHAT_*`, and `AI_TEXT_CHAT_*` artifacts; the AI Agent produces the `AI_AGENT_*` artifacts.

| Name | Form | Pricing model | Feature guide |
| --- | --- | --- | --- |
| `MEETING_ANALYTICS` | Downloadable file | None. Platform analytics, not a provider-billed service. | [Analytics](/docs/others/analytics) |
| `MEETING_SUMMARY` | Downloadable file (`text/plain`) | None. The billable record is `MEETING_SUMMARY_USAGE`. | [AI Meeting Summarization](/docs/ai-agent/meeting-summarization) |
| `MEETING_SUMMARY_USAGE` | Usage metadata | Token usage with `estimated_cost`. | [AI Meeting Summarization](/docs/ai-agent/meeting-summarization) |
| `SPEECH_TRANSCRIPTION` | Downloadable file (`text/vtt`) | None. The billable record is `SPEECH_TRANSCRIPTION_USAGE`. | [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) |
| `SPEECH_TRANSCRIPTION_USAGE` | Usage metadata | Duration (`duration_sec`, priced with `price_per_hour`). | [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) |
| `SYNTHESIZED_SPEECH_USAGE` | Usage metadata | Character count, priced with `price_per_million_characters`. | [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) |
| `CHAT_TRANSLATION_USAGE` | Usage metadata | Character count, priced with `price_per_million_characters`. | [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation) |
| `AI_TEXT_CHAT_INTERACTION_USAGE` | Usage metadata | Token usage for `chat_model`. | [In-Meeting AI Text Chat](/docs/ai-agent/ai-text-chat) |
| `AI_TEXT_CHAT_SUMMARIZATION_USAGE` | Usage metadata | Token usage for `summarize_model`. | [In-Meeting AI Text Chat](/docs/ai-agent/ai-text-chat) |
| `AI_AGENT_USAGE` | Usage metadata | Token and audio usage, per role and modality. | This page |
| `AI_AGENT_SESSION_SUMMARY` | Downloadable file (JSON) | None. The billable record is `AI_AGENT_USAGE`. | This page |
| `AI_AGENT_TRANSCRIPT` | Downloadable file | None. The billable record is `AI_AGENT_USAGE`. | [Developer & API Guide](/docs/ai-agent/developer-guide) |
| `AI_AGENT_AVATAR_USAGE` | Usage metadata | Duration (`duration_sec`, priced with `avatar_model.price_per_minute`). | This page |

Two rules apply across the table:

- **File artifacts** (`MEETING_ANALYTICS`, `MEETING_SUMMARY`, `SPEECH_TRANSCRIPTION`, `AI_AGENT_SESSION_SUMMARY`, `AI_AGENT_TRANSCRIPT`) need a download token from [`/auth/artifact/getDownloadToken`](/docs/api/artifact/download) before your backend can read them.
- **Usage artifacts** (`*_USAGE`, `AI_AGENT_USAGE`, `AI_AGENT_AVATAR_USAGE`) carry their numbers in `room_artifact.metadata` and have no file to download. Their `reference_artifact_id` points at the file they bill for, when one exists.

Usage that occurs in a breakout room is attributed to the parent room for every type. The list of types also appears in the [webhook reference](/docs/others/webhooks#artifact-created).

## `AI_AGENT_SESSION_SUMMARY`

The summary file is JSON, generated with the proto field names (snake_case). Empty strings, empty lists, and zero values are included, so every field is always present. Optional fields are omitted when they are not set.

### Top-Level Fields

| Field | JSON type | Description |
| --- | --- | --- |
| `summary_source` | string | `llm` when a text model refined the summary. `local_fallback` when the summary was built from session telemetry only. |
| `generated_at` | string | ISO-8601 timestamp of when the summary was created. |
| `user_info` | object | The learner or visitor for this session. Always present. See [`user_info`](#user_info). |
| `session` | object | Session facts: times, duration, end reason, topic, and counts. |
| `evaluation` | object | Mastery and participation assessment. |
| `quiz_evaluation` | object | Quiz and poll performance. |
| `progress_log` | array | Concept-by-concept status over the session. |
| `workspace_activity` | object | Which tools and workspaces were used. |
| `continuation` | object | Context and focus for the next session. |
| `narrative_summary` | string | A short, human-readable paragraph for teachers, sales reps, or CRM notes. |
| `transcript_artifact_id` | string | The artifact ID of the matching `AI_AGENT_TRANSCRIPT`. Present when a transcript was written. |
| `usage` | map | Token usage per role: `session`, `delegation`, `summary`, `speech_eval`, and `vision`. See [`usage`](#usage-by-role). |
| `avatar_usage` | object | Avatar video duration and cost. Present only when the session ran a realtime avatar. |
| `speech_evaluation` | object | Pronunciation and speech scorecard. Present only when `evaluate_speech` ran. See [`speech_evaluation`](#speech_evaluation). |

:::note Schema Version
The summary does not include a `schema_version` field. Detect changes by the field names in the table above, and by the artifact's `metadata` in the artifact record.
:::

### `user_info`

| Field | JSON type | Description |
| --- | --- | --- |
| `user_id` | string | The internal participant ID used in the session. |
| `name` | string | Display name, if known. Optional. |
| `ex_user_id` | string | Your system's user ID, passed when the participant joined. Use this to match records. Optional. |
| `extra_data` | string | The participant's custom metadata, as a JSON object string. Optional. |

### `session`

| Field | JSON type | Description |
| --- | --- | --- |
| `room_id` | string | The parent room ID. |
| `room_sid` | string | The LiveKit room SID for the parent room. |
| `session_id` | string | Unique ID of this AI session. |
| `agent_display_name` | string | Name the agent used, for example `Math Tutor`. |
| `topic` | string | The configured topic. |
| `allowed_subtopics` | string[] | The configured subtopics. |
| `started_at` | string (int64) | Start time, Unix milliseconds. Protobuf encodes 64-bit integers as JSON strings. |
| `ended_at` | string (int64) | End time, Unix milliseconds. |
| `duration_seconds` | string (int64) | Session length in seconds. |
| `end_reason` | string | Why the session ended, such as `host_stopped`, `empty_room`, or `budget`. |
| `off_topic_redirects_count` | number | Cumulative count of off-topic redirects for the session. |
| `turns_count` | number | Number of conversational turns. |

### `evaluation`

| Field | JSON type | Description |
| --- | --- | --- |
| `overall_score` | number | An overall score for the session, as set by the evaluation step. |
| `mastery_level` | string | A short descriptor, such as `developing`, `proficient`, or `mastered`. |
| `participation_level` | string | A short descriptor of how actively the participant engaged. |
| `concepts_mastered` | string[] | Concepts the participant demonstrated. |
| `concepts_practiced` | string[] | Concepts covered but not yet secure. |
| `struggled_with` | string[] | Concepts the participant found difficult. |
| `vocabulary_or_key_terms` | string[] | Key terms or vocabulary used in the session. |
| `rubric_notes` | string | Explanation of how the evaluation was reached. |

The `mastery_level` and `participation_level` values are free text generated by the summary step. Build filters on `overall_score` and the concept arrays, not on exact label strings.

### `quiz_evaluation`

| Field | JSON type | Description |
| --- | --- | --- |
| `total_quizzes` | number | Number of quizzes or polls with correct answers in the session. |
| `total_responses` | number | Number of answers submitted. |
| `correct_responses` | number | Number of correct answers. |
| `accuracy_percent` | number | `correct_responses / total_responses` as a percentage. |
| `questions` | array | One entry per question. |

Each entry in `questions` has:

| Field | JSON type | Description |
| --- | --- | --- |
| `poll_id` | string | The poll or quiz ID. |
| `question` | string | The question text. |
| `correct_option` | string | The correct answer text. |
| `total_votes` | string (uint64) | Total votes received. |
| `correct_votes` | string (uint64) | Votes for the correct answer. |
| `passed` | boolean | Whether the question met the passing rule for the quiz. |

### `progress_log`

Each entry describes one concept:

| Field | JSON type | Description |
| --- | --- | --- |
| `concept` | string | The concept name. |
| `status` | string | The status at the end of the session, such as `practiced` or `mastered`. |
| `notes` | string | Optional note about the concept. |

### `workspace_activity`

| Field | JSON type | Description |
| --- | --- | --- |
| `tools_used` | map&lt;string, number&gt; | How many times each tool was called, for example `whiteboard_draw_diagram: 3`. |
| `whiteboard_used` | boolean | Whether the whiteboard was used. |
| `notepad_used` | boolean | Whether the shared notepad was used. |

### `continuation`

The operational memory of the session: what was covered, what really ran, where it stopped, and what the next session must do first. The deterministic builder derives every field from telemetry (tools used, quizzes, progress, examiner verdicts, last spoken turn); the LLM synthesis may then refine the wording but keeps the facts. Empty lists and strings are omitted.

| Field | JSON type | Description |
| --- | --- | --- |
| `what_was_covered` | string[] | Concepts and questions the session worked on (mastered + practiced + struggled + progress + quiz questions). |
| `completed_activities` | array | Activities the session really ran. See below. Nothing is invented: an activity exists only because a signal for it does. |
| `last_completed_activity` | string | One-line label of the last completed activity, e.g. `Quiz question (quiz) — 1 of 1 answers correct`. |
| `active_activity_at_stop` | string | What the agent was working on when the session ended, e.g. `Working through "fractions".` |
| `exact_stopping_point` | string | The last spoken turn, e.g. `The participant last said: "..."`. The most exact resume point. |
| `open_questions_or_loops` | string[] | What was left unfinished: still-shaky concepts, failed quizzes, pronunciation segments seen 2+ times. |
| `unfinished_subtopics` | string[] | Allowed subtopics not yet mastered. |
| `next_session_focus` | string | First thing the next session must work on. |
| `recommended_warm_up` | string | Short opener that puts the participant back into the stopped exercise. |
| `next_concrete_action` | string | The exact first action on resume (re-teach with worked example, correct a misconception, recall last activity). Never a generic "new material". |
| `next_step_success_criteria` | string[] | How the resume counts as successful (participant explains in own words, first plan activity completed, solves one new task unaided). |
| `next_session_plan` | array | Ordered first steps of the resumed session. See below. Omitted when the session has no resume signal. |
| `previous_session_context_prompt` | string | Self-contained briefing for the next agent. Pass it — or the whole `continuation` object — as `user_metadata.previous_session_context` at [`/auth/room/join`](/docs/api/room/join#user-metadata). See [Multi-Session Continuity](/docs/ai-agent/developer-guide#multi-session-continuity-flow). |

Each `completed_activities[]` entry has:

| Field | JSON type | Description |
| --- | --- | --- |
| `title` | string | Activity label, e.g. `Whiteboard explanation`, `Quiz question`, `Progress check: fractions`, `Pronunciation practice`. |
| `surface` | string | `whiteboard`, `notepad`, `quiz`, `voice`, or `chat`. |
| `what_agent_did` | string | What the agent did, with counts, e.g. `explained the material on the shared whiteboard (4 calls)`. |
| `what_participant_did` | string | What the participant did, e.g. `2 answers submitted`. |
| `outcome` | string | Result, e.g. `1 of 2 answers correct`, `average score 78/100 (good)`. |

Each `next_session_plan[]` entry has:

| Field | JSON type | Description |
| --- | --- | --- |
| `order` | number | 1-based step order. |
| `objective` | string | What the step fixes or teaches. |
| `activity` | string | How to run it (worked example + guided practice). |
| `success_criteria` | string | When the step counts as done. |

### `speech_evaluation`

Omitted when `evaluate_speech` never ran. When present, it rolls up every examiner verdict of the session:

| Field | JSON type | Description |
| --- | --- | --- |
| `total_evaluations` | number | How many utterances the examiner judged. |
| `average_pronunciation_score` | number | Mean score, `0`–`100`. |
| `overall_verdict` | string | Overall label, such as `excellent`, `good`, or `needs_practice`. |
| `languages` | string[] | Languages judged, for example `["en-US", "es-ES"]`. |
| `verdict_counts` | map&lt;string, number&gt; | Count per verdict label. |
| `recurring_issues` | array | Top repeated pronunciation problems, up to 10, ordered by `occurrences`. See below. |
| `participants` | array | Per-learner rollup in group sessions. See below. |
| `attempts` | array | One entry per judged utterance, in session order. See below. |

Each `recurring_issues` entry has `segment`, `heard`, `expected`, `tip`, and `occurrences`.

Each `participants` entry has `user_id`, optional `name`, `evaluations_count`, `average_pronunciation_score`, and `overall_verdict`.

Each `attempts` entry has `user_id`, optional `name`, `language`, `expected_text`, `phonetic_heard`, `intended_text`, `pronunciation_score` (0–100), `verdict`, `pronunciation_issues[]` (same shape as above without `occurrences`), and `grammar_issues[]`.

Speech scores also feed `evaluation`: a pronunciation-only session with no quiz or progress uses the examiner average as `overall_score`, repeated segments (2+ occurrences) join `struggled_with` as `Pronunciation: <segment>`, and `rubric_notes` appends `N speech evaluations averaged S/100 (verdict)`. When a text model refines the summary, it must treat this scorecard as the factual record of how participants spoke.

### Usage by Role

The `usage` map has one entry per role:

| Key | Covers |
| --- | --- |
| `session` | The realtime voice model: the live conversation, including audio. |
| `delegation` | The text model that handles tool calls and delegated turns. Present for providers that use a separate delegation model. |
| `summary` | The text model that wrote the end-of-session summary, including knowledge digests done before the session. |
| `speech_eval` | The pronunciation examiner behind `evaluate_speech`. Token-priced on Google, OpenAI, and xAI; duration-priced on Azure (see `speech_eval_audio_millis` below). |
| `vision` | Image reading of scanned pages and knowledge images. Falls back to `summarize_model` pricing when no `vision_model` price is set. |

Each entry uses the token-usage object shape described in the next section. For xAI's realtime session, token counts can be zero while the total estimated cost includes minute and text-item charges.

The optional `avatar_usage` object is a duration usage, not a token role:

```json
"avatar_usage": {
  "duration_sec": 1180,
  "breakdown": {
    "avatar_millis": "1180000"
  },
  "duration_sec_estimated_cost": 1.97
}
```

## Example Summary

The example below is a realistic summary for a 20-minute study session. Values are illustrative.

```json
{
  "summary_source": "llm",
  "generated_at": "2026-03-14T10:42:19Z",
  "user_info": {
    "user_id": "pnm_user-7f3a",
    "name": "Ana Rivera",
    "ex_user_id": "student-204",
    "extra_data": "{\"class\":\"Grade 9B\"}"
  },
  "session": {
    "room_id": "study-room-spanish",
    "room_sid": "RM_kR8w2sXq1ZbA",
    "session_id": "ai-7c1e9b40",
    "agent_display_name": "Lucía",
    "topic": "Everyday Spanish conversation",
    "allowed_subtopics": ["greetings", "ordering food", "travel vocabulary"],
    "started_at": "1773484800000",
    "ended_at": "1773486000000",
    "duration_seconds": "1200",
    "end_reason": "host_stopped",
    "off_topic_redirects_count": 1,
    "turns_count": 34
  },
  "evaluation": {
    "overall_score": 72,
    "mastery_level": "developing",
    "participation_level": "high",
    "concepts_mastered": ["greetings", "ordering with 'quisiera'"],
    "concepts_practiced": ["travel vocabulary"],
    "struggled_with": ["subjunctive after 'quiero que'"],
    "vocabulary_or_key_terms": ["la cuenta", "el menú", "por favor"],
    "rubric_notes": "Confident in greetings and food vocabulary. Needs more practice with the subjunctive."
  },
  "quiz_evaluation": {
    "total_quizzes": 2,
    "total_responses": 6,
    "correct_responses": 4,
    "accuracy_percent": 67,
    "questions": [
      {
        "poll_id": "poll-1a2b",
        "question": "Which phrase politely asks for the bill?",
        "correct_option": "La cuenta, por favor",
        "total_votes": "1",
        "correct_votes": "1",
        "passed": true
      },
      {
        "poll_id": "poll-3c4d",
        "question": "Choose the correct form: Quiero que tú ___ conmigo.",
        "correct_option": "vengas",
        "total_votes": "1",
        "correct_votes": "0",
        "passed": false
      }
    ]
  },
  "progress_log": [
    { "concept": "greetings", "status": "mastered", "notes": "Used formal and informal forms correctly." },
    { "concept": "subjunctive after 'quiero que'", "status": "struggling", "notes": "Needed two corrections." }
  ],
  "workspace_activity": {
    "tools_used": {
      "whiteboard_draw_shapes": 2,
      "whiteboard_write_content": 5,
      "notepad_write": 3,
      "create_quiz": 2
    },
    "whiteboard_used": true,
    "notepad_used": true
  },
  "continuation": {
    "what_was_covered": ["greetings", "ordering with 'quisiera'", "travel vocabulary", "Which phrase politely asks for the bill?"],
    "completed_activities": [
      { "title": "Whiteboard explanation", "surface": "whiteboard", "what_agent_did": "explained the material on the shared whiteboard (5 calls)", "outcome": "the worked example stayed available on the board" },
      { "title": "Which phrase politely asks for the bill?", "surface": "quiz", "what_agent_did": "ran a quiz question on the material", "what_participant_did": "1 answers submitted", "outcome": "1 of 1 answers correct" }
    ],
    "last_completed_activity": "Which phrase politely asks for the bill? (quiz) — 1 of 1 answers correct",
    "exact_stopping_point": "The participant last said: \"Quiero que tú vengas conmigo, ¿correcto?\"",
    "active_activity_at_stop": "Working through \"travel vocabulary\".",
    "open_questions_or_loops": ["Still shaky: subjunctive after 'quiero que'", "Quiz not passed: Choose the correct form: Quiero que tú ___ conmigo."],
    "unfinished_subtopics": ["travel vocabulary"],
    "next_session_focus": "Revisit \"subjunctive after 'quiero que'\" before moving on.",
    "recommended_warm_up": "Two-minute recap of \"subjunctive after 'quiero que'\", then one quick quiz question.",
    "next_concrete_action": "Correct the misconception about \"subjunctive after 'quiero que'\" with one counter-example, then have the participant explain it back.",
    "next_step_success_criteria": ["The participant explains \"subjunctive after 'quiero que'\" in their own words."],
    "next_session_plan": [
      { "order": 1, "objective": "Resume from the exact stopping point", "activity": "Recap the last activity and ask one recall question.", "success_criteria": "The participant recalls the last activity without prompting." }
    ],
    "previous_session_context_prompt": "In the previous session the topic was \"Everyday Spanish conversation\".\nCovered: greetings, ordering with 'quisiera'.\nExact stopping point: The participant last said: \"Quiero que tú vengas conmigo, ¿correcto?\"\nNext session focus: Revisit \"subjunctive after 'quiero que'\" before moving on."
  },
  "narrative_summary": "Ana practised greetings and ordering food with confidence. She answered most quiz questions correctly, but the subjunctive after 'quiero que' needs more practice. Start the next session with a meal role-play, then focus on the subjunctive.",
  "usage": {
    "session": {
      "prompt_tokens": 18420,
      "completion_tokens": 3110,
      "total_tokens": 21530,
      "breakdown": {
        "session_prompt_tokens": "18420",
        "session_audio_prompt_tokens": "9800",
        "session_completion_tokens": "3110",
        "session_audio_completion_tokens": "2600",
        "audio_millis": "1200000"
      }
    },
    "delegation": {
      "prompt_tokens": 2950,
      "completion_tokens": 640,
      "total_tokens": 3590,
      "breakdown": {
        "delegation_prompt_tokens": "2950",
        "delegation_completion_tokens": "640"
      }
    },
    "summary": {
      "prompt_tokens": 4100,
      "completion_tokens": 520,
      "total_tokens": 4620,
      "breakdown": {
        "summary_prompt_tokens": "4100",
        "summary_completion_tokens": "520"
      }
    },
    "speech_eval": {
      "prompt_tokens": 1200,
      "completion_tokens": 400,
      "total_tokens": 1600,
      "breakdown": {
        "speech_eval_prompt_tokens": "1200",
        "speech_eval_completion_tokens": "400"
      }
    }
  },
  "speech_evaluation": {
    "total_evaluations": 3,
    "average_pronunciation_score": 78,
    "overall_verdict": "good",
    "languages": ["es-ES"],
    "verdict_counts": { "good": 2, "excellent": 1 },
    "recurring_issues": [
      { "segment": "quisiera", "heard": "kisiera", "expected": "kisjera", "tip": "Soften the 's' before 'i'.", "occurrences": 2 }
    ],
    "participants": [],
    "attempts": []
  }
}
```

Breakdown values are strings in the JSON because protobuf encodes `int64` as strings. Parse them as integers in your code.

:::caution Field Names in the Example
The example uses the field names listed in this page. Some fields, such as the `breakdown` keys inside `usage`, can differ between providers. Read the values you need, and ignore keys you do not recognise.
:::

## `AI_AGENT_TRANSCRIPT`

The transcript file is JSON with proto field names. It is written **before** the LLM summary synthesis, so a timed-out or failed model call never loses the record. The summary links to it via `transcript_artifact_id`, and the summary artifact's `reference_artifact_id` points back at it.

| Field | JSON type | Description |
| --- | --- | --- |
| `generated_at` | string | ISO-8601 timestamp of when the transcript was written. |
| `summary_artifact_id` | string | The artifact ID of the matching `AI_AGENT_SESSION_SUMMARY`. Optional. Set when the summary artifact already exists. |
| `user_info` | object | The learner of the 1-on-1 session. Always present. Same shape as summary `user_info`. |
| `session` | object | Same session facts as the summary `session`. |
| `is_truncated` | boolean | `true` when the ledger hit its 2000-entry safety cap; the transcript then holds the newest part, not all of it. |
| `entries` | array | One entry per line, in sequence. Empty transcripts are not written. |

Each `entries[]` item has:

| Field | JSON type | Description |
| --- | --- | --- |
| `sequence` | number | 1-based line number in the ledger. |
| `timestamp` | string (int64) | Line time, Unix milliseconds. |
| `role` | string | `participant` (learner speech), `agent` (agent speech), or `tool` (a teaching tool call). |
| `text` | string | Spoken text (up to 4000 characters per line). Empty for `tool` lines. |
| `tool_name` | string | Tool name for `tool` lines only, e.g. `whiteboard_write_content`, `create_quiz`, `evaluate_speech`, `ext_<your_tool>`. |

Only teaching tools are recorded (`whiteboard_*`, `notepad_*`, `create_quiz`, `create_poll`, `record_learning_progress`, `evaluate_speech`, `fetch_external_knowledge`, `send_ai_chat_message`, plus `ext_*` MCP tools). Noisy tools (`manage_user_wait_clock`, `whiteboard_laser_point`, snapshots, room info, poll results) and tool arguments/output are never stored — the entry carries the tool name only. Context notes (poll answers, timers) are not part of the transcript.

## `AI_AGENT_USAGE`

The usage artifact is stored as `RoomArtifactMetadata` with a `token_usage` payload. Its metadata fields are:

| Metadata field | Description |
| --- | --- |
| `token_usage.prompt_tokens` | Total prompt tokens across all roles. |
| `token_usage.completion_tokens` | Total completion tokens across all roles. |
| `token_usage.total_tokens` | Prompt plus completion tokens. |
| `token_usage.breakdown` | Per-role and per-modality counts, described below. |
| `token_usage.prompt_tokens_estimated_cost` | Estimated prompt cost. Optional. Omitted for BYOK sessions. |
| `token_usage.completion_tokens_estimated_cost` | Estimated completion cost. Optional. Omitted for BYOK sessions. |
| `token_usage.total_tokens_estimated_cost` | Estimated total cost. Optional. Omitted for BYOK sessions. |
| `reference_artifact_id` | The artifact ID of the matching `AI_AGENT_SESSION_SUMMARY`. Use it to link the two. |
| `user_info` | The same learner identity as the summary. Included when the summary has one. |
| `occurred_in_breakout_room` | `true` when the session ran in a breakout room. |
| `source_room_table_id` | The database table ID of the room where the session ran. |

### Breakdown Keys

The `breakdown` map uses a prefix for each role: `session_`, `delegation_`, or `summary_`. For example, `session_prompt_tokens` and `delegation_prompt_tokens`.

Each role can report these keys, when the value is greater than zero:

| Key suffix | Meaning |
| --- | --- |
| `_prompt_tokens` | Input tokens. |
| `_completion_tokens` | Output tokens. |
| `_cached_prompt_tokens` | Input tokens served from cache. |
| `_cache_write_prompt_tokens` | Input tokens written to cache. |
| `_text_prompt_tokens` | Text input tokens. |
| `_audio_prompt_tokens` | Audio input tokens. |
| `_image_prompt_tokens` | Image input tokens. |
| `_cached_text_prompt_tokens`, `_cached_audio_prompt_tokens`, `_cached_image_prompt_tokens` | Cached input, per modality. |
| `_cache_write_text_prompt_tokens`, `_cache_write_audio_prompt_tokens`, `_cache_write_image_prompt_tokens` | Cache writes, per modality. |
| `_text_completion_tokens` | Text output tokens. |
| `_audio_completion_tokens` | Audio output tokens. |
| `_thinking_completion_tokens` | Reasoning output tokens, when the model reports them. |

Session-wide keys:

| Key | Meaning |
| --- | --- |
| `audio_millis` | Speech or connected-session duration in milliseconds, used for audio-priced and minute-priced sessions. |
| `text_items` | Number of text input items counted by xAI Grok Voice. This is a count, not a token total. |
| `text_items_cost_micros` | Total xAI text-item charge in millionths of the currency unit. For example, `48000` is `$0.048`. |
| `summary_prompt_tokens` | Input tokens used to write the summary. |
| `summary_completion_tokens` | Output tokens used to write the summary. |
| `speech_eval_audio_millis` | Audio duration judged by a duration-priced examiner (Azure Pronunciation Assessment). |
| `vision_prompt_tokens` | Image-reading input tokens, priced at `vision_model` (or `summarize_model` fallback). |
| `vision_completion_tokens` | Image-reading output tokens, priced the same way. |
| `custom_provider_<provider>` | Set to `1` for BYOK sessions. For example, `custom_provider_xai`. |

### Per-Modality Cost Accounting

Costs are estimated from the `pricing` table in your server's `config.yaml`. Each modality has its own rate:

- **Text input and output** use the text rates.
- **Audio input and output** use the audio rates, which are usually higher.
- **Image input** uses the image rate.
- **Cached input** uses the cached rate when set. Without a cached rate, cached tokens are priced as uncached input.
- **Cache writes** use the cache-write rate when set.
- **Minute-priced live speech** (OpenAI Live and xAI Grok Voice) is estimated from `audio_millis` and the `price_per_minute` rate.
- **xAI text input items** are billed separately from tokens and duration. Set `ai_agent.pricing.realtime_model.price_per_text_item`; the per-item amount is accumulated into `text_items_cost_micros` and the session total. If no applicable rate is configured, the count remains but the item cost is zero.
- **Pronunciation examiner** (`speech_eval`) is token-priced on Google, OpenAI, and xAI at `speech_eval_model` rates, and duration-priced on Azure at `price_per_minute` / `price_per_hour` from `speech_eval_audio_millis`.
- **Image reading** (`vision`) is priced at `vision_model` rates, falling back to `summarize_model` when no vision price is set.

The estimate is an accounting aid. It does not replace your provider's invoice. Keep your `pricing` values in line with your provider contract.

### Parent-Room Attribution

Both artifacts are stored under the **parent room**, even when the session ran in a 1-on-1 breakout room. Use these fields to tell them apart:

- `occurred_in_breakout_room: true` identifies a session that ran in a breakout room.
- `source_room_table_id` identifies the room where the session was served.
- `reference_artifact_id` links usage to its summary.

For example, a school can report usage per class by grouping on the parent room ID, and still see which sessions were per-student breakouts.

### BYOK Billing Suppression

When a room uses its own provider through `custom_provider` (BYOK), the server treats the session as **outside platform billing**:

- The three `*_estimated_cost` fields are **not included** in the usage artifact.
- The breakdown includes `custom_provider_<provider>: 1`. Your billing or webhook code can read this flag to skip platform charges.
- Usage counts, including xAI `text_items`, are still recorded. BYOK sessions do not include platform cost estimates; `text_items_cost_micros` is `0` for those sessions.

Use this flag in your billing logic:

```js
const usage = artifact.metadata.token_usage;
const isBYOK = Object.keys(usage.breakdown || {}).some(k => k.startsWith('custom_provider_'));

if (!isBYOK) {
  // Charge the platform cost for this room, using usage.total_tokens_estimated_cost
}
```

## `AI_AGENT_AVATAR_USAGE`

Written only for sessions that ran a realtime avatar. The payload is a `duration_usage`, because an avatar is billed per minute of generated video, not per token. It is a separate artifact so avatar cost is never mixed into token totals.

| Metadata field | Description |
| --- | --- |
| `duration_usage.duration_sec` | Avatar video duration in seconds. Rounded down, with a floor of `1` for a started session. |
| `duration_usage.breakdown` | `avatar_millis` holds the exact duration. |
| `duration_usage.duration_sec_estimated_cost` | Estimated cost. Optional. Omitted for BYOK avatars. |
| `reference_artifact_id` | The artifact ID of the matching `AI_AGENT_SESSION_SUMMARY`. |
| `user_info`, `occurred_in_breakout_room`, `source_room_table_id` | Same meaning as in `AI_AGENT_USAGE`. |

Pricing comes from the `ai_agent` pricing block. A provider-named block, such as `simli`, `tavus`, or `heygen`, takes precedence over the generic `avatar_model` block:

```yaml
pricing:
  avatar_model:
    price_per_minute: 0.10
```

**BYOK avatars.** When the room brought its own avatar key, the duration is still recorded but nothing is priced: the `*_estimated_cost` field is omitted and the breakdown carries `custom_avatar_provider_<provider>: 1`, for example `custom_avatar_provider_beyond_presence`.

Avatar duration accumulates across restarts within the same room, so `max_avatar_minutes` cannot be reset by stopping and starting the agent. A room with no avatar produces no `AI_AGENT_AVATAR_USAGE` artifact.

## Using Artifacts in Your Systems

| Goal | Fields to use |
| --- | --- |
| Show a teacher a student report | `evaluation`, `quiz_evaluation`, `continuation`, `narrative_summary` |
| Feed a CRM | `user_info.ex_user_id`, `session.duration_seconds`, `quiz_evaluation.accuracy_percent`, `narrative_summary` |
| Continue the next session | `continuation` (whole object), or `continuation.previous_session_context_prompt` |
| Audit what really happened | `AI_AGENT_TRANSCRIPT` `entries` (`sequence`, `role`, `text`, `tool_name`) |
| Track platform cost | `AI_AGENT_USAGE`, `total_tokens_estimated_cost`, and the absence of `custom_provider_*` |
| Track speech-examiner cost | `AI_AGENT_USAGE` `speech_eval` role, `speech_eval_audio_millis` for Azure |
| Track image-reading cost | `AI_AGENT_USAGE` `vision` role, `vision_prompt_tokens` / `vision_completion_tokens` |
| Show pronunciation feedback | `speech_evaluation` score, `recurring_issues`, and per-`attempts` tips |
| Track avatar cost | `AI_AGENT_AVATAR_USAGE`, `duration_sec_estimated_cost`, and the absence of `custom_avatar_provider_*` |
| Find which tools were used | `workspace_activity.tools_used` |

For the continuity flow, see [Multi-Session Continuity](/docs/ai-agent/developer-guide#multi-session-continuity-flow). For configuring prices, see [Pricing Tables](/docs/ai-agent/configuration#pricing-tables).

## Privacy Notes

- The summary contains learner and visitor information, and quiz answers. Treat it as personal data under your privacy policy.
- The summary is an evaluation; the word-for-word record is `AI_AGENT_TRANSCRIPT`. Fetch `AI_AGENT_TRANSCRIPT` when you need the dialogue.
- Your server controls how long artifacts are kept.

See the [Security Overview](/docs/security-overview#86-ai-service-artifacts) for how AI service artifacts are stored and retained.

## Related Pages

- [Live Captions, STT & Translation](/docs/ai-agent/speech-to-text-and-translation)
- [AI Meeting Summarization](/docs/ai-agent/meeting-summarization)
- [In-Meeting AI Text Chat](/docs/ai-agent/ai-text-chat)
- [Developer & API Guide](/docs/ai-agent/developer-guide)
- [Server & Provider Setup](/docs/ai-agent/configuration)
- [Webhooks](/docs/others/webhooks)
- [Fetch Artifacts API](/docs/api/artifact/fetch)
