---
title: "Agente de IA para videoconferencia en vivo: descripción general y marco de Insights"
description: "Descubra cómo funciona el Agente de IA de plugNmeet como asistente de voz con visión de la pizarra en una sala WebRTC en vivo, y cómo los seis servicios de la plataforma Insights cubren subtítulos en vivo, resumen de reuniones con IA y chat de IA en la reunión."
keywords: [agente de ia, asistente de ia con herramientas, marco de insights, subtítulos en vivo, transcripción de voz a texto en tiempo real, resumen automático de reuniones con ia, asistente de chat con ia, aula virtual con ia, asistente de ia autoalojado, videoconferencia webrtc con ia, demostración interactiva de producto, plugnmeet ia, avatar de video ia, avatar ia en tiempo real, presentador virtual ia]
sidebar_label: Descripción general y conceptos
sidebar_position: 1
---

import AiAgentShowcase from '@site/src/components/AiAgentShowcase';

# Agente de IA autónomo para salas de video en vivo

El Agente de IA de plugNmeet es un **agente de IA centrado en la voz** que se une a su sala de video en vivo como un participante más. Conversa en tiempo real, solo con voz o **en cámara como un avatar de video con sincronización labial**. Lee y dibuja en la pizarra compartida, escribe en el bloc de notas compartido, plantea cuestionarios y encuestas y, al final, deja un resumen estructurado.

Está pensado para la **enseñanza virtual, las demostraciones interactivas de producto, el apoyo a las ventas y la incorporación de clientes**, es decir, para cualquier conversación que necesite apoyo visual. Funciona de forma totalmente autoalojada dentro de plugNmeet.

Funciona como IA agéntica dentro de su sala WebRTC: no solo responde, sino que actúa en la pizarra, el bloc y los cuestionarios para hacer avanzar la clase o la demostración.

<AiAgentShowcase locale="es" />

:::info En desarrollo activo
La transcripción en vivo, la traducción, el chat de texto con IA y el resumen de reuniones son funciones estables. Solo el agente de IA por voz sigue en desarrollo activo. La integración con un solo clic en **Moodle, WordPress y Joomla** llegará tras el lanzamiento. Mientras tanto, la configuración se realiza mediante la API de plugNmeet.
:::

## Qué hace el agente de IA

- **Habla por voz.** Mantenga una conversación natural. Puede interrumpirlo en cualquier momento.
- **Explica en la pizarra.** Presenta dibujos, diagramas, diapositivas y ejemplos.
- **Toma notas.** Guarda listas de verificación y puntos clave en el bloc de notas compartido.
- **Comprueba la comprensión.** Crea cuestionarios y encuestas breves y explica cada respuesta.
- **Aparece en cámara (opcional).** Puede mostrarse como un avatar de video de IA en tiempo real con sincronización labial.
- **Se mantiene en el tema.** Sigue el tema de la clase o la demostración que usted defina y reconduce la conversación con amabilidad cuando es necesario.

Solo ve **la pizarra y el bloc de notas compartido**. Nunca observa cámaras ni pantallas compartidas.

## Tres formas de usarlo

Cada sesión es privada, **individual**, en una sala para grupos pequeños. La sala principal funciona como sala de espera.

### 1. Dirigido por el docente (`NORMAL_ROOM`)

Todos se unen primero a la videoconferencia normal. Después, el docente o anfitrión envía a las personas seleccionadas a salas privadas separadas para conversar a solas con la IA, en lugar del debate en grupo. Ideal para la práctica guiada en clase, las llamadas comerciales en vivo y la incorporación asistida.

### 2. Grupo fijo (`CONTROLLED_USERS`)

Usted define por adelantado quién tiene acceso (hasta 32 personas). Cuando una persona autorizada se une, pasa automáticamente a su propia sesión privada con la IA. El resto permanece en la sala de espera sin acceso a la IA. Ideal para una lista de alumnos, nuevas incorporaciones o clientes designados.

### 3. Enlace de autoservicio (`OPEN_PER_USER`)

Cualquier persona que abra el enlace obtiene su propia sesión privada con la IA al instante, 24/7, sin necesidad de anfitrión. Ideal para salas de repaso de exámenes, demostraciones en su sitio web y páginas de ayuda.

:::tip Las mismas tres formas, en todas partes
La enseñanza, las demostraciones y la incorporación usan las mismas tres formas. Empiece con el modo dirigido cuando quiera estar presente. Use el grupo fijo para una lista conocida de personas. Use el enlace de autoservicio cuando necesiten ayuda en cualquier momento.
:::

Su equipo técnico elige la forma al crear la sala. Consulte la [Guía para desarrolladores y API](/docs/ai-agent/developer-guide).

## Para qué puede usarlo

### 1. Educación y profesor virtual

Cada alumno recibe un tutor de IA paciente e individual. Explica con palabras sencillas, muestra los pasos en la pizarra con IA, hace preguntas y prepara un informe de progreso para el docente.

Consulte la guía de [Educación y profesor virtual](/docs/ai-agent/educator-guide).

### 2. Demostraciones interactivas de producto y ventas

Un visitante abre su enlace de demostración en cualquier momento. El agente presenta sus diapositivas, dibuja cómo encaja su producto, responde a partir de su documentación aprobada, hace preguntas breves para conocer su interés y envía un resumen a su equipo de ventas.

Consulte [Demos de producto, ventas y negocios](/docs/ai-agent/business-and-use-cases).

### 3. Incorporación técnica y soporte

Un nuevo cliente o ingeniero se reúne con el agente para seguir una lista de verificación en el bloc de notas y un diagrama sencillo en la pizarra. Termina con unos próximos pasos claros.

