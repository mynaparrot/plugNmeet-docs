---
title: "Cree un agente de demostración de producto con IA para SaaS, disponible 24/7"
slug: ai-product-demo-agent-for-saas-sales
authors: [bob]
tags: [agente-de-ia, demostración-de-producto, saas, ventas, incorporación-de-clientes, autoalojado, wordpress, joomla]
description: "Cree un agente de demostración de producto con IA disponible 24/7: permita que los clientes potenciales exploren diapositivas, hagan preguntas fundamentadas, respondan encuestas de calificación y entreguen el resumen de la sesión a su CRM mediante un webhook."
keywords: ["agente de demostración de producto con IA", "demo de ventas con IA", "demo de producto SaaS 24/7", "agente de ventas con IA", "asistente de incorporación de clientes con IA", "calificación de clientes potenciales con IA", "demo interactiva de SaaS", "demo de producto con IA en WordPress", "demo de producto con IA en Joomla", "plugin de agente de IA"]
image: /img/ai-agent/ai-agent-product-demo.jpeg
date: 2026-12-27
---

Un cliente potencial encuentra su producto SaaS cuando el equipo de ventas ya terminó su jornada. Un recorrido estático puede mostrar una ruta preparada; una demostración con una persona normalmente exige reservar una reunión. Un **agente de demostración de producto con IA** ofrece otra alternativa: una conversación en vivo y privada que presenta materiales aprobados, responde preguntas sobre el producto y deja información útil para su equipo.

Con plugNmeet, el agente entra en la sala de video como participante. Puede conversar con el visitante, presentar diapositivas en la pizarra compartida, dibujar un diagrama, hacer preguntas de descubrimiento y dejar un resumen de la sesión. Si su sitio usa WordPress o Joomla, el plugin plugNmeet listo para usar puede crear esa sala de demostración desde la administración del sitio, sin escribir código personalizado para crear salas.

<!--truncate-->

![Agente de IA en cámara que presenta el producto y dibuja en una pizarra compartida durante el recorrido](/img/ai-agent/ai-agent-product-demo.jpeg)

> **Lecturas relacionadas:** [Agente de IA para reuniones](/blog/ai-agent-for-meetings-in-the-room) explica en qué se diferencia un agente dentro de la sala de las herramientas que resumen después de la llamada. [Cómo añadir un asistente de IA interactivo](/blog/how-to-add-ai-meeting-assistant-features) cubre los subtítulos en vivo, la traducción y los resúmenes de reuniones.

---

## Un agente de demostración de producto es más que un recorrido o una herramienta para tomar notas

Un recorrido interactivo guía al visitante por una secuencia fija de pantallas. Una herramienta para tomar notas escucha y resume después de la llamada. En cambio, un agente de demostración participa en la conversación: puede preguntar qué quiere conocer la persona, elegir el material pertinente, explicarlo y responder preguntas posteriores.

| Enfoque | Qué recibe el visitante | En qué se diferencia el agente de demostración con IA |
| --- | --- | --- |
| Recorrido de producto autoguiado | Un camino preparado por el que se avanza con clics | Una conversación en vivo que adapta la explicación y usa materiales visuales compartidos |
| Herramienta para tomar notas de reuniones | Una transcripción o un resumen al terminar | Un participante que responde, presenta, dibuja y pregunta durante la sesión |
| Chatbot del sitio web | Respuestas de texto en una ventana de chat | Una conversación privada por voz con pizarra, diapositivas, encuestas y resumen de sesión |

Hay una diferencia importante: **no** es un agente que navega por su interfaz SaaS de producción ni que modifica datos de los clientes por su cuenta. Guía una conversación a partir de los materiales que usted proporciona —como diapositivas y documentación aprobada— y puede dibujar diagramas para explicar un flujo de trabajo. Si sus visitantes necesitan probar el producto, complemente la demo de IA con el entorno de prueba que ya ofrece.

## Qué vive el visitante

Una buena demo de ventas con IA debería sentirse como una breve conversación para conocer las necesidades del cliente, no como una lista de funciones. El visitante abre un enlace y entra en una sesión privada con el agente. Un flujo habitual sería:

1. **Averiguar qué necesita la persona.** El agente pregunta qué problema quiere resolver y qué tipo de equipo o flujo de trabajo tiene.
2. **Mostrar el material pertinente.** Presenta diapositivas seleccionadas de un PDF o archivo de Office página por página en la pizarra compartida, en lugar de recorrer toda la presentación.
3. **Explicar con elementos visuales.** Cuando el visitante describe su entorno actual, el agente puede dibujar un diagrama sencillo de arquitectura o proceso y anotar los puntos clave en el bloc compartido.
4. **Responder a partir de fuentes aprobadas.** Puede consultar las páginas y los archivos de documentación que usted autorice. Si se habilita, también puede utilizar un servidor MCP de solo lectura conectado con una lista limitada de herramientas.
5. **Hacer una pregunta breve de calificación.** Una encuesta puede preguntar por el tamaño del equipo, el flujo de trabajo que necesita el visitante o la función que más le interesa.
6. **Entregar el contexto al equipo.** Al finalizar, un resumen estructurado puede comunicarle al vendedor las necesidades y preguntas del visitante, además de sugerir los siguientes pasos.

