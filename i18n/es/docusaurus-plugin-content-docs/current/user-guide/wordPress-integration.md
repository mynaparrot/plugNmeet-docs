---
title: Plugin de plugNmeet para WordPress | Añada Videoconferencias a Su Sitio
description: Cómo instalar y configurar el plugin de plugNmeet para WordPress para añadir videoconferencias seguras y autoalojadas directamente en su sitio web de WordPress.
keywords: [wordpress, plugin, integración wordpress, videoconferencia wordpress, webrtc wordpress, alternativa a zoom wordpress, agente de ia wordpress, tutor de ia wordpress]
sidebar_position: 4
sidebar_label: Integración con WordPress
---

# Cómo añadir videoconferencias a WordPress con el plugin de plugNmeet

Bienvenido a la guía definitiva para integrar **plugNmeet**, la potente solución de videoconferencia de código abierto, en su sitio web de WordPress. Este documento proporciona un recorrido completo, desde la instalación hasta el aprovechamiento de las funciones avanzadas, permitiéndole alojar reuniones de video seguras y ricas en funciones directamente desde su propio dominio. Con plugNmeet, puede crear una experiencia de reunión virtual fluida que se siente como una parte nativa de su sitio.

---

## 1. Características clave de la integración con WordPress

El plugin de plugNmeet es más que una simple forma de incrustar una videollamada; es una integración profunda que trae potentes herramientas de gestión directamente a su panel de WordPress.

*   **Integración Fluida con Shortcode:** Incorpore una sala de videoconferencia con todas las funciones en cualquier página o entrada con un simple shortcode de WordPress.
*   **Gestión desde el Backend:** Cree salas, gestione grabaciones, visualice análisis y acceda a los artefactos de las reuniones sin salir de su área de administración de WordPress.
*   **Análisis Avanzados Post-Sesión:** Vaya más allá de la simple asistencia. Obtenga informes detallados sobre la participación de los asistentes, el tiempo de habla y la calidad de la conexión, todo exportable a Excel.
*   **Control Total de Activos:** Acceda, descargue y gestione fácilmente todos los activos de la sala, incluyendo grabaciones, transcripciones de voz y resúmenes de reuniones generados por IA.
*   **Permisos Basados en Roles:** Utilice los roles de usuario estándar de WordPress para controlar quién puede unirse a las reuniones como moderador y quién puede gestionar las grabaciones.
*   **Salas con agente de IA (beta):** Ejecute un agente autónomo de voz y pizarra 1 a 1, o deje que un agente se una a una conferencia normal, desde la misma pantalla de configuración de la sala.
*   **Amigable para Desarrolladores:** Amplíe la funcionalidad del plugin conectándose a eventos de webhook para procesar datos de sus reuniones en tiempo real.

---

## 2. Instalación y configuración inicial

Esta sección cubre la instalación del plugin y su conexión a su servidor de PlugNmeet.

### Paso 2.1: Instalar y activar el plugin

1.  Desde su panel de WordPress, vaya a **Plugins > Añadir nuevo**.
2.  En la barra de búsqueda, escriba **plugnmeet**.
3.  Encuentre el plugin oficial de plugNmeet y haga clic en **Instalar ahora**, y luego en **Activar**.

### Paso 2.2: Conectar a su servidor (ajustes de API)

Este es el paso más importante. El plugin requiere una conexión a un servidor de PlugNmeet que esté funcionando.

1.  Desde su panel de WordPress, vaya al nuevo elemento del menú **plugNmeet** y seleccione **Ajustes**.
2.  Rellene los tres campos: **URL del Servidor**, **Clave de API** y **Secreto de API** con las credenciales de su servidor autoalojado o de PlugNmeet Cloud.
3.  **Debe reemplazar las credenciales de demostración predeterminadas para que el plugin funcione.**

**Nota:** El plugin incluye credenciales de demostración preconfiguradas para ayudarle a probar sus funciones de inmediato. Este servidor de demostración es un recurso compartido y **no está destinado para uso en producción**, ya que puede ser poco fiable. Para cualquier reunión importante, recomendamos encarecidamente usar su propio servidor para garantizar una experiencia estable y profesional para usted y sus usuarios.

