---
title: "Resúmenes de sesión y artefactos de uso de Insights: esquema JSON, facturación y BYOK"
description: "Referencia completa de los 13 tipos de artefactos de Insights de plugNmeet, con el esquema JSON de AI_AGENT_SESSION_SUMMARY, AI_AGENT_USAGE y AI_AGENT_AVATAR_USAGE: contabilidad de tokens y audio por rol y modalidad, atribución a la sala principal, supresión de la facturación en sesiones con clave propia (BYOK) y minutos de avatar."
keywords: [json de resumen del agente de ia, informe de sesión de ia, tipos de artefactos de insights, facturación de uso de ia, artefacto de uso de tokens, seguimiento de costos de ia, artefactos de plugnmeet, esquema de resumen de sesión, facturación del agente de ia, facturación byok, analíticas de aprendizaje con ia, informe de ia para lms, facturacion avatar ia, uso de avatar ia]
sidebar_label: Resúmenes y artefactos de uso
sidebar_position: 11
---

# Resúmenes y artefactos de uso del agente de IA

Cada sesión del Agente de IA genera un resumen y un artefacto de uso, más la transcripción cuando se habló o se enseñó algo, y un cuarto cuando hay un avatar en tiempo real. Todos se almacenan asociados a la **sala principal**:

| Artefacto | Finalidad |
| --- | --- |
| `AI_AGENT_SESSION_SUMMARY` | Informe JSON estructurado de la sesión: qué se aprendió, qué se practicó, los resultados de los cuestionarios, la actividad en el espacio de trabajo y el contexto de continuación para la siguiente sesión. Enlaza su transcripción con `transcript_artifact_id`. |
| `AI_AGENT_TRANSCRIPT` | Registro completo de la sesión: cada turno hablado más las llamadas a herramientas didácticas, en orden. Se escribe antes del resumen, así que se conserva aunque la síntesis del resumen falle. |
| `AI_AGENT_USAGE` | Uso de tokens y de audio, desglosado por rol y modalidad, con los costos estimados. |
| `AI_AGENT_AVATAR_USAGE` | Duración y costo del video de avatar, en las sesiones que usaron un avatar en tiempo real. |

Esta página describe los tres, con los nombres de campo exactos que se utilizan en `plugnmeet_room_artifacts.proto`.

:::info En desarrollo activo
**La transcripción en vivo (STT), la traducción, la síntesis de voz (TTS), el chat de texto con IA y el resumen de reuniones son funciones estables de producción**, y sus formatos de artefacto no están sujetos a cambios. Solo el Agente de IA por voz (`ai_agent`) y la invocación de herramientas MCP por parte del agente siguen en desarrollo activo; los campos de sus artefactos y otros detalles pueden cambiar antes del lanzamiento general. La integración con un solo clic en los plugins de **Moodle, WordPress y Joomla** está prevista para cuando el agente esté terminado y publicado.
:::

## Cómo recibe los artefactos