Los espacios compartidos hacen que la demo sea concreta: el visitante ve el diagrama y las notas creados durante la conversación. El agente ve la pizarra y el bloc compartidos, no la cámara ni la pantalla del visitante.

```mermaid
flowchart LR
  A["El visitante abre el enlace de la demo"] --> B["Sesión privada con el agente"]
  B --> C["Diapositivas, diagrama y notas"]
  B --> D["Encuesta breve de calificación"]
  C --> E["Resumen de la sesión"]
  D --> E
  E --> F["Webhook del backend al CRM"]
```

El diagrama anterior resume el flujo; no es una captura: el visitante ve las diapositivas, el diagrama y las notas creados en su propia sesión.

## Elija cómo comienza la demo de ventas con IA

El modo de sala determina quién obtiene una sesión y cuándo:

| Objetivo | Modo de sesión | Cómo funciona |
| --- | --- | --- |
| Ofrecer un enlace de demostración de autoservicio en su sitio | `OPEN_PER_USER` | Cada visitante obtiene automáticamente su propia sesión individual, sin que un anfitrión tenga que iniciarla. |
| Permitir que un vendedor dirija una demo programada | `NORMAL_ROOM` | Un moderador inicia una sesión privada de IA desde los controles de salas de grupo. |
| Hacer demostraciones o sesiones de incorporación para una lista conocida de clientes | `CONTROLLED_USERS` | Solo los participantes autorizados pueden iniciar sus propias sesiones. |

Para una demo que los visitantes puedan iniciar sin esperar a un anfitrión, `OPEN_PER_USER` suele ser la opción natural. Ajuste `max_concurrent_sessions` a la capacidad de su servidor, al presupuesto de su proveedor y a su proceso de soporte. El servidor limita este valor a 16 sesiones simultáneas por sala, por lo que la disponibilidad en cualquier momento también depende de que haya capacidad libre.

## Empiece sin desarrollo personalizado: plugins de WordPress y Joomla

Si administra un sitio WordPress o Joomla, empiece con el plugin de plugNmeet para esa plataforma. Puede configurar la demo desde la administración del sitio y compartirla allí mismo, sin escribir JSON de creación de salas ni programar un flujo de acceso propio. El plugin se encarga de configurar la sala, pero no instala el servicio de IA por usted: el servidor plugNmeet debe estar configurado para el Agente de IA, con el servicio de IA alojado o con su propia cuenta de proveedor. Si su servidor ya está configurado, puede crear la sala desde la interfaz del plugin.

**Antes de empezar**

- Un servidor plugNmeet en funcionamiento, con el servicio de Agente de IA habilitado (IA alojada o su propio proveedor/BYOK).
- Una presentación breve de un área del producto y solo las páginas de documentación necesarias para esa demo.
- El tema, las instrucciones y el momento en el que el agente debe derivar la conversación a una persona.

### WordPress: use la plantilla de demostración de producto

En el plugin de plugNmeet para WordPress:

1. Habilite **AI Agent** en **plugNmeet > Ajustes** (**Plug-N-Meet > Settings**).
2. Cree o edite una sala y elija **Agente de IA autónomo (1 a 1) → Sesión abierta para cada usuario**.
3. En la tarjeta **Agente de IA y sesión autónoma 1 a 1**, indique el tema y elija **Demostración de producto** en **Instrucciones predefinidas** (**Product demo** en **Preset instructions**).
4. Añada las diapositivas y los archivos o URL de conocimiento aprobados para la demo. Después, publique la sala con el shortcode o el enlace directo habitual del plugin.

Cada visitante obtiene una sesión privada independiente, sujeta al límite de sesiones simultáneas de la sala. Consulte la [guía de integración con WordPress](/docs/user-guide/wordPress-integration) para ver la configuración del plugin y las opciones de sala.

### Joomla: configure la demo en el formulario de la sala

En Joomla, habilite **Agente de IA** en **Sistema > Configuración Global > plugNmeet > Agente de IA**. Luego edite una sala, elija **Agente de IA autónomo → Sesión abierta para cada usuario** e indique el tema y las instrucciones. Añada los archivos o URL de conocimiento aprobados y publique la sala mediante un elemento de menú de Joomla para que los visitantes puedan iniciar su propia sesión privada.

La guía de Joomla documenta estos controles de sala, pero no incluye una plantilla específica de demostración de producto; puede adaptar las instrucciones del ejemplo siguiente. Consulte la [guía de integración con Joomla](/docs/user-guide/joomla-integration).