#### Método de carga del cliente

En los ajustes, también encontrará la opción **Carga del Cliente**. Esta importante configuración cambia *cómo* se muestra la reunión de video a sus usuarios y cómo puede personalizar su apariencia.

*   **Remoto (Recomendado para la mayoría de los usuarios):** Esta opción carga la interfaz de videoconferencia directamente desde su servidor principal de plugNmeet y la incrusta sin problemas en su página de WordPress. Es el método más simple y siempre utiliza el software más actualizado.
    *   **Personalización:** Puede personalizar fácilmente la marca (logotipos, colores, etc.) para cada sala utilizando la pestaña **Personalización del Diseño** al crear o editar una sala. Estos ajustes se aplicarán cuando la reunión se cargue en su página.

*   **Redireccionar:** Esta opción envía al usuario a una pestaña de navegador separada para unirse a la reunión directamente en su servidor de plugNmeet. Es simple y mantiene la interfaz de la reunión separada del diseño de su sitio web.
    *   **Personalización:** La marca se controla mediante la **configuración predeterminada en su servidor de plugNmeet**. Cualquier cambio realizado en la pestaña "Personalización del Diseño" dentro de WordPress **no** se aplicará con este método.

*   **Local (Avanzado, para desarrolladores):** Esta opción es para usuarios que necesitan realizar cambios estructurales profundos en la interfaz de la reunión. Requiere que descargue los archivos de la aplicación cliente, modifique el código fuente y los aloje en su propio servidor. Esto proporciona el máximo control, pero requiere experiencia en desarrollo web y actualizaciones manuales.

![Página de ajustes de API para el plugin de videoconferencia de PlugNmeet para WordPress.](/img/wordpress/1.png)

:::warning IMPORTANTE: Actualice Sus Enlaces Permanentes
Después de guardar sus ajustes por primera vez, **debe** actualizar sus enlaces permanentes de WordPress. Esto asegura que los enlaces directos a sus salas de reuniones (p. ej., `susitio.com/plugnmeet/room/su-id-de-sala`) funcionen correctamente y no resulten en un error "404 No Encontrado".

1.  Vaya a **Ajustes > Enlaces permanentes** en su panel de WordPress.
2.  No necesita cambiar ningún ajuste. Simplemente haga clic en el botón **"Guardar cambios"**.

Debe repetir este paso cada vez que cambie la **Ruta del Slug de la Sala** en los ajustes de plugNmeet.
:::

---

## 3. Creando y publicando su primera reunión

### Paso 3.1: Navegar a la página de creación de sala

Para crear una nueva sala de reuniones, vaya a **plugNmeet > Salas** desde su panel de WordPress y haga clic en el botón **"Añadir nueva"**. Esto le llevará a la página de configuración detallada de la sala, que está organizada en varias pestañas.

![Navegando a la página 'Añadir nueva' sala en el plugin de conferencias de PlugNmeet para WordPress.](/img/wordpress/2.png)

### Paso 3.2: Configuración detallada de la sala

Este formulario le da un control granular sobre cada aspecto de la sesión.

![La interfaz de configuración detallada de la sala para el plugin de PlugNmeet para WordPress, mostrando múltiples pestañas para personalización.](/img/wordpress/3.png)

#### Modo de sala
Cuando el Agente de IA está habilitado en todo el sitio, el encabezado de la página muestra un selector **Modo de sala** (Room mode) sobre las pestañas:

