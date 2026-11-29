---
title: End Insights Services API | plugNmeet API Reference
description: API endpoint documentation for stopping the Insights (AI) services of a room. Learn how to end transcription, translation and AI sessions for a live meeting from your backend.
keywords: [api, insights, ai services, end insights, transcription, translation, ai agent, room api, endpoint]
sidebar_position: 10
sidebar_label: End Insights Services
---

# End Insights Services

Endpoint: `/room/endInsightsServices`

This endpoint stops the Insights (AI) services of a room from an external application, so your backend can shut them down without waiting for the session to end.

It is a `POST` request on the authenticated API path:

```
POST /auth/room/endInsightsServices
```

It uses the standard authentication headers: `API-KEY` and `HASH-SIGNATURE`, an HMAC-SHA256 signature of the raw request body generated with your API secret. See the [API introduction](/docs/api/intro) for details.

## Request Parameters

| Field   | Type   | Required | Description                                                             |
| ------- | ------ | -------- | ----------------------------------------------------------------------- |
| room_id | string | Yes      | The unique identifier of the room whose Insights services to stop.      |

## Behavior

What happens depends on how the room uses Insights.

### Regular meetings

The endpoint stops the running Insights services and their tasks: transcription, translation, AI text chat and meeting summarization. The meeting itself continues — participants stay connected and the rest of the room (audio, video, chat, whiteboard, polls) is unaffected. Usage is finalized and final artifacts, such as transcripts and summaries, are processed and harvested as they would be at the end of a session.

### Per-user AI session lobbies

For a room whose per-user AI sessions are provisioned automatically, the main room acts as a lobby that routes each participant to their own `<Name> (AI Session)` breakout. Ending Insights here ends those sessions instead: calling the endpoint for the lobby or for one of its generated per-user breakout rooms closes the lobby and its sessions.

## Example

```json
{
  "room_id": "room01"
}
```

## Response

| Field       | Type    | Description                              |
| ----------- | ------- | ---------------------------------------- |
| status      | boolean | Indicates if the request was successful. |
| msg         | string  | Response message.                        |
| status_code | string  | Response [status code](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10). |
| msg_key | string | Optional machine-readable key for the response message, useful for localizing `msg`. |
