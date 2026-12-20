---
title: "xAI Grok Voice Provider Guide: Real-Time AI Voice Agent"
description: "Configure xAI Grok Voice for the plugNmeet AI Agent, including speech-to-speech sessions, auxiliary models, BYOK, per-minute billing, and per-text-input pricing."
keywords: [xai grok voice, grok voice agent, grok realtime speech to speech, xai plugnmeet ai agent, grok voice price per text input, xai api key config, real-time ai voice agent]
sidebar_label: xAI Grok Voice
sidebar_position: 5
---

# xAI Grok Voice Provider Guide

The `xai` provider runs the plugNmeet AI Agent on Grok Voice. It supports the realtime speech-to-speech session and the agent's auxiliary summary, speech-evaluation, and knowledge-image requests. It does **not** implement `ai_text_chat`, transcription, translation, speech synthesis, or the separate `meeting_summarizing` service.

## Provider Account and AI Agent

```yaml
insights:
  enabled: true
  providers:
    xai:
      - id: "default-xai"
        credentials:
          api_key: "YOUR_XAI_API_KEY"
        # Optional gateway/realtime endpoint override:
        # options:
        #   endpoint: "wss://api.grok.com/v1/realtime"
        #   auth_header: "Authorization"

  services:
    ai_agent:
      provider: "xai"
      id: "default-xai"
      options:
        realtime_model: "grok-voice-3.0"
        summarize_model: "grok-4.7"
        speech_eval_model: "grok-4.7"
        vision_model: "grok-4.7"
        default_voice: "luna"
      pricing:
        realtime_model:
          price_per_minute: 0.08
          price_per_text_item: 0.004
        summarize_model:
          input_price_per_million_tokens: 2.00
          cached_input_price_per_million_tokens: 0.50
          output_price_per_million_tokens: 6.00
        speech_eval_model:
          input_price_per_million_tokens: 2.00
          output_price_per_million_tokens: 6.00
        vision_model:
          input_price_per_million_tokens: 2.00
          cached_input_price_per_million_tokens: 0.50
          output_price_per_million_tokens: 6.00
```

The account endpoint is optional. The default realtime endpoint is `wss://api.grok.com/v1/realtime`; `auth_header` can set the key header for a gateway. The service-level `realtime_auth_header` overrides the account header. Pricing values are for usage estimates; keep them aligned with the rates on your xAI account. The auxiliary-model prices above mirror the server sample and may need updating.

## AI Agent Options

| Option | Default | Description |
| --- | --- | --- |
| `realtime_model` | `grok-voice-3.0` | Realtime Grok Voice speech-to-speech model. |
| `summarize_model` | `grok-4.7` | Text model used for the agent's session summary. |
| `speech_eval_model` | `grok-4.7` | Audio model for pronunciation evaluation. Set to `none` to disable it. Using audio input with `grok-4.7` requires xAI team/account access. |
| `vision_model` | `grok-4.7`, or `summarize_model` when configured | Model for reading scanned pages and knowledge images. Set to `none` to disable image reading. |
| `default_voice` | `luna` | Voice used when the room does not set `ai_agent_features.voice`. |

### Whiteboard Images and Knowledge Images

The realtime Grok Voice session cannot receive image input. When a whiteboard snapshot includes scene-graph metadata, the agent can receive that structured scene as text instead; do not assume it can inspect a freehand image without that metadata. The separate `vision_model` reads scanned pages and approved knowledge images through xAI's REST API.

## Usage and Pricing

For Grok Voice speech-to-speech, the example rates are `$0.08` per minute (`$4.80` per hour) of connected session time and `$0.004` per text input. Unlike token-metered realtime providers, xAI does not return realtime token usage; the server measures duration locally and counts text input items. Configure both rates under the active realtime pricing key:

```yaml
pricing:
  realtime_model:
    price_per_minute: 0.08
    price_per_text_item: 0.004
```

`price_per_text_item` is a flat charge for each text input item, not a per-token rate. With these example rates, 265,061 ms of session time costs about `$0.353415`; 12 text items add `$0.048`, for a session estimate of `$0.401415` before any auxiliary model usage.

The `session` entry in `AI_AGENT_SESSION_SUMMARY` reports the count and its cost in the breakdown:

```json
{
  "prompt_tokens": 0,
  "completion_tokens": 0,
  "total_tokens": 0,
  "breakdown": {
    "audio_millis": "265061",
    "text_items": "12",
    "text_items_cost_micros": "48000"
  },
  "total_tokens_estimated_cost": 0.401415
}
```

`prompt_tokens` and `completion_tokens` can be zero while the total estimate includes duration and text-item costs. `text_items` is a count, not a token count. `text_items_cost_micros` is the total item charge in millionths of the currency unit (`48000` is `$0.048`). If no matching `price_per_text_item` is configured, the count is still reported but its cost component is `0`. If you see `text_items: "12"` with `text_items_cost_micros: "0"`, check that the rate is in the active realtime pricing block; the total then reflects duration only. For BYOK sessions, usage counts remain available while platform cost estimates are omitted. See [Summaries & Usage Artifacts](/docs/ai-agent/artifacts-and-billing#per-modality-cost-accounting).

Auxiliary summary, speech-evaluation, and image-reading requests report token usage and use their respective model pricing blocks. xAI's published Grok 4.7 rates in the server sample are `$2.00` per million input tokens (including images), `$0.50` per million cached input tokens, and `$6.00` per million output tokens. The sample does not set a separate audio-input rate for speech evaluation, so audio input uses the configured input rate unless you provide another rate.

## Related Pages

- [Server & Provider Setup](/docs/ai-agent/configuration)
- [Developer & API Guide](/docs/ai-agent/developer-guide#custom_provider-byok)
- [Summaries & Usage Artifacts](/docs/ai-agent/artifacts-and-billing)
- [Agent Capabilities & Guardrails](/docs/ai-agent/tools-and-capabilities)