1. La sesión finaliza y el servidor escribe los artefactos en la sala principal.
2. Su servidor recibe un webhook [`artifact_created`](/docs/others/webhooks#artifact-created) por cada artefacto.
3. Su servidor obtiene el JSON con [`/auth/artifact/fetch`](/docs/api/artifact/fetch), filtrando por `type` (`AI_AGENT_SESSION_SUMMARY`, `AI_AGENT_USAGE` o `AI_AGENT_AVATAR_USAGE`).

:::tip Use el webhook como disparador
No consulte los artefactos de forma periódica. Escuche `artifact_created`, compruebe `room_artifact.type` y obtenga después únicamente el artefacto que necesite.
:::

## Todos los tipos de artefactos de Insights

`RoomArtifactType` cubre todos los artefactos que produce la plataforma Insights. Los servicios de voz, resumen y chat de texto producen los artefactos `MEETING_*`, `SPEECH_*`, `CHAT_*` y `AI_TEXT_CHAT_*`; el Agente de IA produce los artefactos `AI_AGENT_*`.

| Nombre | Formato | Modelo de precios | Guía de la función |
| --- | --- | --- | --- |
| `MEETING_ANALYTICS` | Archivo descargable | Ninguno. Son analíticas de la plataforma, no un servicio facturado por el proveedor. | [Analíticas](/docs/others/analytics) |
| `MEETING_SUMMARY` | Archivo descargable (`text/plain`) | Ninguno. El registro facturable es `MEETING_SUMMARY_USAGE`. | [Resumen de reuniones con IA](/docs/ai-agent/meeting-summarization) |
| `MEETING_SUMMARY_USAGE` | Metadatos de uso | Uso de tokens con `estimated_cost`. | [Resumen de reuniones con IA](/docs/ai-agent/meeting-summarization) |
| `SPEECH_TRANSCRIPTION` | Archivo descargable (`text/vtt`) | Ninguno. El registro facturable es `SPEECH_TRANSCRIPTION_USAGE`. | [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) |
| `SPEECH_TRANSCRIPTION_USAGE` | Metadatos de uso | Duración (`duration_sec`, con la tarifa `price_per_hour`). | [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) |
| `SYNTHESIZED_SPEECH_USAGE` | Metadatos de uso | Número de caracteres, con la tarifa `price_per_million_characters`. | [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) |
| `CHAT_TRANSLATION_USAGE` | Metadatos de uso | Número de caracteres, con la tarifa `price_per_million_characters`. | [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) |
| `AI_TEXT_CHAT_INTERACTION_USAGE` | Metadatos de uso | Uso de tokens de `chat_model`. | [Chat de IA en la reunión](/docs/ai-agent/ai-text-chat) |
| `AI_TEXT_CHAT_SUMMARIZATION_USAGE` | Metadatos de uso | Uso de tokens de `summarize_model`. | [Chat de IA en la reunión](/docs/ai-agent/ai-text-chat) |
| `AI_AGENT_USAGE` | Metadatos de uso | Uso de tokens y de audio, por rol y modalidad. | Esta página |
| `AI_AGENT_SESSION_SUMMARY` | Archivo descargable (JSON) | Ninguno. El registro facturable es `AI_AGENT_USAGE`. | Esta página |
| `AI_AGENT_TRANSCRIPT` | Archivo descargable | Ninguno. El registro facturable es `AI_AGENT_USAGE`. | [Guía para desarrolladores y API](/docs/ai-agent/developer-guide) |
| `AI_AGENT_AVATAR_USAGE` | Metadatos de uso | Duración (`duration_sec`, con la tarifa `avatar_model.price_per_minute`). | Esta página |

En toda la tabla se aplican dos reglas:

- **Artefactos de archivo** (`MEETING_ANALYTICS`, `MEETING_SUMMARY`, `SPEECH_TRANSCRIPTION`, `AI_AGENT_SESSION_SUMMARY`, `AI_AGENT_TRANSCRIPT`): su backend necesita un token de descarga de [`/auth/artifact/getDownloadToken`](/docs/api/artifact/download) antes de poder leerlos.
- **Artefactos de uso** (`*_USAGE`, `AI_AGENT_USAGE`, `AI_AGENT_AVATAR_USAGE`): llevan sus cifras en `room_artifact.metadata` y no tienen archivo que descargar. Su `reference_artifact_id` apunta al archivo que facturan, cuando existe.

El uso que se produce en una sala para grupos pequeños se atribuye a la sala principal en todos los tipos. La misma lista de tipos aparece en la [referencia de webhooks](/docs/others/webhooks#artifact-created).

## `AI_AGENT_SESSION_SUMMARY`

El archivo de resumen es JSON y se genera con los nombres de campo del proto (snake_case). Las cadenas vacías, las listas vacías y los valores cero también aparecen, así que todos los campos están siempre presentes. Los campos opcionales se omiten cuando no están definidos.

### Campos de nivel superior

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `summary_source` | string | `llm` cuando un modelo de texto ha refinado el resumen. `local_fallback` cuando el resumen se ha construido solo a partir de la telemetría de la sesión. |
| `generated_at` | string | Marca de tiempo ISO-8601 del momento en que se creó el resumen. |
| `user_info` | object | El alumno o visitante de esta sesión. Siempre presente. Consulte [`user_info`](#user_info). |
| `session` | object | Datos de la sesión: horas, duración, motivo de finalización, tema y recuentos. |
| `evaluation` | object | Valoración del dominio y de la participación. |
| `quiz_evaluation` | object | Resultados de cuestionarios y encuestas. |
| `progress_log` | array | Estado de cada concepto a lo largo de la sesión. |
| `workspace_activity` | object | Qué herramientas y espacios de trabajo se han utilizado. |
| `continuation` | object | Contexto y enfoque para la siguiente sesión. |
| `narrative_summary` | string | Un párrafo breve y legible para docentes, comerciales o notas del CRM. |
| `transcript_artifact_id` | string | Identificador del artefacto `AI_AGENT_TRANSCRIPT` correspondiente. Aparece cuando se escribió una transcripción. |
| `usage` | map | Uso de tokens por rol: `session`, `delegation`, `summary`, `speech_eval` y `vision`. Consulte [Uso por rol](#uso-por-rol). |
| `avatar_usage` | object | Duración y costo del video de avatar. Solo aparece cuando la sesión usó un avatar en tiempo real. |
| `speech_evaluation` | object | Ficha de pronunciación y habla. Solo aparece cuando se ejecutó `evaluate_speech`. Consulte [`speech_evaluation`](#speech_evaluation). |

:::note Versión del esquema
El resumen no incluye un campo `schema_version`. Detecte los cambios por los nombres de campo de la tabla anterior y por el `metadata` del registro del artefacto.
:::

### `user_info`

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `user_id` | string | Identificador interno del participante utilizado en la sesión. |
| `name` | string | Nombre visible, si se conoce. Opcional. |
| `ex_user_id` | string | Identificador de usuario de su sistema, enviado al unirse el participante. Utilícelo para asociar registros. Opcional. |
| `extra_data` | string | Metadatos personalizados del participante, como cadena de objeto JSON. Opcional. |

### `session`

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `room_id` | string | Identificador de la sala principal. |
| `room_sid` | string | El SID de LiveKit de la sala principal. |
| `session_id` | string | Identificador único de esta sesión de IA. |
| `agent_display_name` | string | Nombre que utilizó el agente, por ejemplo `Math Tutor`. |
| `topic` | string | El tema configurado. |
| `allowed_subtopics` | string[] | Los subtemas configurados. |
| `started_at` | string (int64) | Hora de inicio, en milisegundos Unix. Protobuf codifica los enteros de 64 bits como cadenas JSON. |
| `ended_at` | string (int64) | Hora de finalización, en milisegundos Unix. |
| `duration_seconds` | string (int64) | Duración de la sesión en segundos. |
| `end_reason` | string | Motivo por el que terminó la sesión, como `host_stopped`, `empty_room` o `budget`. |
| `off_topic_redirects_count` | number | Recuento acumulado de redirecciones por salirse del tema durante la sesión. |
| `turns_count` | number | Número de turnos de conversación. |

### `evaluation`

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `overall_score` | number | Puntuación global de la sesión, según la establezca el paso de evaluación. |
| `mastery_level` | string | Descriptor breve, como `developing`, `proficient` o `mastered`. |
| `participation_level` | string | Descriptor breve de la intensidad con la que participó la persona. |
| `concepts_mastered` | string[] | Conceptos que la persona ha demostrado dominar. |
| `concepts_practiced` | string[] | Conceptos trabajados pero aún no consolidados. |
| `struggled_with` | string[] | Conceptos que resultaron difíciles a la persona. |
| `vocabulary_or_key_terms` | string[] | Términos clave o vocabulario utilizado en la sesión. |
| `rubric_notes` | string | Explicación de cómo se llegó a la evaluación. |

Los valores de `mastery_level` y `participation_level` son texto libre generado por el paso de resumen. Cree los filtros a partir de `overall_score` y de los arreglos de conceptos, no de las etiquetas exactas.

### `quiz_evaluation`

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `total_quizzes` | number | Número de cuestionarios o encuestas con respuestas correctas en la sesión. |
| `total_responses` | number | Número de respuestas enviadas. |
| `correct_responses` | number | Número de respuestas correctas. |
| `accuracy_percent` | number | `correct_responses / total_responses` expresado en porcentaje. |
| `questions` | array | Una entrada por pregunta. |

Cada entrada de `questions` contiene:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `poll_id` | string | Identificador de la encuesta o del cuestionario. |
| `question` | string | El texto de la pregunta. |
| `correct_option` | string | El texto de la respuesta correcta. |
| `total_votes` | string (uint64) | Total de votos recibidos. |
| `correct_votes` | string (uint64) | Votos emitidos para la respuesta correcta. |
| `passed` | boolean | Si la pregunta cumplió la regla de aprobado del cuestionario. |

### `progress_log`

Cada entrada describe un concepto:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `concept` | string | Nombre del concepto. |
| `status` | string | Estado al finalizar la sesión, como `practiced` o `mastered`. |
| `notes` | string | Nota opcional sobre el concepto. |

### `workspace_activity`

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `tools_used` | map&lt;string, number&gt; | Número de veces que se llamó a cada herramienta, por ejemplo `whiteboard_draw_diagram: 3`. |
| `whiteboard_used` | boolean | Si se utilizó la pizarra. |
| `notepad_used` | boolean | Si se utilizó el bloc de notas compartido. |

### `continuation`

La memoria operativa de la sesión: qué se trató, qué se hizo de verdad, dónde se detuvo y qué debe hacer primero la siguiente sesión. Cada campo se deriva de la telemetría (herramientas usadas, cuestionarios, progreso, veredictos del examinador, último turno hablado); el modelo puede pulir la redacción, pero mantiene los hechos. Las listas y cadenas vacías se omiten.

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `what_was_covered` | string[] | Conceptos y preguntas trabajados (dominados + practicados + difíciles + progreso + preguntas de quiz). |
| `completed_activities` | array | Actividades realmente ejecutadas. Ver abajo. Nada se inventa: una actividad existe solo si hay señal de ella. |
| `last_completed_activity` | string | Etiqueta de la última actividad completada, p. ej. `Quiz (quiz) — 1 de 1 correctas`. |
| `active_activity_at_stop` | string | En qué trabajaba el agente al terminar la sesión. |
| `exact_stopping_point` | string | El último turno hablado, p. ej. `The participant last said: "..."`. El punto de reanudación más exacto. |
| `open_questions_or_loops` | string[] | Lo que quedó abierto: conceptos flojos, quizzes no superados, sonidos con 2+ repeticiones. |
| `unfinished_subtopics` | string[] | Subtemas permitidos aún no dominados. |
| `next_session_focus` | string | Lo primero que debe trabajar la siguiente sesión. |
| `recommended_warm_up` | string | Apertura breve para retomar el ejercicio detenido. |
| `next_concrete_action` | string | La primera acción exacta al retomar (reenseñar con ejemplo, corregir un error, recordar la última actividad). Nunca un genérico «material nuevo». |
| `next_step_success_criteria` | string[] | Cuándo cuenta como superada la reanudación (explica con sus palabras, completa la primera actividad, resuelve una tarea nueva sin ayuda). |
| `next_session_plan` | array | Primeros pasos ordenados de la sesión retomada. Ver abajo. Se omite sin señal de reanudación. |
| `previous_session_context_prompt` | string | Resumen listo para el siguiente agente. Páselo —o el objeto `continuation` entero— como `user_metadata.previous_session_context` en [`/auth/room/join`](/docs/api/room/join#metadatos-del-usuario). Ver [Continuidad entre sesiones](/docs/ai-agent/developer-guide#flujo-de-continuidad-entre-sesiones). |

Cada entrada de `completed_activities[]` contiene:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `title` | string | Etiqueta, p. ej. `Whiteboard explanation`, `Quiz question`, `Pronunciation practice`. |
| `surface` | string | `whiteboard`, `notepad`, `quiz`, `voice` o `chat`. |
| `what_agent_did` | string | Qué hizo el agente, con recuentos. |
| `what_participant_did` | string | Qué hizo el participante, p. ej. `2 respuestas enviadas`. |
| `outcome` | string | Resultado, p. ej. `1 de 2 correctas`, `puntuación media 78/100 (good)`. |

Cada entrada de `next_session_plan[]` contiene:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `order` | number | Orden del paso, desde 1. |
| `objective` | string | Qué corrige o enseña el paso. |
| `activity` | string | Cómo ejecutarlo (ejemplo + práctica guiada). |
| `success_criteria` | string | Cuándo cuenta como logrado. |

### `speech_evaluation`

Se omite cuando `evaluate_speech` no se ejecutó. Cuando está presente, resume todos los veredictos del examinador de la sesión:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `total_evaluations` | number | Cuántas intervenciones evaluó el examinador. |
| `average_pronunciation_score` | number | Puntuación media, de `0` a `100`. |
| `overall_verdict` | string | Etiqueta global, como `excellent`, `good` o `needs_practice`. |
| `languages` | string[] | Idiomas evaluados, por ejemplo `["en-US", "es-ES"]`. |
| `verdict_counts` | map&lt;string, number&gt; | Recuento por etiqueta de veredicto. |
| `recurring_issues` | array | Problemas de pronunciación más repetidos, hasta 10, ordenados por `occurrences`. |
| `participants` | array | Resumen por alumno en sesiones de grupo. |
| `attempts` | array | Una entrada por intervención evaluada, en orden de sesión. |

Cada entrada de `recurring_issues` contiene `segment`, `heard`, `expected`, `tip` y `occurrences`. Cada entrada de `participants` contiene `user_id`, `name` opcional, `evaluations_count`, `average_pronunciation_score` y `overall_verdict`. Cada entrada de `attempts` contiene `user_id`, `name` opcional, `language`, `expected_text`, `phonetic_heard`, `intended_text`, `pronunciation_score`, `verdict`, `pronunciation_issues[]` y `grammar_issues[]`.

Estas puntuaciones también alimentan `evaluation`: una sesión solo de pronunciación sin cuestionario ni progreso usa la media del examinador como `overall_score`, los segmentos repetidos (2 o más veces) se añaden a `struggled_with` como `Pronunciation: <segment>` y `rubric_notes` añade `N speech evaluations averaged S/100 (verdict)`.

### Uso por rol

El mapa `usage` tiene una entrada por rol:

| Clave | Qué abarca |
| --- | --- |
| `session` | El modelo de voz en tiempo real: la conversación en directo, incluido el audio. |
| `delegation` | El modelo de texto que gestiona las llamadas a herramientas y los turnos delegados. Presente en los proveedores que usan un modelo de delegación independiente. |
| `summary` | El modelo de texto que redactó el resumen al finalizar la sesión, incluidos los resúmenes de conocimiento previos a la sesión. |
| `speech_eval` | El examinador de pronunciación de `evaluate_speech`. Con tarifa por tokens en Google, OpenAI y xAI, y por duración en Azure (`speech_eval_audio_millis`). |
| `vision` | Lectura de imágenes de páginas escaneadas e imágenes de conocimiento. Si no hay precio de `vision_model`, se aplica la tarifa de `summarize_model`. |

Cada entrada usa la estructura del objeto de uso de tokens descrita en la sección siguiente. En la sesión realtime de xAI, los recuentos de tokens pueden ser cero aunque el costo total estimado incluya los cargos por minuto y por entrada de texto.

El objeto opcional `avatar_usage` es un uso por duración, no un rol de tokens:

```json
"avatar_usage": {
  "duration_sec": 1180,
  "breakdown": {
    "avatar_millis": "1180000"
  },
  "duration_sec_estimated_cost": 1.97
}
```

## Resumen de ejemplo

El ejemplo siguiente es un resumen realista de una sesión de estudio de 20 minutos. Los valores son ilustrativos.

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
    "what_was_covered": ["greetings", "ordering with 'quisiera'", "travel vocabulary"],
    "completed_activities": [
      { "title": "Whiteboard explanation", "surface": "whiteboard", "what_agent_did": "explained the material on the shared whiteboard (5 calls)", "outcome": "the worked example stayed available on the board" },
      { "title": "Which phrase politely asks for the bill?", "surface": "quiz", "what_agent_did": "ran a quiz question on the material", "what_participant_did": "1 answers submitted", "outcome": "1 of 1 answers correct" }
    ],
    "last_completed_activity": "Which phrase politely asks for the bill? (quiz) — 1 of 1 answers correct",
    "exact_stopping_point": "The participant last said: \"Quiero que tú vengas conmigo, ¿correcto?\"",
    "open_questions_or_loops": ["Still shaky: subjunctive after 'quiero que'"],
    "unfinished_subtopics": ["travel vocabulary"],
    "next_session_focus": "Revisit \"subjunctive after 'quiero que'\" before moving on.",
    "next_concrete_action": "Correct the misconception about \"subjunctive after 'quiero que'\" with one counter-example, then have the participant explain it back.",
    "previous_session_context_prompt": "In the previous session the topic was \"Everyday Spanish conversation\".\nExact stopping point: The participant last said: \"Quiero que tú vengas conmigo, ¿correcto?\"\nNext session focus: Revisit \"subjunctive after 'quiero que'\" before moving on."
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
      { "segment": "quisiera", "heard": "kisiera", "expected": "kisjera", "tip": "Suavice la 's' ante la 'i'.", "occurrences": 2 }
    ],
    "participants": [],
    "attempts": []
  }
}
```

En el JSON, los valores del desglose son cadenas porque protobuf codifica `int64` de ese modo. Conviértalos a enteros en su código.

:::caution Nombres de campo en el ejemplo
El ejemplo utiliza los nombres de campo que se enumeran en esta página. Algunos campos, como las claves de `breakdown` dentro de `usage`, pueden variar según el proveedor. Lea los valores que necesite e ignore las claves que no reconozca.
:::

## `AI_AGENT_TRANSCRIPT`

El archivo de transcripción es JSON con los nombres de campo del proto. Se escribe **antes** de la síntesis del resumen con el modelo, así que un tiempo de espera nunca pierde el registro. El resumen enlaza con `transcript_artifact_id` y el artefacto de resumen apunta de vuelta con `reference_artifact_id`.

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `generated_at` | string | Marca ISO-8601 de cuando se escribió la transcripción. |
| `summary_artifact_id` | string | Identificador del `AI_AGENT_SESSION_SUMMARY` correspondiente. Opcional. |
| `user_info` | object | El alumno de la sesión 1 a 1. Siempre presente. Igual que `user_info` del resumen. |
| `session` | object | Mismos datos de sesión que el resumen. |
| `is_truncated` | boolean | `true` cuando el registro alcanzó su tope de 2000 líneas; guarda entonces la parte más reciente, no toda. |
| `entries` | array | Una entrada por línea, en orden. Las transcripciones vacías no se escriben. |

Cada elemento de `entries[]` contiene:

| Campo | Tipo JSON | Descripción |
| --- | --- | --- |
| `sequence` | number | Número de línea, desde 1. |
| `timestamp` | string (int64) | Hora de la línea, en milisegundos Unix. |
| `role` | string | `participant` (voz del alumno), `agent` (voz del agente) o `tool` (llamada didáctica). |
| `text` | string | Texto hablado (hasta 4000 caracteres por línea). Vacío en líneas `tool`. |
| `tool_name` | string | Solo en líneas `tool`, p. ej. `whiteboard_write_content`, `create_quiz`, `evaluate_speech`, `ext_<su_tool>`. |

Solo se registran herramientas didácticas (`whiteboard_*`, `notepad_*`, `create_quiz`, `create_poll`, `record_learning_progress`, `evaluate_speech`, `fetch_external_knowledge`, `send_ai_chat_message`, más `ext_*` de MCP). Las ruidosas (`manage_user_wait_clock`, `whiteboard_laser_point`, capturas, info de sala, resultados) y los argumentos o salidas nunca se guardan: la entrada lleva solo el nombre. Las notas de contexto no forman parte de la transcripción.

## `AI_AGENT_USAGE`

El artefacto de uso se almacena como `RoomArtifactMetadata` con una carga `token_usage`. Sus campos de metadatos son:

| Campo de metadatos | Descripción |
| --- | --- |
| `token_usage.prompt_tokens` | Total de tokens de entrada de todos los roles. |
| `token_usage.completion_tokens` | Total de tokens de salida de todos los roles. |
| `token_usage.total_tokens` | Tokens de entrada más tokens de salida. |
| `token_usage.breakdown` | Recuentos por rol y por modalidad, descritos a continuación. |
| `token_usage.prompt_tokens_estimated_cost` | Costo estimado de la entrada. Opcional. Se omite en las sesiones BYOK. |
| `token_usage.completion_tokens_estimated_cost` | Costo estimado de la salida. Opcional. Se omite en las sesiones BYOK. |
| `token_usage.total_tokens_estimated_cost` | Costo total estimado. Opcional. Se omite en las sesiones BYOK. |
| `reference_artifact_id` | Identificador del artefacto `AI_AGENT_SESSION_SUMMARY` correspondiente. Úselo para vincular ambos. |
| `user_info` | La misma identidad de alumno que en el resumen. Se incluye cuando el resumen la contiene. |
| `occurred_in_breakout_room` | `true` cuando la sesión se ejecutó en una sala de grupo. |
| `source_room_table_id` | Identificador de la tabla de la base de datos de la sala en la que se ejecutó la sesión. |

### Claves del desglose

El mapa `breakdown` utiliza un prefijo por rol: `session_`, `delegation_`, `summary_`, `speech_eval_` o `vision_`. Por ejemplo, `session_prompt_tokens` y `delegation_prompt_tokens`.

Cada rol puede informar de estas claves cuando el valor es mayor que cero:

| Sufijo de clave | Significado |
| --- | --- |
| `_prompt_tokens` | Tokens de entrada. |
| `_completion_tokens` | Tokens de salida. |
| `_cached_prompt_tokens` | Tokens de entrada servidos desde la caché. |
| `_cache_write_prompt_tokens` | Tokens de entrada escritos en la caché. |
| `_text_prompt_tokens` | Tokens de entrada de texto. |
| `_audio_prompt_tokens` | Tokens de entrada de audio. |
| `_image_prompt_tokens` | Tokens de entrada de imagen. |
| `_cached_text_prompt_tokens`, `_cached_audio_prompt_tokens`, `_cached_image_prompt_tokens` | Entrada en caché, por modalidad. |
| `_cache_write_text_prompt_tokens`, `_cache_write_audio_prompt_tokens`, `_cache_write_image_prompt_tokens` | Escrituras en caché, por modalidad. |
| `_text_completion_tokens` | Tokens de salida de texto. |
| `_audio_completion_tokens` | Tokens de salida de audio. |
| `_thinking_completion_tokens` | Tokens de salida de razonamiento, cuando el modelo los informa. |

Claves de toda la sesión:

| Clave | Significado |
| --- | --- |
| `audio_millis` | Duración del habla o de la conexión, en milisegundos; se usa en las sesiones con precio por audio o por minuto. |
| `text_items` | Cantidad de entradas de texto contabilizadas por xAI Grok Voice. Es un recuento, no una cantidad de tokens. |
| `text_items_cost_micros` | Cargo total por las entradas de texto de xAI, en millonésimas de la unidad monetaria. Por ejemplo, `48000` equivale a `$0.048`. |
| `summary_prompt_tokens` | Tokens de entrada empleados en redactar el resumen. |
| `summary_completion_tokens` | Tokens de salida empleados en redactar el resumen. |
| `speech_eval_audio_millis` | Duración de audio evaluada por un examinador con precio por duración (Azure Pronunciation Assessment). |
| `vision_prompt_tokens` | Tokens de entrada de lectura de imágenes, con tarifa de `vision_model` (o de `summarize_model`). |
| `vision_completion_tokens` | Tokens de salida de lectura de imágenes, con la misma tarifa. |
| `custom_provider_<provider>` | Se establece en `1` en las sesiones BYOK. Por ejemplo, `custom_provider_xai`. |

### Cálculo de costos por modalidad

Los costos se estiman a partir de la tabla `pricing` del archivo `config.yaml` de su servidor. Cada modalidad tiene su propia tarifa:

- **La entrada y la salida de texto** usan las tarifas de texto.
- **La entrada y la salida de audio** usan las tarifas de audio, que suelen ser más altas.
- **La entrada de imagen** usa la tarifa de imagen.
- **La entrada en caché** usa la tarifa de caché cuando está definida. Si no hay tarifa de caché, los tokens en caché se facturan como entrada no cacheada.
- **Las escrituras en caché** usan la tarifa de escritura en caché cuando está definida.
- **El habla en directo con precio por minuto** (OpenAI Live y xAI Grok Voice) se estima a partir de `audio_millis` y de la tarifa `price_per_minute`.
- **Las entradas de texto de xAI** se cobran aparte de los tokens y de la duración. Defina `ai_agent.pricing.realtime_model.price_per_text_item`; el importe por entrada se suma en `text_items_cost_micros` y en el total de la sesión. Si no se configura una tarifa aplicable, se conserva el recuento, pero el costo de las entradas es cero.
- **El examinador de pronunciación** (`speech_eval`) usa tarifas por tokens de Google, OpenAI y xAI (`speech_eval_model`) y por duración en Azure (`price_per_minute` / `price_per_hour` desde `speech_eval_audio_millis`).
- **La lectura de imágenes** (`vision`) usa la tarifa de `vision_model` y, si no hay precio de visión, la de `summarize_model`.

La estimación es una ayuda contable. No sustituye a la factura de su proveedor. Mantenga los valores de `pricing` alineados con su contrato con el proveedor.

### Atribución a la sala principal

Ambos artefactos se almacenan en la **sala principal**, incluso cuando la sesión se ejecutó en una sala de grupo 1 a 1. Utilice estos campos para distinguirlos:

- `occurred_in_breakout_room: true` identifica una sesión que se ejecutó en una sala de grupo.
- `source_room_table_id` identifica la sala en la que se prestó la sesión.
- `reference_artifact_id` vincula el uso con su resumen.

Por ejemplo, un centro educativo puede agrupar el uso por clase con el identificador de la sala principal y, además, ver qué sesiones se ejecutaron en salas de grupo por alumno.

### Supresión de la facturación con BYOK

Cuando una sala utiliza su propio proveedor mediante `custom_provider` (BYOK), el servidor considera la sesión **fuera de la facturación de la plataforma**:

- Los tres campos `*_estimated_cost` **no se incluyen** en el artefacto de uso.
- El desglose incluye `custom_provider_<provider>: 1`. Su código de facturación o de webhook puede leer este indicador para omitir los cargos de la plataforma.
- Se conservan los recuentos de uso, incluido `text_items` de xAI. Las sesiones BYOK no incluyen estimaciones de costo para la plataforma; en ellas, `text_items_cost_micros` vale `0`.

Utilice este indicador en su lógica de facturación:

```js
const usage = artifact.metadata.token_usage;
const isBYOK = Object.keys(usage.breakdown || {}).some(k => k.startsWith('custom_provider_'));

if (!isBYOK) {
  // Charge the platform cost for this room, using usage.total_tokens_estimated_cost
}
```

## `AI_AGENT_AVATAR_USAGE`

Solo se escribe en las sesiones que usaron un avatar en tiempo real. La carga es un `duration_usage`, porque el avatar se factura por minuto de video generado y no por token. Es un artefacto aparte para que el costo del avatar nunca se mezcle con los totales de tokens.

| Campo de metadatos | Descripción |
| --- | --- |
| `duration_usage.duration_sec` | Duración del video de avatar en segundos. Redondeada a la baja, con un mínimo de `1` para una sesión iniciada. |
| `duration_usage.breakdown` | `avatar_millis` contiene la duración exacta. |
| `duration_usage.duration_sec_estimated_cost` | Costo estimado. Opcional. Se omite en los avatares BYOK. |
| `reference_artifact_id` | Identificador del artefacto `AI_AGENT_SESSION_SUMMARY` correspondiente. |
| `user_info`, `occurred_in_breakout_room`, `source_room_table_id` | El mismo significado que en `AI_AGENT_USAGE`. |

Los precios provienen del bloque `pricing` de `ai_agent`. Un bloque con el nombre del proveedor, como `simli`, `tavus` o `heygen`, tiene prioridad sobre el bloque genérico `avatar_model`:

```yaml
pricing:
  avatar_model:
    price_per_minute: 0.10
```

**Avatares BYOK.** Cuando la sala aportó su propia clave de avatar, la duración se registra igual pero no se calcula ningún precio: el campo `*_estimated_cost` se omite y el desglose incluye `custom_avatar_provider_<provider>: 1`, por ejemplo `custom_avatar_provider_beyond_presence`.

La duración del avatar se acumula entre reinicios dentro de la misma sala, así que `max_avatar_minutes` no se restablece al detener y volver a iniciar el agente. Una sala sin avatar no genera ningún artefacto `AI_AGENT_AVATAR_USAGE`.

## Uso de los artefactos en sus sistemas

| Objetivo | Campos que debe utilizar |
| --- | --- |
| Mostrar un informe del alumno a un docente | `evaluation`, `quiz_evaluation`, `continuation`, `narrative_summary` |
| Mostrar la pronunciación | `speech_evaluation` con puntuación, `recurring_issues` y consejos por `attempts` |
| Alimentar un CRM | `user_info.ex_user_id`, `session.duration_seconds`, `quiz_evaluation.accuracy_percent`, `narrative_summary` |
| Continuar la siguiente sesión | `continuation` (objeto entero) o `continuation.previous_session_context_prompt` |
| Auditar lo ocurrido | `AI_AGENT_TRANSCRIPT` `entries` (`sequence`, `role`, `text`, `tool_name`) |
| Hacer seguimiento del costo de la plataforma | `AI_AGENT_USAGE`, `total_tokens_estimated_cost` y la ausencia de `custom_provider_*` |
| Hacer seguimiento del examinador y la visión | Rol `speech_eval` (`speech_eval_audio_millis` en Azure) y rol `vision` |
| Hacer seguimiento del costo del avatar | `AI_AGENT_AVATAR_USAGE`, `duration_sec_estimated_cost` y la ausencia de `custom_avatar_provider_*` |
| Saber qué herramientas se utilizaron | `workspace_activity.tools_used` |

Para conocer el flujo de continuidad, consulte [Continuidad entre sesiones](/docs/ai-agent/developer-guide#flujo-de-continuidad-entre-sesiones). Para configurar los precios, consulte [Tablas de precios](/docs/ai-agent/configuration#tablas-de-precios).

## Notas sobre privacidad

- El resumen contiene información de alumnos y visitantes, además de respuestas de cuestionarios. Trátelo como datos personales conforme a su política de privacidad.
- El resumen es una evaluación; el registro literal es `AI_AGENT_TRANSCRIPT`. Obtenga `AI_AGENT_TRANSCRIPT` cuando necesite el diálogo.
- Su servidor decide durante cuánto tiempo se conservan los artefactos.

Consulte el [Resumen de seguridad](/docs/security-overview#85-artefactos-del-servicio-de-ia) para saber cómo se almacenan y se conservan los artefactos del servicio de IA.

## Páginas relacionadas

- [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation)
- [Resumen de reuniones con IA](/docs/ai-agent/meeting-summarization)
- [Chat de IA en la reunión](/docs/ai-agent/ai-text-chat)
- [Guía para desarrolladores y API](/docs/ai-agent/developer-guide)
- [Configuración del servidor y proveedores](/docs/ai-agent/configuration)
- [Webhooks](/docs/others/webhooks)
- [API para obtener artefactos](/docs/api/artifact/fetch)