-   **Conferencia web en vivo** (Live Web Conference): una sala multiusuario normal. El agente de IA puede participar en ella en cuanto habilite **Ejecutar el agente de IA en esta sala** (Run AI agent in this room) en **Insights e IA** (Insights).
-   **Agente de IA autónomo (1 a 1)** corresponde a **Autonomous AI Agent (1-on-1)** en la interfaz: la sala solo aloja sesiones del agente de IA. Cada participante tiene su propia sesión y varias pueden ejecutarse a la vez hasta el límite de sesiones simultáneas de la sala. Véase la [Sección 4](#4-salas-con-agente-de-ia).

#### Básico
Esta pestaña cubre la información esencial para su sala.
- **Título y Descripción:** Dé a su sala de reuniones un título claro y una descripción opcional.
- **Contraseñas:** Establezca contraseñas separadas para moderadores y asistentes.
- **Mensaje de Bienvenida:** Personalice el mensaje inicial que aparece en el chat cuando los usuarios se unen.
- **Máximo de Participantes:** Establezca un límite en el número de usuarios que pueden unirse (use `0` para ilimitado).

#### Funciones de la sala
Esta sección le permite habilitar o deshabilitar las funciones interactivas principales de la sala de reuniones, como webcams, compartir pantalla y chat.

#### Otras funciones
Esta pestaña ofrece una amplia gama de ajustes para controlar funcionalidades específicas dentro de la sala:
- **Grabación:** Habilite o deshabilite la grabación en la nube.
- **Transmisión Externa:** Configure opciones para transmitir su reunión a plataformas externas.
- **Chat, Bloc de Notas Compartido, Pizarra:** Active o desactive estas herramientas colaborativas.
- **Reproductor de Medios Externo:** Permita a los moderadores reproducir medios de fuentes externas.
- **Sala de Espera:** Habilite una sala de espera para filtrar a los participantes antes de que se unan.
- **Salas de grupo (Breakout Rooms):** Permita a los moderadores dividir a los participantes en grupos más pequeños.
- **Mostrar Enlace Externo:** Configure un enlace personalizado para mostrar a los participantes.
- **Ingress (Entrada de Flujo):** Configure opciones para traer flujos de medios externos a la reunión.
- **Encuestas:** Habilite la función de encuestas para obtener retroalimentación interactiva.
- **Llamada SIP:** Configure opciones para que los usuarios se unan mediante una llamada telefónica SIP.
- **Cifrado de Extremo a Extremo:** Habilite E2EE para una máxima seguridad.

#### Insights e IA
Esta pestaña contiene dos tarjetas. **Herramientas para reuniones de Insights e IA** (Insights & AI meeting tools) habilita la transcripción, la traducción del chat y los resúmenes de reuniones. **Agente de IA y sesión autónoma 1 a 1** (AI Agent & 1-on-1 autonomous session; beta, visible cuando el Agente de IA está habilitado en todo el sitio) contiene las instrucciones del agente, las salvaguardas, las herramientas del espacio de trabajo y los límites; véase la [Sección 4](#4-salas-con-agente-de-ia).

#### Ajustes de bloqueo predeterminados
Configure el estado inicial de "bloqueo" para varias funciones cuando un participante se une. Por ejemplo, puede iniciar la reunión con los micrófonos, webcams o la pizarra bloqueados para mantener el orden. Los moderadores pueden desbloquear estas funciones durante la reunión.

#### Personalización del diseño
Esta pestaña le permite anular los ajustes de diseño globales para esta sala específica. Puede cambiar el logo, el fondo y la paleta de colores para que coincidan con su marca o el tema de la reunión.

#### Permisos
Esta potente pestaña le permite definir exactamente cómo los diferentes roles de usuario de WordPress interactúan con la sala de reuniones y sus grabaciones.

![La tabla de permisos de roles de usuario en el plugin de videoconferencia de PlugNmeet para WordPress, permitiendo un control granular sobre el acceso a la reunión.](/img/wordpress/4.png)

**Valores Predeterminados Inteligentes:** El plugin comienza con valores predeterminados sensatos. Los roles con capacidades administrativas (como `edit_users` o `edit_posts`, que típicamente se aplican a Administradores y Editores) se configuran automáticamente para unirse como **moderadores** con acceso completo a las grabaciones. Todos los demás roles, incluidos los **Invitados** no autenticados, se unen de forma predeterminada como **asistentes** con permisos más restringidos.

**Personalización:** Estos valores predeterminados son solo un punto de partida. Puede anularlos para cada rol usando las siguientes opciones:
- **Unirse como Moderador/Asistente:** Determina los privilegios del usuario dentro de la sala.
- **Requerir Contraseña:** Si se marca, los usuarios con este rol deben introducir la contraseña de asistente para unirse, incluso si han iniciado sesión.
- **Permitir Ver/Reproducir/Descargar/Eliminar Grabaciones:** Proporciona un control granular sobre cómo cada rol puede interactuar con las grabaciones de la sala. Al rol "Invitado/Público" no se le puede conceder permiso para eliminar grabaciones.

### Paso 3.3: Publicar la sala

Tiene dos métodos principales para hacer que una sala esté disponible para sus usuarios.

#### Opción A: Incrustar en una página con un shortcode

Este método es ideal para integrar una sala de reuniones en una página o entrada existente junto con otro contenido.

1.  Vaya a **plugNmeet > Salas** y encuentre la sala que acaba de crear.
2.  En la columna **Shortcode**, copie el shortcode único para esa sala.
3.  Pegue el shortcode en el área de contenido de cualquier página o entrada de WordPress.
4.  Publique la página. Cuando un usuario la visite, verá un formulario personalizable para unirse a la reunión.

![Copiando un shortcode de sala para incrustar una videoconferencia autoalojada en una página de WordPress con el plugin PlugNmeet.](/img/wordpress/5.png)

#### Opción B: Usar un enlace directo limpio y compartible

Cada sala que crea tiene automáticamente un enlace directo y compartible. Esto es perfecto para enviar por correo electrónico o para un aspecto limpio y profesional. La estructura de la URL consiste en un slug base y el ID único de la sala: `susitio.com/[slug]/[id-de-sala]`.

Tiene control total sobre esta estructura:

1.  **Personalizar el Slug de la URL (Opcional):**
    -   Vaya a **plugNmeet > Ajustes > Opciones**.
    -   Encuentre el campo **Ruta del Slug de la Sala**. De forma predeterminada, es `plugnmeet/room`.
    -   Puede cambiarlo a algo más único, como `reuniones`. Su nueva estructura de URL será `susitio.com/reuniones/su-id-de-sala/`.

2.  **Asegurar un Diseño Limpio con una Página Moderadora:**
    -   De forma predeterminada, al visitar el enlace directo se puede mostrar la reunión dentro del diseño de entrada estándar de su tema (con barras laterales, etc.). Para asegurar una vista limpia y sin distracciones, debe asignar una página en blanco como plantilla.
    -   **Cree una Página en Blanco:** Vaya a **Páginas > Añadir nueva** y cree una nueva página vacía. Nómbrela "Moderador de Reunión" o algo similar.
    -   **Asigne la Página Moderadora:** Vuelva a **plugNmeet > Ajustes > Opciones** y seleccione la página que acaba de crear en el menú desplegable **Página Moderadora de la Sala**.

3.  **Actualizar los Enlaces Permanentes:**
    -   Después de personalizar el slug o establecer la página moderadora, **debe** actualizar sus enlaces permanentes.
    -   Vaya a **Ajustes > Enlaces permanentes** y simplemente haga clic en **"Guardar Cambios."**

Ahora, todos sus enlaces directos a las salas se abrirán en un diseño limpio y profesional usando su estructura de URL personalizada.

---

## 4. Salas con agente de IA

:::warning Importante para administradores
-   **Administradores y moderadores siempre empiezan en la sala principal.** Entran primero en la sala principal, incluso cuando su ID de usuario figura en la lista de **Participantes autorizados** (Allowed participants). Desde allí pueden ver las sesiones activas y unirse a una de ellas, incluida su propia sesión asignada.
-   **Los usuarios autorizados que no son administradores pasan directamente a su propia sesión 1 a 1.** En el modo controlado, un usuario autenticado que no está en la lista queda rechazado.
-   **Cada participante tiene su propia sesión individual con el agente de IA.** Los participantes entran directamente en ella; los administradores pueden abrir cualquier sesión activa desde la sala principal para observar y ayudar.
-   **Un administrador en la sala principal es observador, no el participante asignado.** El micrófono, el chat privado y el chat con IA no están disponibles; el chat público sí. Los controles de agente de moderador siguen disponibles.
:::

:::info Disponibilidad del Agente de IA (beta)
El Agente de IA de plugNmeet sigue en fase beta y aún no está disponible de forma general. La integración con WordPress descrita en esta sección documenta la implementación beta y puede cambiar antes de su lanzamiento general. Consulte la [descripción general del Agente de IA](/docs/ai-agent/overview) y la [guía para desarrolladores y de la API](/docs/ai-agent/developer-guide).
:::

El agente se ejecuta en su servidor de plugNmeet, por lo que el servidor debe tener habilitado el servicio de Agente de IA: ya sea el servicio de IA alojado por plugNmeet o su propio proveedor (BYOK). Sin él, WordPress no puede iniciar una sesión.

### Ajustes del sitio

Configure el comportamiento para todo el sitio en **plugNmeet > Ajustes** (Settings):

-   **Habilitar Agente de IA** (Enable AI Agent), predeterminado **Sí**. Si lo desactiva, desaparecen el selector **Modo de sala** (Room mode) y la tarjeta del agente, y las salas guardadas en modo de agente de IA vuelven a una conferencia normal.
-   **Máximo de sesiones de IA simultáneas** (Maximum concurrent AI sessions), predeterminado 10, limita lo que una sala puede solicitar.
-   **Duración predeterminada de la sesión de IA** (Default AI session duration): 30 minutos por defecto. **Duración máxima de la sesión de IA** (Maximum AI session duration): 60 minutos por defecto, con un tope máximo de 120 minutos. Ambos ajustes acotan cada sesión.
-   **Permitir acceso web de forma global** (Allow web fetch globally), predeterminado **No**, debe estar activo para que una sala permita al agente leer URL de conocimiento.
-   **Permitir avatar de IA** (Allow AI avatar), predeterminado **No**, debe estar activo para que una sala habilite el avatar parlante.
-   **Servidores MCP** (MCP servers): hay tres ranuras disponibles y cada una tiene un interruptor de activación, un nombre, una URL, encabezados, herramientas permitidas y un ámbito (solo agente de IA, solo chat de texto con IA o compartido).
-   **AI Avatar (BYOK)** y **Habilitar proveedor de IA personalizado** (Enable custom AI provider) le permiten usar credenciales y modelos propios de avatar (Beyond Presence, Anam, Simli) o de IA (Google Gemini, compatible con OpenAI) en lugar de los predeterminados de plugNmeet.

### Modos de sala

Ajuste el selector **Modo de sala** (Room mode) en la parte superior del formulario de edición de la sala:

-   **Conferencia web en vivo** (Live Web Conference): una sala multiusuario normal. Habilite **Ejecutar el agente de IA en esta sala** (Run AI agent in this room) en la tarjeta del agente para que el agente participe como un participante adicional. No se crea ninguna sesión autónoma por usuario.
-   **Agente de IA autónomo (1 a 1) → Sesión abierta para cada usuario** (Open session for each user, predeterminada): cada visitante, invitados incluidos, obtiene una sesión privada que comienza al entrar, hasta el **Máximo de sesiones simultáneas** (Maximum concurrent sessions) de la sala.
-   **Agente de IA autónomo (1 a 1) → Sesión controlada para usuarios seleccionados** (Controlled session for selected users): solo los usuarios de WordPress que usted elija pueden iniciar una sesión. Use **Seleccionar usuarios** (Select users) para buscar por nombre, correo electrónico o rol; se permiten entre 1 y 32 usuarios.

La lista de salas incluye una columna **Modo** (Mode) para distinguir las salas de conferencia de las de agente.

### Configuración del agente

La tarjeta **Agente de IA y sesión autónoma 1 a 1** (AI Agent & 1-on-1 autonomous session) admite:

-   **Tema de la sesión** (Session topic, 200 caracteres como máximo) e **Instrucciones del agente** (Agent instructions): ambos obligatorios. **Instrucciones predefinidas** (Preset instructions) rellena las instrucciones con un mensaje listo para usar (atención al cliente, demostración de producto, tutor 1 a 1, entrenador de idiomas, filtro de entrevistas); mantenga **Instrucciones personalizadas** (Custom instructions) para escribir las suyas.
-   **Nombre visible del agente** (Agent display name, predeterminado "AI Assistant") y **Duración máxima de la sesión** (Maximum session duration). En **Idioma y voz** (Language & voice): idioma hablado, idioma de respuesta, idioma de las instrucciones, voz y velocidad del habla (0,5–2,0).
-   **Herramientas del espacio de trabajo** (Workspace tools): escritura y visión en la pizarra, encuestas, escritura en el bloc de notas y mensajes de chat; además, **Permitir acceso web** (Allow web fetch) con **archivos de conocimiento** (PDF, Word, Excel, PowerPoint, imagen, TXT o MD desde la biblioteca de medios, hasta 10 MB cada uno) y **URL de conocimiento** (Knowledge URLs: páginas HTTPS o enlaces directos a archivos) cuando el acceso web está permitido en todo el sitio, y **Habilitar servidores MCP** (Enable MCP servers) cuando hay al menos un servidor configurado. Archivos y URL comparten un límite de 20 fuentes.
-   **Límites de tema y salvaguardas** (Topic boundaries & guardrails): subtemas permitidos, temas prohibidos, aplicación estricta del tema y el intervalo del recordatorio de tema (3–12 turnos).
-   **Acciones y hitos obligatorios del agente** (Mandatory agent actions & milestones): mínimo de dibujos en la pizarra, cuestionarios, entradas en el bloc de notas y ejercicios para los participantes (0–20 cada uno) y hasta 16 hitos obligatorios de 240 caracteres cada uno.

:::tip Haga la sesión de IA más útil: entregue el material adecuado
El agente solo responde bien lo que usted le entrega. Sin sus páginas o archivos, responde desde datos genéricos de entrenamiento, que pueden estar desactualizados o no servir para su producto. Con el material adecuado, explica su documentación, sigue sus pasos y evalúa desde su contenido.

- **No adjunte todo.** Añada solo las páginas que cubre cada sala. Los archivos adicionales cuestan más y distraen al agente.
- **Divida una guía en varias salas.** Una sala = una parte. Ejemplo: una guía de instalación se convierte en Sala 1 (páginas 1–3: conceptos), Sala 2 (solo la página 4: el paso difícil de configuración), Sala 3 (páginas 5–6: ejemplos). Ajuste el tema de cada sala a su parte.
- **Deje que recuerde.** El agente retoma desde el resumen de la última sesión, así la siguiente sala continúa en lugar de empezar de nuevo.
:::

### Qué cambia el modo de agente de IA

Una sala de agente de IA autónomo siempre habilita la pizarra, el bloc de notas compartido, las encuestas, el chat, los análisis y las salas de grupo, y desactiva obligatoriamente el cifrado de extremo a extremo (E2EE). Ignora el límite de participantes y los ajustes de bloqueo predeterminados de la sala, y **Moderador entra primero** (Moderator join first) no se aplica: la sesión comienza con el primer participante permitido. El interruptor **Ejecutar el agente de IA en esta sala** permanece oculto porque el agente siempre se ejecuta.

### Cómo unirse a una sala de agente de IA

Las salas de agente usan el mismo shortcode o enlace directo que cualquier otra sala. La página muestra el nombre del agente y el tema de la sesión con una insignia **Sesión de IA autónoma 1 a 1** (1-on-1 Autonomous AI Session), y el botón de acceso dice **Iniciar una sesión de IA** (Start AI Session). La sesión comienza al entrar: no hay un inicio de sesión de agente aparte, una URL de agente externa ni un paso adicional para comenzar.

Lo que necesita el visitante depende del modo de la sesión:

-   **Sesión abierta para cada usuario** (Open session for each user): cualquier visitante se une de inmediato, dentro del límite de sesiones simultáneas.
-   **Sesión controlada para usuarios seleccionados** (Controlled session for selected users): el visitante debe haber iniciado sesión y estar en la lista **Participantes permitidos** (Allowed participants). Los invitados ven un aviso que les pide iniciar sesión y los usuarios autenticados que no están en la lista son rechazados. Los moderadores nunca se rechazan: entran en la sala principal, tal como se describe en la nota anterior.

Los usuarios autenticados quedan vinculados a su cuenta de WordPress, de modo que el informe de la sesión se asocia a un usuario real. Las contraseñas de la sala siguen aplicándose por rol, y la tabla de grabaciones no se muestra en las páginas de salas de agente porque una sesión 1 a 1 no tiene grabación que mostrar.

### Límites y salvaguardas

-   **Duración de la sesión:** la sala puede solicitar hasta el máximo configurado en el sitio (60 minutos por defecto, con un tope máximo de 120 minutos). Esa misma duración limita el presupuesto de audio de la IA y el avatar.
-   **Simultaneidad:** el límite efectivo es el menor entre el ajuste de la sala y el máximo de todo el sitio.
-   **Acceso web:** requiere el interruptor global, la habilitación en la sala y solo URL HTTPS (hasta 32).
-   **Avatar:** requiere el interruptor global y **Habilitar un avatar parlante** (Enable a talking avatar) en la sala, y se ejecuta como máximo durante la duración de la sesión.
-   **Herramientas MCP:** solo servidores habilitados en los ajustes con el ámbito de agente de IA o compartido, y solo mientras **Habilitar servidores MCP** (Enable MCP servers) siga activo.

### Informes de sesión de IA

Abra **plugNmeet > Artefactos** (Artifacts), elija la sala y abra el artefacto que generó la sesión del agente. Su página de detalles muestra el **Informe de sesión de IA** (AI Session Report): agente, tema, hora de inicio y de fin, motivo de finalización, redirecciones por salirse del tema, duración, turnos, tokens totales y costo estimado, la puntuación general y el nivel de dominio, el resumen narrativo, las notas de la rúbrica, los conceptos dominados, practicados o con dificultades, los términos clave, la evaluación del cuestionario, el registro de progreso, la actividad en el espacio de trabajo (pizarra, bloc de notas y herramientas usadas), el plan de la siguiente sesión, el uso de tokens por rol y el uso del avatar. **Descargar Excel** (Download Excel) exporta el informe.

---

## 5. Gestión Post-Sesión

Después de que una reunión concluye, todos los activos generados se organizan de forma ordenada y son accesibles desde la página **plugNmeet > Salas** en su área de administración de WordPress. Desde la lista de salas, puede acceder a las **Grabaciones** y **Artefactos** de cada sesión.

### Gestión de grabaciones

![La página de gestión de grabaciones en el plugin de PlugNmeet para WordPress, mostrando opciones para descargar y fusionar archivos de video.](/img/wordpress/7.png)

La página de **Grabaciones** para cada sala le permite:
- Descargar y eliminar grabaciones.
- **Fusionar múltiples segmentos de grabación** en un único archivo MP4 continuo para una fácil distribución.

### Acceso a artefactos

![La página de gestión de artefactos en el plugin de PlugNmeet para WordPress, mostrando informes de análisis descargables y resúmenes de IA.](/img/wordpress/6.png)

La página de **Artefactos** contiene todos los demás archivos y datos generados durante la sesión. Esto incluye:
- **Informes de Análisis:** Descargue análisis completos post-reunión en formato Excel, detallando la participación de los asistentes, tiempo de habla, calidad de la conexión y más.
- **Resúmenes Generados por IA:** Acceda y descargue resúmenes de reuniones creados por la IA.
- **Archivos de Transcripción:** Descargue transcripciones de voz a texto del audio de la reunión.
- **Informes de Sesión de IA (beta)** (AI Session Reports): abra el artefacto de una sesión de agente 1 a 1 para ver su informe —puntuaciones, resumen narrativo, evaluación del cuestionario, registro de progreso, actividad en el espacio de trabajo, uso de tokens y uso del avatar— y expórtelo con **Descargar Excel** (Download Excel). Véase la [Sección 4](#4-salas-con-agente-de-ia).

![Detalles del artefacto](/img/wordpress/8.png)

---

## 6. Configuración avanzada

### Anulación de plantillas del plugin para desarrolladores de temas

Para una máxima flexibilidad, el plugin de plugNmeet permite a los desarrolladores de temas anular cualquiera de sus archivos de plantilla del front-end creando copias en el directorio de su propio tema. El plugin sigue la jerarquía de plantillas estándar de WordPress, buscando archivos en este orden:

1.  `[su-tema-hijo]/plugnmeet/`
2.  `[su-tema-padre]/plugnmeet/`
3.  `[directorio-del-plugin]/public/partials/` (el predeterminado)

**Cómo Anular:**

1.  **Localice el archivo original:** Encuentre la plantilla que quiere cambiar dentro del directorio `/wp-content/plugins/plugnmeet/public/partials/` del plugin.
2.  **Replique la estructura:** En la carpeta de su tema (preferiblemente un tema hijo), cree un directorio `plugnmeet`. Si el archivo original está en una subcarpeta (p. ej., `parts/`), cree también esa subcarpeta dentro de su directorio `plugnmeet`.
3.  **Copie y modifique:** Copie el archivo original a la nueva ubicación en su tema y personalícelo según sus necesidades.

**Ejemplo 1: Personalización Menor**
Para cambiar el diseño del formulario de acceso, copiaría:
`[dir-plugin]/public/partials/parts/login-form.php`
a
`[su-tema]/plugnmeet/parts/login-form.php`
y luego editaría el archivo en su tema.

**Ejemplo 2: Cambios Estructurales Mayores**
Para cambiar completamente la estructura general de la vista de la sala, puede anular el archivo de visualización principal. Copie:
`[dir-plugin]/public/partials/plugnmeet-public-display.php`
a
`[su-tema]/plugnmeet/plugnmeet-public-display.php`
Esto le permite añadir divs contenedores personalizados, cambiar el orden de las partes de la plantilla o incluso cargar condicionalmente diferentes partes basándose en su propia lógica.

### Hooks para desarrolladores

El plugin dispara un hook de acción `plugnmeet_webhook_data`, permitiéndole procesar datos de eventos en tiempo real de sus reuniones. Puede conectarse a este hook en el archivo `functions.php` de su tema o en un plugin personalizado.

```php
add_action( 'plugnmeet_webhook_data', 'mi_manejador_webhook_plugnmeet', 10, 1 );

function mi_manejador_webhook_plugnmeet( $data ) {
  // Procesa los datos del webhook aquí
  // p. ej., registrar en un archivo, enviar a un CRM, etc.
}
```

---

## 7. Seguridad y privacidad

La seguridad es una fortaleza central de la plataforma plugNmeet.
*   **Control de Datos:** Como usted controla el servidor (ya sea autoalojado o a través de nuestro servicio en la nube privado), usted controla sus datos.
*   **Alojamiento On-Premises:** Para una máxima privacidad, el servidor de código abierto de plugNmeet puede instalarse en su propio hardware local, asegurando que los datos sensibles nunca salgan de su red. Esto es ideal para organizaciones con estrictas necesidades de cumplimiento de datos (p. ej., GDPR, HIPAA).
*   **Cifrado:** Toda la comunicación está cifrada de forma predeterminada usando estándares WebRTC. Para una máxima seguridad, puede habilitar el **Cifrado de Extremo a Extremo (E2EE)** para sus reuniones. En las salas con agente de IA autónomo, E2EE se desactiva obligatoriamente.
*   **Credenciales de IA:** los valores BYOK guardados en **plugNmeet > Ajustes** (Settings), como la clave del proveedor de IA personalizado, la clave de API del avatar y los encabezados MCP, se almacenan en texto plano en la tabla de opciones de WordPress. Restrinja en consecuencia el acceso de administrador.
