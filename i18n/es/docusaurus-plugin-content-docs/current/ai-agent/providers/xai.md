---
title: "Guía del proveedor xAI Grok Voice: agente de voz en tiempo real"
description: "Configure xAI Grok Voice para el agente de IA de plugNmeet: sesiones de voz a voz, modelos auxiliares, BYOK y precios por minuto y por entrada de texto."
keywords: [xai grok voice, agente de voz grok, voz a voz en tiempo real xai, agente de IA plugnmeet con xai, precio por entrada de texto grok voice, clave de API xai, agente de voz con IA en tiempo real]
sidebar_label: xAI Grok Voice
sidebar_position: 5
---

# Guía del proveedor xAI Grok Voice

El proveedor `xai` ejecuta el agente de IA de plugNmeet con Grok Voice. Admite la sesión de voz a voz en tiempo real y las solicitudes auxiliares del agente para resúmenes, evaluación de pronunciación y lectura de imágenes de conocimiento. **No** implementa `ai_text_chat`, transcripción, traducción, síntesis de voz ni el servicio independiente `meeting_summarizing`.

## Cuenta del proveedor y agente de IA

```yaml
insights:
  enabled: true
  providers:
    xai:
      - id: "default-xai"
        credentials:
          api_key: "YOUR_XAI_API_KEY"
        # Sustitución opcional del endpoint de pasarela o de voz en tiempo real:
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

El endpoint de la cuenta es opcional. El endpoint de voz en tiempo real predeterminado es `wss://api.grok.com/v1/realtime`; `auth_header` permite definir el encabezado de la clave para una pasarela. `realtime_auth_header` en el servicio tiene prioridad sobre el encabezado de la cuenta. Las tarifas se usan para estimar el costo: manténgalas alineadas con los precios de su cuenta de xAI. Los precios de los modelos auxiliares de este ejemplo reproducen los del servidor y puede que tenga que actualizarlos.

## Opciones del agente de IA

| Opción | Predeterminado | Descripción |
| --- | --- | --- |
| `realtime_model` | `grok-voice-3.0` | Modelo de voz a voz de Grok Voice en tiempo real. |
| `summarize_model` | `grok-4.7` | Modelo de texto que redacta el resumen de la sesión del agente. |
| `speech_eval_model` | `grok-4.7` | Modelo de audio para evaluar la pronunciación. Use `none` para desactivarlo. El uso de audio con `grok-4.7` requiere acceso de equipo o de cuenta en xAI. |
| `vision_model` | `grok-4.7`, o `summarize_model` si se configuró | Modelo que lee páginas escaneadas e imágenes de conocimiento aprobadas. Use `none` para desactivar la lectura de imágenes. |
| `default_voice` | `luna` | Voz que se usa si la sala no define `ai_agent_features.voice`. |

### Imágenes de la pizarra e imágenes de conocimiento

La sesión de Grok Voice en tiempo real no puede recibir imágenes. Si una captura de la pizarra incluye metadatos de su estructura, el agente puede recibir esa información estructurada como texto; no dé por hecho que podrá interpretar un dibujo a mano alzada sin esos metadatos. `vision_model` es un modelo aparte que lee páginas escaneadas e imágenes de conocimiento aprobadas mediante la API REST de xAI.

## Uso y precios

Para voz a voz con Grok Voice, las tarifas de ejemplo son `$0.08` por minuto (`$4.80` por hora) de conexión y `$0.004` por entrada de texto. A diferencia de los proveedores realtime que miden el uso por tokens, xAI no devuelve el uso de tokens de Grok Voice en tiempo real; el servidor mide localmente la duración y cuenta las entradas de texto. Configure ambas tarifas en la clave de precios realtime activa:

```yaml
pricing:
  realtime_model:
    price_per_minute: 0.08
    price_per_text_item: 0.004
```

`price_per_text_item` es el cargo fijo por cada entrada de texto, no una tarifa por token. Con estas tarifas de ejemplo, una sesión de 265 061 ms cuesta aproximadamente `$0.353415`; 12 entradas de texto suman `$0.048`, para un estimado de `$0.401415` antes del uso de modelos auxiliares.

La entrada `session` de `AI_AGENT_SESSION_SUMMARY` muestra el recuento y su costo en el desglose:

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

`prompt_tokens` y `completion_tokens` pueden ser cero aunque el costo total estimado incluya duración y entradas de texto. `text_items` es un recuento, no una cantidad de tokens. `text_items_cost_micros` es el costo total de esas entradas en millonésimas de la unidad monetaria (`48000` equivale a `$0.048`). Si no se configura un `price_per_text_item` aplicable, se informa el recuento, pero el componente de costo es `0`. Si ve `text_items: "12"` y `text_items_cost_micros: "0"`, compruebe que la tarifa esté en el bloque de precios realtime activo; en ese caso, el total solo refleja la duración. En sesiones BYOK se conserva el recuento de uso, pero se omiten los costos estimados para la plataforma. Consulte [Resúmenes y artefactos de uso](/docs/ai-agent/artifacts-and-billing#calculo-de-costos-por-modalidad).

Las solicitudes auxiliares de resumen, evaluación de pronunciación y lectura de imágenes informan el uso de tokens y utilizan sus respectivos bloques de precios por modelo. Las tarifas publicadas de Grok 4.7 incluidas en el ejemplo del servidor son `$2.00` por millón de tokens de entrada (incluidas las imágenes), `$0.50` por millón de tokens de entrada en caché y `$6.00` por millón de tokens de salida. El ejemplo no define una tarifa de entrada de audio aparte para la evaluación de pronunciación; por eso, el audio usa la tarifa de entrada configurada, salvo que se indique otra.

## Páginas relacionadas

- [Configuración del servidor y proveedores](/docs/ai-agent/configuration)
- [Guía para desarrolladores y API](/docs/ai-agent/developer-guide#custom_provider-byok)
- [Resúmenes y artefactos de uso](/docs/ai-agent/artifacts-and-billing)
- [Capacidades y protecciones del agente](/docs/ai-agent/tools-and-capabilities)
