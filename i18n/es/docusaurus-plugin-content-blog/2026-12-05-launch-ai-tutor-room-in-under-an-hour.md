---
title: "Ponga su sala de tutor con IA en marcha en menos de una hora"
slug: launch-ai-tutor-room-in-under-an-hour
authors: [simon]
tags: [ia, tutor-de-ia, agente-de-ia, aula-virtual, tutorial, como-hacer, autoalojado, moodle, wordpress, joomla, pizarra]
description: "Lance una sala de tutor con IA autoalojada en menos de una hora: tutor de voz 1 a 1 en pizarra, con su material de estudio, cuestionarios e informe de dominio. Moodle, WordPress, Joomla o API."
keywords: ["sala de tutor con ia en menos de una hora", "crear app de tutor con ia", "tutorial de sala de tutor con ia", "tutor con ia autoalojado", "configurar sala de agente de ia", "tutor de voz con ia en pizarra", "tutor con ia para moodle", "tutor con ia para wordpress", "tutor con ia para joomla"]
image: /img/ai-agent/whitebaord_with_shared_notepad.png
date: 2026-12-05
---

Ya imparte clases en vivo con plugNmeet. El siguiente paso lleva menos de una hora: ofrezca a cada estudiante un tutor privado de voz 1 a 1 que enseña en la pizarra, escribe en el bloc compartido, crea cuestionarios y le deja un informe de dominio.

Sin equipo de ML. Sin entrenar modelos. Usted aporta las páginas de la lección, plugNmeet pone el tutor.

<!--truncate-->

![Tutor de IA enseñando desde su material de estudio en la pizarra compartida](/img/ai-agent/whitebaord_with_shared_notepad.png)

## Qué pone en marcha

- **Tutor de voz 1 a 1** que habla, hace pausas y deja interrumpir.
- **Pizarra + bloc:** dibuja pasos, escribe puntos clave, crea encuestas y cuestionarios con comentarios inmediatos.
- **Solo su material:** PDF, Word, PowerPoint o páginas que adjunte. Nada más.
- **Informe de dominio tras cada sesión:** qué dominó, notas de cuestionarios y qué repasar.

Solo ve la pizarra y el bloc. No mira la cámara. Detalles: [descripción general del Agente de IA](/docs/ai-agent/overview).

```mermaid
flowchart LR
  A["Prepare el servidor y las claves"] --> B["Elija un modo de sala"]
  B --> C["Adjunte solo la parte de la lección"]
  C --> D["Inicie la sesión del tutor"]
  D --> E["Lea el informe de dominio"]
  E -.->|"¿Respuestas genéricas? Recorte la parte"| C
```

## Antes de empezar (5 minutos)

1. Servidor plugNmeet con IA de Insights activada (IA alojada o sus propias claves).
2. Una parte de la lección: 2-3 páginas, no todo el libro.
3. Plugin de Moodle, WordPress o Joomla **o** acceso por API.

> Nota beta: el Agente de IA está en beta, pero funciona. La interfaz del plugin puede cambiar antes del lanzamiento.

## Paso 1: elija el modo de sala (15 minutos)

Misma pantalla, 2 opciones:

- **Videoconferencia en vivo:** clase normal. Marque **Ejecutar agente de IA en esta sala** para añadir el tutor como cotutor.
- **Agente de IA autónomo (1 a 1):** la sala *es* el tutor. Cada estudiante recibe una sesión privada al entrar.
  - **Sesión abierta para cada usuario:** cualquiera con el enlace, sala de estudio 24/7.
  - **Sesión controlada para usuarios seleccionados:** solo los 1-32 usuarios que elija. Ideal para un grupo de clase.

Rutas por plugin:

- Moodle: **Modo de actividad** → **Videoconferencia en vivo (estándar)** o **Tutor autónomo de IA** — [Tutor con IA en Moodle](/docs/user-guide/moodle-integration)
- WordPress: interruptor **Modo de sala** arriba del formulario — [Salas con agente de IA en WordPress](/docs/user-guide/wordPress-integration)
- Joomla: **Modo de sala** por sala — [Salas con agente de IA en Joomla](/docs/user-guide/joomla-integration)

API: cree la sala con `ai_agent_features`, elija `NORMAL_ROOM`, `CONTROLLED_USERS` o `OPEN_PER_USER`. Vea la [guía para desarrolladores](/docs/ai-agent/developer-guide).

Las salas de agente activan pizarra, bloc, encuestas y desactivan E2EE — el tutor lo necesita para enseñar.

## Paso 2: enséñele su lección (20 minutos)

Adjunte solo lo que cubre esta clase. Los archivos extra cuestan tokens y distraen al agente.

- **Archivos + URL de conocimiento:** hasta 20 fuentes en total, 10 MB cada una, primeras 25 páginas por documento.
- **Tema (menos de 200 caracteres):** `Fracciones capítulo 5, páginas 1-3`
- **Instrucciones:** un párrafo, con palabras simples. Ejemplo:

```text
Eres un tutor paciente de matemáticas de 3.º de ESO. Enseña solo las páginas 1-3 de fracciones.
Trabaja un paso cada vez en la pizarra. Pide al estudiante que anticipe el siguiente paso.
Crea un cuestionario de 1 pregunta cada dos ejemplos. No salgas de este capítulo.
```

- **Voz:** elija idioma hablado, idioma de respuesta y velocidad (0.5-2.0, empiece con 0.9 para principiantes).
- Opcional: 2-3 hitos, p. ej. `calentamiento, ejemplo guiado, el estudiante resuelve solo, cuestionario final`. Vea la [guía de educación](/docs/ai-agent/educator-guide).

Para practicar idiomas, el tutor puede puntuar la pronunciación con `evaluate_speech` y guardar una tarjeta de sesión. Sin configuración extra.

![Agente de IA en cámara como avatar de video, presentando en la pizarra](/img/ai-agent/ai-agent-product-demo.jpeg)

## Paso 3: lance y lea el informe (10 minutos)

1. Abra el enlace de la sala. El botón dice **Iniciar sesión de IA**. La sesión empieza al entrar, sin esperar al moderador.
2. Pruebe usted una clase de 5 minutos. Interrumpa una vez, responda un cuestionario.
3. Abra el informe de dominio:
   - Plugins: pestaña **Artefactos** de la sala → resumen de sesión (narrativa, evaluación, registro de progreso, próximos pasos).
   - API: artefacto `AI_AGENT_SESSION_SUMMARY` + `AI_AGENT_USAGE` para tokens y costo. Vea [Resúmenes y uso](/docs/ai-agent/artifacts-and-billing).

Si las respuestas suenan genéricas, su parte es demasiado grande. Recorte páginas, precise el tema e inténtelo de nuevo.

## El costo en un párrafo

Paga tokens de proveedor por sesión, por sala. Adjunte menos páginas y mantenga sesiones cortas. Traiga sus propias claves (BYOK) para pagar directo al proveedor — entonces el uso muestra tokens sin costo estimado. El video de avatar, si lo activa, se factura por minuto aparte.

## Pruébelo esta semana

Elija un tema difícil, adjunte sus 3 páginas, abra una sala autónoma y envíela a 5 estudiantes. Compare sus informes el viernes. Esa es toda la prueba piloto.

Empiece con la [descripción general del Agente de IA](/docs/ai-agent/overview), luego [por qué unas páginas concretas superan a todo el libro](/blog/ai-agent-study-material-focused-sources) y [cómo construir su app de video en menos de una hora](/blog/build-video-conferencing-app-in-under-an-hour).