Para una demo programada con un vendedor, elija el modo de conferencia normal en cualquiera de los dos plugins y habilite el agente como participante adicional. Esta guía rápida le ayudará a decidir:

| Elija | Cuándo conviene |
| --- | --- |
| Plugin de WordPress o Joomla | Va a publicar la demo en un sitio que ya tiene y puede configurar la sala desde la administración. |
| API de plugNmeet | Está creando un portal SaaS propio, genera salas desde su backend o necesita automatizar el traspaso. |

Use la sección de la API siguiente solo en el segundo caso.

## Para integraciones personalizadas, configure una sala mediante la API

Si está creando un portal SaaS propio o quiere generar salas de demostración desde su backend, el siguiente ejemplo muestra la configuración básica de una sala `OPEN_PER_USER`. Es un fragmento ilustrativo de la solicitud para crear la sala; su integración puede requerir otros campos.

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

En esta configuración, hay algunas decisiones que importan más que la longitud de las instrucciones:

- **Defina un tema concreto.** Indique al agente el área del producto y una lista breve de subtemas permitidos. Derive a una persona las negociaciones de precios, los compromisos legales y las promesas sobre la hoja de ruta.
- **Use fuentes que controle.** Habilite `allow_web_fetch` solo cuando lo necesite y configure `allowed_knowledge_urls` para las páginas y documentos que el visitante puede consultar. El agente no navega libremente por toda la web.
- **Limite las herramientas externas.** Si conecta un servidor MCP, configúrelo con acceso de solo lectura y autorice únicamente las herramientas de consulta que necesita la demo. No exponga una API administrativa interna.
- **Establezca límites de sesión y concurrencia.** Use `max_session_seconds`, `max_audio_minutes` y `max_concurrent_sessions` para controlar el consumo y el costo de los proveedores.
- **No solicite credenciales en la conversación.** Si el visitante necesita acceso a una cuenta, claves o detalles delicados de implementación, indíquele un proceso seguro de registro o soporte.

Para configurar los proveedores y consultar todos los campos, lea la [guía para desarrolladores y la API](/docs/ai-agent/developer-guide) y la [configuración del servidor y los proveedores](/docs/ai-agent/configuration).

## Convierta el resumen de la demo en un traspaso útil

Al terminar la sesión, plugNmeet crea un artefacto `AI_AGENT_SESSION_SUMMARY` y envía un webhook `artifact_created`. plugNmeet no escribe directamente en su CRM: su backend escucha el webhook, recupera el artefacto y asigna los campos pertinentes a su CRM o sistema de soporte.

Por ejemplo, el traspaso al equipo de ventas puede incluir:

- El objetivo que indicó el visitante y las áreas del producto que se trataron.
- Las preguntas que el agente no pudo responder a partir de las fuentes aprobadas.
- Las respuestas a las encuestas y los temas que la persona quiere conocer mejor.
- Un resumen narrativo breve y un posible tema para el seguimiento.

Use el resumen como punto de partida para el seguimiento humano, no como una puntuación automática de intención de compra. Revise el contenido antes de utilizarlo para tomar decisiones sobre el proceso de ventas. La guía de [resúmenes y artefactos de uso](/docs/ai-agent/artifacts-and-billing) explica los campos y el flujo para recuperarlos.

## Empiece con un solo caso de uso

Antes de añadir un agente de demo a todas las páginas del producto, pruebe un flujo concreto:

1. Elija un área del producto y prepare una presentación breve.
2. Autorice únicamente las páginas de documentación necesarias para esa demo.
3. Escriba instrucciones que incluyan un par de preguntas de descubrimiento y definan cuándo derivar la conversación a una persona.
4. Cree una sala `OPEN_PER_USER` con un límite de concurrencia prudente.
5. Pruébela con preguntas habituales, una pregunta sin respuesta en las fuentes y una solicitud que deba atender un vendedor.
6. Revise los resúmenes y ajuste las fuentes y las instrucciones antes de compartir el enlace públicamente.

Encontrará el conjunto completo de flujos en la guía de [demostraciones de producto, ventas y negocios](/docs/ai-agent/business-and-use-cases). Para saber qué puede ver y hacer el agente, consulte [capacidades y límites](/docs/ai-agent/tools-and-capabilities).

Un agente de demostración de producto con IA bien configurado no reemplazará a un ingeniero de ventas. Puede facilitar el inicio de la primera conversación sobre el producto, responder preguntas habituales a partir de sus propios materiales y preparar un traspaso con más contexto cuando el cliente potencial esté listo para hablar con una persona.

---

**Empiece su demo sin desarrollo personalizado.** Siga la [guía de integración con WordPress](/docs/user-guide/wordPress-integration) o la [guía de integración con Joomla](/docs/user-guide/joomla-integration) para crear una sala de demostración desde su sitio. Si desarrolla una aplicación propia, empiece con la [descripción general del Agente de IA](/docs/ai-agent/overview) y la [guía para desarrolladores y la API](/docs/ai-agent/developer-guide).