Consulte [Demos de producto, ventas y negocios](/docs/ai-agent/business-and-use-cases).

## En qué se diferencia de otras herramientas

| Tipo de herramienta | Qué hace | Qué añade el Agente de IA de plugNmeet |
| --- | --- | --- |
| **Bot de transcripción de reuniones** | Escucha en silencio y escribe notas al terminar. | Habla, responde y trabaja con usted durante la sesión. Participa como uno más, no como observador. |
| **Chatbot de texto** | Responde preguntas escritas en un chat. | Habla por voz y trabaja en la pizarra y el bloc compartidos. Puede interrumpirlo a mitad de frase. |
| **IA de cámara o pantalla** | Observa rostros, cámaras o pantallas. | Solo mira **la pizarra y el bloc de notas compartido**. Nunca observa cámaras ni pantallas compartidas. |
| **Asistente de voz genérico** | Responde desde una instrucción general. | Se mantiene en el tema de su clase o demostración y reconduce con amabilidad las preguntas fuera de tema. |

## Qué puede y qué no puede hacer

| Área | Puede | No puede |
| --- | --- | --- |
| **Conversación** | Mantener una conversación hablada en vivo, aceptar interrupciones y hablar en su idioma y ritmo. | Tratar temas fuera del que usted definió ni seguir cuando se agota el tiempo. |
| **Visión** | Ver la **pizarra** y el **bloc de notas compartido**. | Ver cámaras, pantallas compartidas ni ningún otro video. |
| **Avatar de video** | Aparecer en cámara como avatar de video de IA en tiempo real, con sincronización labial. | Funcionar con el cifrado de extremo a extremo activado. El avatar necesita el cifrado desactivado para unirse como participante de video. |
| **Pizarra** | Dibujar formas y texto, mostrar diapositivas página a página, dibujar diagramas, señalar con puntero láser y ampliar detalles. | Borrar o cambiar el trabajo que usted o sus alumnos crearon. |
| **Bloc de notas** | Leer las notas y añadir listas y puntos clave por bloques. | Escribir cuando usted ha desactivado la escritura para la sala. |
| **Cuestionarios y encuestas** | Crear cuestionarios y encuestas, cerrarlos, leer resultados y explicar cada respuesta al momento. | Calificar trabajo que nunca se compartió en la pizarra, el bloc o la conversación. |
| **Conocimiento** | Responder desde su documentación aprobada cuando usted lo permite. | Navegar por la web abierta ni acceder a páginas internas privadas por su cuenta. |
| **Memoria** | Continuar desde el último resumen cuando su sistema lo envía de nuevo. | Recordar a las personas automáticamente entre visitas. |
| **Resumen y costo** | Dejar un resumen escrito de la sesión y registrar el uso de la sala. | Facturarle cuando usa su propia clave de proveedor (BYOK). |

Más detalles en [Capacidades y límites del agente](/docs/ai-agent/tools-and-capabilities).

El agente fundamenta sus respuestas en sus fuentes aprobadas: páginas de documentación más archivos PDF, Word, Excel, PowerPoint, de texto e imágenes que usted indique como fuentes de conocimiento. Consulte la [Guía para desarrolladores y de la API](/docs/ai-agent/developer-guide#seguridad-del-conocimiento-externo-y-de-los-servidores-mcp-externos).

## Qué ocurre tras cada sesión

1. **Recibe un resumen.** Qué se trató, qué se dominó, resultados de cuestionarios y próximos pasos. Los docentes lo usan para planificar la siguiente clase. Los equipos de ventas lo envían al CRM.
2. **El uso queda registrado.** El tiempo y el costo se informan a la sala principal.
3. **Puede continuar más tarde.** Envíe el último resumen de nuevo y el agente retoma donde lo dejó.

## Otros asistentes de IA en la misma sala

El agente de voz no está solo. La misma sala también puede ofrecer subtítulos en vivo y traducción, notas automáticas de reunión y un copiloto de texto para el anfitrión:

- [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation)
- [Resumen de reuniones con IA](/docs/ai-agent/meeting-summarization)
- [Chat de IA en la reunión](/docs/ai-agent/ai-text-chat)

La configuración del servidor, los proveedores y los precios están en [Configuración del servidor y proveedores](/docs/ai-agent/configuration).

## Por dónde seguir

| Si quiere… | Empiece por |
| --- | --- |
| Ofrecer tutorías con IA 1 a 1 | [Educación y profesor virtual](/docs/ai-agent/educator-guide) |
| Crear demostraciones o incorporaciones | [Demos de producto, ventas y negocios](/docs/ai-agent/business-and-use-cases) |
| Ver límites y reglas de seguridad | [Capacidades y límites del agente](/docs/ai-agent/tools-and-capabilities) |
| Conectar la API | [Guía para Desarrolladores y API](/docs/ai-agent/developer-guide) |

## Lecturas relacionadas

- [Cómo añadir funciones de asistente de IA a sus reuniones](/blog/how-to-add-ai-meeting-assistant-features)
- [Cómo la IA transforma el aula virtual](/blog/ai-transforms-virtual-classroom)
- [Videoconferencia autoalojada con OpenAI](/blog/2026/07/13/self-hosted-video-conferencing-ai-openai-plugnmeet)
- [Resumen de seguridad](/docs/security-overview): cómo interactúan los flujos de datos de IA y E2EE.
- [Integración en aplicaciones móviles y de escritorio](/docs/developer-guide/mobile-app-integration): cree aplicaciones móviles o de escritorio interactivas con IA (iOS, Android, Flutter, React Native, Electron) combinando medios nativos y WebView.
