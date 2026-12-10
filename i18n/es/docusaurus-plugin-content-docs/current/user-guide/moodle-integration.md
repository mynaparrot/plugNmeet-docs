---
title: Plugin de plugNmeet para Moodle | Añade Videoconferencias a Moodle
description: Cómo instalar y configurar el plugin de plugNmeet para Moodle para añadir una actividad de videoconferencia en vivo a tus cursos y clases online.
keywords: [moodle, plugin, integración moodle, videoconferencia moodle, aula virtual, clase en línea, e-learning, webrtc moodle, videoconferencia código abierto]
sidebar_position: 5
sidebar_label: Integración con Moodle
---

# Cómo añadir una actividad de videoconferencia a Moodle con plugNmeet

Bienvenido a la guía definitiva para integrar **plugNmeet**, una potente plataforma de **videoconferencia Moodle** de código abierto, en sus cursos Moodle. Este documento proporciona un recorrido exhaustivo, desde la configuración inicial hasta el aprovechamiento de funciones avanzadas, asegurando que pueda construir una experiencia de **aula virtual** fluida y atractiva. Con este **software de videoconferencia gratuito**, puede organizar **clases en línea en vivo**, seminarios web y reuniones sin salir de su sitio Moodle.

---

## 1. Introducción: Por qué plugNmeet es la mejor opción para Moodle

plugNmeet no es solo otra herramienta de videoconferencia; es una solución completa de **aula virtual** construida para una profunda integración con Moodle.

-   **Experiencia Nativa sin Interrupciones**: El aula se carga directamente dentro de su diseño de Moodle. Para sus estudiantes y profesores, se siente como una parte natural de su sitio, no una herramienta de terceros. Esto impulsa la adopción por parte del usuario y reduce la confusión.
-   **Código Abierto y Gratuito**: Como una solución líder de **videoconferencia de código abierto**, plugNmeet le otorga la propiedad completa. Usted controla sus datos, su infraestructura y sus costos.
-   **Profunda Integración con Moodle**: plugNmeet se conecta directamente a los sistemas centrales de Moodle, incluyendo el calendario, la finalización de actividades, la calificación y los permisos de usuario, para una experiencia verdaderamente integrada.
-   **Conjunto de Funciones Enriquecido**: Está repleto de herramientas diseñadas para la educación, incluyendo una pizarra interactiva, salas de grupo, encuestas en vivo y análisis avanzados.
-   **Personalización Inigualable**: Personalice toda el aula virtual —desde logotipos y colores hasta el propio diseño— para que coincida perfectamente con la identidad de su institución.

---

## 2. Instalación y configuración

Para empezar con plugNmeet, su administrador de Moodle debe instalar el plugin y conectarlo a un servidor plugNmeet. Esta sección cubre la instalación y configuración del plugin de Moodle en sí.

### Paso 2.1: Instalar el plugin plugNmeet Moodle

1.  Descargue la última versión del plugin desde el [Directorio de Plugins de Moodle](https://moodle.org/plugins/mod_plugnmeet) o el [repositorio oficial de GitHub](https://github.com/mynaparrot/moodle-mod_plugnmeet).
2.  Inicie sesión en su sitio Moodle como administrador.
3.  Navegue a `Administración del sitio > Plugins > Instalar plugins`.
4.  Suba el archivo ZIP del plugin y haga clic en **"Instalar plugin desde el archivo ZIP"**.
5.  Moodle verificará el plugin y le pedirá que **"Actualice la base de datos de Moodle ahora"**. Proceda con la actualización.

### Paso 2.2: Configurar la conexión del plugin

Este es el paso más crítico. Necesita indicarle a Moodle cómo conectarse a su servidor plugNmeet. Su administrador de servidor le proporcionará las credenciales necesarias.

1.  Después de la instalación, será dirigido a la página de configuración. También puede encontrarla más tarde en `Administración del sitio > Plugins > plugNmeet`.
2.  **Configuración de la API**:
    -   **URL del Servidor**: Introduzca la URL completa de su servidor plugNmeet (por ejemplo, `https://pnm.sudominio.com`).
    -   **Clave API**: Introduzca la `PLUGNMEET_API_KEY` proporcionada por su administrador de servidor.
    -   **Secreto API**: Introduzca el `PLUGNMEET_SECRET` proporcionado por su administrador de servidor.
3.  **Método de Carga del Cliente**:
    -   Elija **Remoto (Incrustado)**. Esta es la configuración recomendada para una experiencia fluida y de marca blanca donde el aula se carga dentro de su página de Moodle.
    -   `Redireccionar` es una opción de respaldo que envía a los usuarios a la interfaz predeterminada del servidor plugNmeet, lo cual no es ideal para la marca.
4.  **Guardar cambios**. El plugin intentará conectarse al servidor. Si tiene éxito, ¡está listo para empezar! Si no, verifique sus credenciales y la URL del servidor.

![Captura de pantalla de la página de configuración de administración de Moodle con campos para las credenciales de la API y el método de carga del cliente resaltados.](/img/moodle/moodle_1.png)

---

## 3. Creación y gestión de una sesión en vivo

Añadir una videoconferencia a un curso es sencillo.

1.  Navegue al curso de Moodle donde desea añadir la sesión.
2.  Active el **Modo de edición**.
3.  En la sección deseada, haga clic en **Añadir una actividad o recurso**.
4.  Seleccione **plugNmeet** del selector de actividades. Será dirigido a la página de configuración de la actividad.

![añadir actividad plugnmeet](/img/moodle/moodle_2.png)

### Opciones de configuración detalladas

Este formulario le otorga un control granular sobre cada aspecto de la sesión.

-   **Configuración General**:
    -   **Título de la Sala**: El nombre de su sesión (por ejemplo, "Seminario Semanal de Biología"). Esto es lo que verán los estudiantes.
    -   **Modo de actividad**: Aparece justo debajo del título de la sala en cuanto el agente de IA está habilitado en todo el sitio. Mantenga **Conferencia web en vivo (estándar)** para una sala normal que además puede incluir al agente como cotutor, o elija **Tutor autónomo de IA (sala de estudio 1 a 1)** para que la actividad funcione como una sala de estudio privada con IA. Consulte la [sección 5](#5-actividades-con-agente-de-ia-y-tutor-de-ia).
    -   **Mensaje de Bienvenida**: Un mensaje personalizado que aparece en el chat cuando los usuarios se unen. Ideal para publicar una agenda o instrucciones.
    -   **Máximo de Participantes**: Limita el número de usuarios que pueden unirse a la sesión.

-   **Funciones de la Sala (Sección Colapsable)**:
    -   **El moderador debe unirse primero**: Evita que los estudiantes inicien la sesión sin un profesor presente.
    -   **Silenciar al inicio**: Una excelente herramienta de gestión del aula para asegurar un comienzo tranquilo de la sesión.
    -   **Permitir Compartir Pantalla / Cámaras Web**: Habilite o deshabilite estas funciones principales. Incluso puede configurarlo como "Solo cámaras web del administrador" para un seminario web estilo presentación.
    -   **Permitir salas de grupo / Máx. de salas de grupo**: Permite a la persona moderadora dividir la sesión en grupos pequeños. Defina el número máximo de salas que pueda necesitar.
    -   **Preasignar salas desde los grupos del curso**: Al activarla, cada grupo del curso de Moodle se convierte automáticamente en una sala de grupo: el título es el nombre del grupo y sus miembros quedan preasignados. Requiere servidor plugNmeet v2.5.0+ y plugin de Moodle v3.0.13+. Surte efecto desde el siguiente inicio de sesión; la persona moderadora aún puede reorganizar las salas en directo.
    -   **Permitir encuestas**: Habilita encuestas y cuestionarios en directo en la sesión. Es necesario si desea enviar encuestas desde preguntas del cuestionario de Moodle durante la clase en vivo (ver más abajo).

-   **Funciones de Grabación**:
    -   **Permitir Grabación**: Interruptor maestro para habilitar/deshabilitar todos los tipos de grabación.
    -   **Permitir Grabación en la Nube**: Habilita la grabación directamente en el servidor. Esta es la opción más común y útil.
    -   **Habilitar Grabación en la Nube de Inicio Automático**: La sesión comenzará a grabarse automáticamente tan pronto como se una la primera persona.

-   **Configuración de Bloqueo Predeterminada**:
    -   Estas configuraciones establecen el estado *inicial* de los bloqueos de la sala para los participantes (no para los moderadores).
    -   Para un aula segura de forma predeterminada, puede **Bloquear Compartir Pantalla**, **Bloquear Pizarra** y **Bloquear Bloc de Notas Compartido**. Los participantes tendrán que pedir permiso (levantar la mano) para usar estas herramientas.

-   **Disponibilidad**:
    -   **Disponible desde**: Establece la hora de inicio de la sesión. Esto crea automáticamente un evento en el Calendario de Moodle, convirtiéndolo en una herramienta crucial para programar su **seminario web o clase de Moodle**.
    -   **Fecha límite**: Establece la hora de finalización. Después de esta hora, el botón "Unirse" desaparecerá.

---

## 4. Funciones en la sala para clases en línea atractivas

plugNmeet está repleto de herramientas para fomentar la interacción y la colaboración.

-   **Pizarra Interactiva**: Una potente herramienta para la colaboración en tiempo real. Puede dibujar, escribir texto, subir y anotar PDFs/presentaciones, y trabajar junto con los estudiantes.
-   **Compartir Pantalla**: Comparta su pantalla completa, una sola ventana de aplicación o una pestaña del navegador con resolución de alta calidad.
-   **Salas de grupo**: Divida su sesión principal en grupos más pequeños y privados para discusiones enfocadas o trabajo en proyectos. Los moderadores pueden moverse entre salas y transmitir mensajes a todos. Con los grupos del curso de Moodle, las salas pueden preasignarse automáticamente (ver más abajo).
-   **Encuestas**: Cree encuestas sobre la marcha para involucrar a los estudiantes, verificar la comprensión o votar sobre temas. Los resultados se pueden publicar en vivo. El profesorado también puede enviar una encuesta directamente desde una pregunta del cuestionario o del banco de preguntas a la sala en vivo (ver más abajo).
-   **Bloc de Notas Compartido**: Un editor de texto colaborativo simple y en tiempo real para tomar notas compartidas.
-   **Funciones Impulsadas por IA**: Si están habilitadas en el servidor, puede acceder a:
    -   **Transcripción y Traducción en Vivo**: Obtenga una transcripción en tiempo real de la conversación, que los usuarios pueden traducir a su idioma preferido.
    -   **Resumen de Reuniones con IA**: Genere y descargue automáticamente un resumen de los puntos clave de la reunión.
    -   **Agente de IA / tutor**: Un agente de voz puede unirse a una sala de conferencias como cotutor o convertir toda la actividad en una sala de estudio privada 1 a 1. Consulte la [sección 5](#5-actividades-con-agente-de-ia-y-tutor-de-ia).

---

## 5. Actividades con agente de IA y tutor de IA

:::warning Importante para administradores
-   **Profesores, administradores y moderadores siempre empiezan en la sala principal.** Entran primero en la sala principal de la conferencia, incluso cuando su ID de usuario figura en la lista de estudiantes asignados. Desde allí pueden ver las sesiones activas y unirse a una de ellas, incluida su propia sesión asignada.
-   **Los estudiantes asignados pasan directamente a su propia sesión de tutoría 1 a 1.** En una sesión controlada, el estudiante que no está asignado queda rechazado.
-   **Cada participante tiene su propia sesión individual con el agente de IA.** Los participantes entran directamente en ella; los administradores pueden abrir cualquier sesión activa desde la sala principal para observar y ayudar.
-   **Un administrador en la sala principal es observador, no el participante asignado.** El micrófono, el chat privado y el chat con IA no están disponibles; el chat público sí. Los controles de agente de moderador siguen disponibles.
:::

:::info Disponibilidad del agente de IA (beta)
El agente de IA de plugNmeet sigue en **beta** y aún no se ha publicado para disponibilidad general. Todo lo que se describe en esta sección corresponde a la implementación beta del plugin de Moodle y puede cambiar antes del lanzamiento general. Consulte la [descripción general del agente de IA](/docs/ai-agent/overview) y la [guía para educadores](/docs/ai-agent/educator-guide).
:::

El agente de IA es un tutor de voz en tiempo real que se ejecuta en su servidor plugNmeet. Moodle permite usarlo de dos maneras: como tutor de apoyo dentro de una conferencia estándar o mediante el modo de actividad **tutor autónomo de IA**, que convierte la actividad en una sala de estudio privada 1 a 1.

### Requisitos previos y ajustes del sitio

El agente no puede iniciarse sin el soporte del servidor. Su servidor plugNmeet debe tener habilitado el servicio de Agente de IA (Insights), ya sea a través del servicio de IA alojado de plugNmeet o con las credenciales de su propio proveedor de IA.

Utilice una versión del plugin de Moodle que incluya la página de ajustes de IA. Los administradores del sitio pueden establecer los valores predeterminados y los límites en `Site administration > Plugins > plugNmeet > AI Agent & Tutor`.

-   **Habilitar agente de IA** (Enable AI Agent): Activado de forma predeterminada. Si se desactiva, se ocultan los controles del agente y del tutor de IA en los ajustes de la actividad y se elimina el agente de los metadatos de la sala, de modo que no puede iniciarse ninguna sesión de IA.
-   **Máximo de sesiones de IA simultáneas** (Maximum concurrent AI sessions): El límite superior que el profesorado puede permitir en una actividad (16 de forma predeterminada).
-   **Duración predeterminada y máxima de la sesión de IA** (Default / maximum AI session duration): La duración precargada en las actividades nuevas (30 minutos de forma predeterminada) y el valor máximo que puede establecer el profesorado (60 de forma predeterminada, con un tope máximo de 120).
-   **Permitir el acceso web globalmente** (Allow web fetch globally): Interruptor maestro del acceso web. Si está desactivado, ninguna actividad puede habilitarlo.
-   **Credenciales opcionales del proveedor (BYOK)**: Proveedor de IA personalizado (Google Gemini u OpenAI), modelos de tiempo real, de delegación y de resumen, endpoint y cabecera de autorización, además de un proveedor de avatar parlante (Beyond Presence, Anam, Simli) con su propio ID de avatar y su clave. Estos secretos permanecen en los ajustes del sitio y nunca se escriben en los metadatos de la sala.
-   **Servidores MCP externos** (External MCP servers): Hasta dos servidores MCP por HTTPS con cabeceras opcionales, un filtro de herramientas permitidas y un ámbito de aplicación (agente de IA, chat de texto o compartido).

### Modos de actividad

Cuando el agente de IA está habilitado en todo el sitio, los ajustes de la actividad incorporan un selector **Modo de actividad** bajo el título de la sala. En la interfaz en inglés, sus opciones se denominan *Live Web Conference (Standard)* y *AI Autonomous Tutor (1-on-1 Study Room)*.

-   **Conferencia web en vivo (estándar)**: Una sala normal con todas las funciones de sala, grabación, chat y bloqueo. El agente se une como cotutor dentro de la sala solo cuando marca **Habilitar IA** en **Insights y funciones de IA** *y* **Habilitar agente de IA / cotutor** en **Ajustes del tutor y agente de IA**.
-   **Tutor autónomo de IA (sala de estudio 1 a 1)**: La actividad funciona como una sala de estudio privada con IA. Se ocultan los ajustes propios de la conferencia, incluidos el máximo de participantes, la duración de la sala, la obligación de que el moderador se una primero y los ID de usuario generados automáticamente. Se requiere un tema de la lección y unas instrucciones.

En las actividades de conferencia, el agente funciona siempre en el modo de conferencia estándar (modo de sesión 0): la configuración de sesiones autónomas y la asignación de participantes solo se aplican a las actividades de tutor de IA. Las salas de tutor de IA se crean con los análisis y las herramientas de trabajo que el tutor necesita (pizarra, bloc de notas compartido, encuestas y chat) habilitados, y con el cifrado de extremo a extremo desactivado.

### Modos de sesión del tutor de IA

En las actividades de tutor de IA, elija cómo se asignan las sesiones privadas de la sala:

-   **Sesión abierta para cada usuario** (predeterminado): cada participante que entra recibe su propia sesión, que se inicia de forma automática. El número de sesiones simultáneas se limita con **Máximo de sesiones de IA simultáneas** (de 1 al límite del sitio, precargado con el menor valor entre 5 y dicho límite). Habilitar el acceso de invitados fuerza este modo.
-   **Sesión controlada para estudiantes seleccionados**: solo reciben sesión los estudiantes que asigne. Seleccione hasta **32** usuarios matriculados (el selector solo muestra usuarios con `mod/plugnmeet:view`); utilice **Seleccionar todo**, **Borrar todo** o **Añadir grupo del curso** para completar la lista con rapidez. Se requiere al menos un estudiante y no se pueden asignar invitados. La lista se envía al servidor plugNmeet junto con la sala, que inicia sesiones solo para esos estudiantes.

En las salas de tutor de IA, los estudiantes y demás participantes no necesitan esperar a que se una un moderador humano: cualquier usuario al que se le permita entrar en la actividad puede abrir la sala, incluidos los invitados con un enlace de invitado válido. Es intencional, porque el agente es el anfitrión de la sesión.

### Configuración del agente

La sección **Ajustes del tutor y agente de IA** configura el agente en cada actividad:

-   **Nombre visible del agente** (`AI Tutor` de forma predeterminada): el nombre que ven los estudiantes en la página de la actividad y en la sala.
-   **Tema de la lección** (obligatorio, 200 caracteres como máximo) e **Instrucciones (prompt del sistema)** (obligatorias): de qué trata la sesión y cómo debe enseñar el tutor.
-   **Plantilla de tutor**: tutor de pizarra para materias STEM, tutor de idiomas o preparador de exámenes. Al elegir una plantilla se rellena el campo de instrucciones tras un mensaje de confirmación; **Personalizada** le permite escribir las suyas.
-   **Permisos de herramientas** (todos activados de forma predeterminada): escritura en la pizarra, captura visual de la pizarra, creación de encuestas y cuestionarios, escritura en el bloc de notas y mensajes de chat.
-   **Acceso web**: **Permitir la obtención de contenido web** está desactivado de forma predeterminada y solo se ofrece cuando el acceso web está habilitado en todo el sitio, con una lista opcional de fuentes de conocimiento permitidas. Añada **archivos de conocimiento** (PDF, Word, Excel, PowerPoint, PNG, JPG, JPEG o WebP, hasta 10 MB cada uno, como máximo 20 fuentes incluyendo URL) o **URL de conocimiento** (páginas HTTPS o enlaces directos a archivos) — el servidor de plugNmeet los descarga y los lee para el agente.
-   **Límites del tema**: exigir estrictamente el tema de la lección (activado de forma predeterminada), subtemas permitidos, temas prohibidos y frecuencia con la que la conversación se reconduce al tema (cada 3 a 12 turnos; 6 de forma predeterminada).
-   **Idioma y voz**: códigos de idioma hablado, de destino y de instrucciones, un nombre de voz y la velocidad del habla (0,5–2,0).
-   **Duración máxima de la sesión (minutos)**: un único límite controla la sesión de IA, el audio de IA y el avatar parlante, desde 1 minuto hasta el límite del sitio (tope máximo de 120).
-   **Recordar el progreso del estudiante entre sesiones** (activado de forma predeterminada): el contexto de la sesión anterior se envía junto con la próxima sesión del estudiante, de modo que el tutor continúa donde el estudiante se quedó.
-   **Usar la puntuación del tutor de IA para el libro de calificaciones** (activado de forma predeterminada en las actividades de tutor de IA): la mejor puntuación de la sesión de IA pasa a ser la calificación en lugar del progreso de asistencia.
-   **Avatar parlante**: disponible solo cuando la administración lo permite. Los minutos de vídeo del avatar se facturan por separado del audio de IA y del uso de tokens.
-   **Acciones e hitos obligatorios del agente** (avanzado): con qué frecuencia debe el tutor dibujar en la pizarra, lanzar cuestionarios, escribir notas y proponer ejercicios (cada valor de 0 a 20), además de los hitos requeridos (hasta 16 entradas de 240 caracteres). Déjelos en 0 o vacíos para omitirlos. Solo se envía una cuota para una herramienta que usted haya permitido.

:::tip Haga la sesión de IA más útil: entregue las páginas adecuadas
El tutor solo enseña bien lo que usted le entrega. Sin su material, responde desde datos genéricos de entrenamiento, que pueden estar desactualizados o no servir para su curso. Con las páginas adecuadas, enseña su capítulo, sigue sus pasos y evalúa desde su material.

- **No suba todo el libro.** Adjunte solo las páginas que cubre cada clase. Los archivos adicionales cuestan más (el servidor lee y prepara cada archivo) y distraen al tutor.
- **Divida un capítulo en varias actividades.** Una actividad = una parte. Ejemplo: el capítulo 5 sobre fracciones se convierte en Actividad 1 (páginas 1–3: qué es una fracción), Actividad 2 (solo la página 4: sumar fracciones — más difícil, así que tiene su propia sesión), Actividad 3 (páginas 5–6: problemas). Ajuste el tema de cada actividad a su parte.
- **Mantenga la historia.** Active **Recordar el progreso del estudiante entre sesiones**, para que la siguiente actividad sepa lo ya enseñado sin releer esas páginas. Así el tutor continúa en lugar de empezar de nuevo.
:::

### La experiencia del estudiante

1.  La página de la actividad muestra un aviso de IA con el nombre del agente y el tema de la lección en lugar del panel de sesión en vivo.
2.  Los estudiantes de una actividad de tutor de IA ven **Iniciar sesión de tutoría con IA** la primera vez y **Continuar la sesión de tutoría con IA** en cuanto existe un resumen de sesión para ellos.
3.  Al pulsar el botón se solicita un token de acceso y la sala se abre en una pestaña nueva. La sesión del tutor se inicia de forma automática: no hay que esperar a ningún moderador ni el agente necesita un inicio de sesión aparte.
4.  Los estudiantes nunca ven el panel en vivo de la actividad en las actividades de tutor de IA; solo lo ven los usuarios con `mod/plugnmeet:manage`. La carga a la pizarra y "Añadir encuesta desde el cuestionario" pertenecen a las actividades de conferencia y aquí están ocultas.
5.  Los invitados entran con un enlace de invitado válido cuando el acceso de invitados está habilitado en la actividad y siempre obtienen una sesión abierta propia.

### Informes, finalización y calificaciones

Los informes de las sesiones de IA se basan en el resumen de la sesión que el servidor genera al terminar cada sesión:

-   El webhook de Moodle incorpora cada resumen a las estadísticas de la actividad del estudiante: sesiones completadas, mejor puntuación y duración de la sesión, además de las señales de encuestas, pizarra y micrófono. Cada artefacto se cuenta una sola vez.
-   La **finalización de actividad** incorpora dos reglas: **Sesión de tutoría con IA completada** y **Puntuación mínima de IA** (0–100). Solo aparecen en las actividades que realmente utilizan un agente.
-   El informe de asistencia del profesorado añade las columnas **Sesiones de IA completadas** y **Mejor puntuación de IA**, y la vista de asistencia de cada estudiante muestra el último informe de dominio (puntuación, mejor puntuación, nivel de dominio, conceptos dominados, practicados y con dificultades, precisión en los cuestionarios, próximo enfoque y actividad de preparación recomendada) junto con un aviso de continuidad.
-   La pestaña **Artefactos** incluye el resumen de la sesión del tutor de IA con un informe de dominio (resumen narrativo, notas de la rúbrica, evaluación del cuestionario, actividad en el espacio de trabajo, uso de tokens y de avatar con el costo estimado, registro de progreso y el plan para la siguiente sesión), además de los artefactos de transcripción del agente de IA, uso del agente de IA y uso del avatar del agente de IA.
-   Los usuarios con la capacidad `mod/plugnmeet:downloadanalyticsreport` o `mod/plugnmeet:downloadartifacts` pueden descargar el resumen de IA como informe XLSX. La descarga del JSON sin procesar está restringida a los usuarios autorizados para consultar los análisis.
-   Las actividades de tutor de IA ocultan los elementos de progreso de levantar la mano y de activar la cámara web, porque el agente no los utiliza.

### Controles de acceso y límites

-   **Capacidades**: `mod/plugnmeet:view` controla el acceso a la actividad, `mod/plugnmeet:manage` el panel del profesorado, y `mod/plugnmeet:viewartifacts`, `downloadartifacts` y `downloadanalyticsreport` los informes de IA.
-   **Acceso de invitados**: sigue sujeto al interruptor global del sitio y a la casilla de cada actividad. En las actividades de tutor de IA, el acceso de invitados fuerza el modo de sesión abierta, ya que los invitados nunca pueden ser usuarios controlados.
-   **Límites estrictos** que aplica el plugin: 32 estudiantes asignados por sesión controlada; sesiones simultáneas limitadas por el ajuste del sitio; de 1 a 120 minutos por sesión; tema de la lección de 200 caracteres; reconducción al tema cada 3 a 12 turnos; de 0 a 20 por acción obligatoria; 16 hitos de 240 caracteres; dos servidores MCP, solo por HTTPS y con hasta 16 cabeceras.
-   **Cifrado**: las salas de tutor de IA se crean con el cifrado de extremo a extremo desactivado, porque el servidor tiene que procesar el audio.
-   Puesto que esta integración está en beta, pruebe las sesiones de IA, las reglas de finalización y las calificaciones en un curso de prueba antes de utilizarlas para una evaluación real.

---

## 6. Análisis avanzados, asistencia y seguimiento de finalización

La integración de plugNmeet con Moodle proporciona información inigualable sobre la participación de los estudiantes.

### Informe de asistencia acumulativa

A diferencia de las herramientas que solo informan sobre una sola sesión, plugNmeet agrega datos de *todas* las sesiones dentro de una única actividad de Moodle.

-   **Para Profesores**: Acceda al informe de **Asistencia** desde la página de la actividad para ver un resumen de la participación total de cada estudiante. Esto incluye el tiempo total asistido, si levantaron la mano, enviaron mensajes de chat, etc.
-   **Para Estudiantes**: Los estudiantes tienen su propio panel de control de autoservicio donde pueden ver su estado de asistencia y seguir su propio compromiso con los requisitos de la actividad.

![Captura de pantalla del informe de asistencia del profesor, que muestra una lista de estudiantes con su estado y métricas de participación.](/img/moodle/moodle_3.png)
![Captura de pantalla del informe de asistencia del estudiante, que muestra sus métricas de participación.](/img/moodle/moodle_4.png)

### Finalización de actividad avanzada

Esta es una de las características más potentes para las **aulas virtuales de Moodle**. Puede establecer reglas de finalización altamente específicas y automatizadas basadas en la participación activa.

1.  En la configuración de la actividad, vaya a la sección **Finalización de actividad**.
2.  Establezca el **Seguimiento de finalización** en "Mostrar la actividad como completada cuando se cumplan las condiciones".
3.  Marque las casillas de los criterios que desea aplicar. Ejemplos:
    -   Requerir que los estudiantes asistan durante un total acumulado de **45 minutos**.
    -   Requerir que los estudiantes **envíen al menos un mensaje de chat**.
    -   Requerir que los estudiantes **activen su cámara web** al menos una vez.

En las actividades que utilizan el agente de IA aparecen dos criterios adicionales: **Sesión de tutoría con IA completada** y **Puntuación mínima de IA** (0–100). Consulte la [sección 5](#5-actividades-con-agente-de-ia-y-tutor-de-ia).

Este sistema va más allá de la visualización pasiva y fomenta un compromiso activo y medible.

![Captura de pantalla de la configuración de finalización de actividad, con reglas personalizadas de plugNmeet como "completionminutes" y "completionchatmessages" marcadas.](/img/moodle/moodle_5.png)

---

## 7. Monitoreo e interacción de sesiones en tiempo real

### Panel de control en vivo en la actividad

Una vez que una sesión está en vivo, los profesores y moderadores obtienen acceso a un panel de control en tiempo real directamente en la página de actividad de Moodle. Esta potente herramienta proporciona una visión general del estado de la sesión y permite la interacción directa. Puede ver instantáneamente:

*   **Lista de Participantes en Vivo**: Una lista de todos los usuarios actualmente en la sesión.
*   **Estado de la Actividad**: Vea quién tiene su cámara web o micrófono activo.
*   **Resumen de la Sesión**: Un resumen de las métricas clave, incluyendo el recuento de participantes, el estado de la grabación y los medios activos.

Estos datos en vivo permiten a los moderadores gestionar el aula de manera efectiva sin tener que cambiar constantemente entre ventanas.

![Captura de pantalla de las sesiones en vivo activas con detalles de los participantes.](/img/moodle/moodle_7.png)

### Subir a la pizarra desde Moodle

Mientras una sesión está en curso, los administradores y profesores pueden subir archivos directamente a la pizarra desde el repositorio de archivos de Moodle. Esta función agiliza el proceso de compartir materiales del curso sin salir del aula virtual.

1.  Desde el panel de control en vivo en la página de actividad de Moodle, haga clic en el nuevo botón **"Subir a la Pizarra"**.
2.  Esto abrirá el conocido selector de archivos de Moodle.
3.  Puede seleccionar un archivo existente de los archivos de su curso.
4.  Una vez seleccionado, el archivo se añade automáticamente a la lista de archivos de la pizarra dentro de la sesión en vivo, listo para que lo presente a la clase.

![Captura de pantalla del selector de archivos de Moodle que se utiliza para subir un archivo a la pizarra.](/img/moodle/moodle_11.png)

### Añadir encuesta desde el cuestionario o banco de preguntas (en vivo)

Mientras una sesión está en curso, el profesorado puede enviar una encuesta a la sala en directo directamente desde una pregunta del cuestionario o del banco de preguntas de Moodle, gracias a la [API de creación de encuestas](/docs/api/room/create-poll). Requiere servidor plugNmeet v2.5.0+ y plugin de Moodle v3.0.13+.

1.  Desde el panel en vivo en la página de la actividad de Moodle, pulse **«Añadir encuesta desde el cuestionario»** (visible solo mientras la sala está activa).
2.  Elija la fuente: un **cuestionario** del curso o una categoría del **banco de preguntas**.
3.  Seleccione una pregunta compatible (opción múltiple de respuesta única o verdadero/falso).
4.  Elija el modo: **Cuestionario** (la respuesta correcta se muestra al finalizar) o **Votación** (solo recoge respuestas), además de **voto anónimo** y **cierre automático** (minutos, máx. 60).
5.  Confirme: la encuesta aparece de inmediato en la sala en vivo y el alumnado puede votar al instante. La persona moderadora la gestiona como cualquier otra encuesta (cerrar, publicar resultados, reabrir).

La votación también cuenta para la finalización en Moodle: active **Votó en la encuesta** en los ajustes de finalización de la actividad para exigir la participación.

### Salas de grupo preasignadas desde los grupos del curso

En lugar de repartir al alumnado a mano, deje que los grupos de Moodle hagan el trabajo. Requiere servidor plugNmeet v2.5.0+ y plugin de Moodle v3.0.13+.

1.  En los ajustes de la actividad, bajo **Funciones de la sala**, active **Preasignar salas desde los grupos del curso**.
2.  Asegúrese de que el curso tenga grupos con miembros (por ejemplo, en `Participantes > Grupos` del curso).
3.  Desde el siguiente inicio de sesión, cada grupo se convierte en una sala de grupo: el título es el nombre del grupo y sus miembros quedan asignados automáticamente. Quienes no pertenezcan a ningún grupo quedan sin asignar para que la persona moderadora los coloque en directo.
4.  La persona moderadora aún puede reorganizar, eliminar, enviar mensajes, ampliar o finalizar salas desde el panel de gestión dentro de la reunión.

Nota: los detalles de la sala se fijan al iniciarse la sesión, de modo que los cambios en los grupos se aplican a la siguiente sesión, no a la que está en curso.

### Informe de sesiones activas en todo el sitio (extracción de datos del administrador)

Para los administradores, plugNmeet ofrece una "extracción de datos en vivo" en tiempo real de todas las sesiones activas en todo el sitio de Moodle. Esta es una herramienta esencial para monitorear la actividad en todo el sitio.

-   **Cómo Acceder**: Un administrador puede añadir un enlace personalizado a su panel de administración o simplemente navegar a `https://susitiomoodle.com/mod/plugnmeet/index.php`.
-   **Lo que Muestra**: El informe muestra una lista de todas las salas actualmente en funcionamiento, mostrando el título de la sala, el curso, el número de participantes y la duración de la sesión. Esto permite a los administradores ver de un vistazo cómo se está utilizando el sistema de **videoconferencia de Moodle**.

![Captura de pantalla del Informe de Salas Activas, que muestra una tabla de sesiones en vivo con recuentos de participantes.](/img/moodle/moodle_6.png)

---

## 8. Gestión de grabaciones y artefactos Post-Sesión

Todos los archivos generados durante sus sesiones están perfectamente organizados y accesibles directamente desde la página de actividad de Moodle.

### Pestaña grabaciones
Aquí puede encontrar todas las grabaciones en la nube. Los profesores pueden:
-   Reproducir la grabación.
-   Controlar la visibilidad (mostrar/ocultar a los estudiantes).
-   Descargar el archivo de grabación.
-   Eliminar la grabación.

![Captura de pantalla de las Grabaciones Activas.](/img/moodle/moodle_8.png)

### Fusionar múltiples grabaciones

Si una sesión se grabó en varios segmentos, ahora puede fusionarlos fácilmente en un solo video continuo directamente desde la interfaz de Moodle.

1.  Navegue a la pestaña **Grabaciones** de la actividad plugNmeet.
2.  Verá casillas de verificación junto a cada grabación. Seleccione las grabaciones en el orden específico en que desea que aparezcan en el video final.
3.  Haga clic en el botón **"Fusionar Grabaciones"** que aparece en la parte inferior de la lista.
4.  Una ventana emergente de confirmación mostrará la lista de IDs de grabación que está a punto de fusionar, verificando la secuencia de su selección.
5.  Confirme la acción para iniciar el proceso de fusión. La nueva grabación fusionada aparecerá en la lista una vez que esté lista.

![Captura de pantalla de la lista de grabaciones de Moodle con casillas de verificación y un botón de fusión, que muestra la ventana emergente de confirmación de fusión.](/img/moodle/moodle_12.png)

### Pestaña artefactos
Esta pestaña contiene todos los demás archivos generados por la sesión, regidos por los permisos de Moodle. Esto incluye:
-   Resúmenes de reuniones generados por IA.
-   Archivos de transcripción (por ejemplo, VTT, SRT).
-   Informes detallados de análisis por sesión en formato JSON.

![Captura de pantalla de los Artefactos.](/img/moodle/moodle_9.png)

![Captura de pantalla de los Análisis.](/img/moodle/moodle_10.png)

---

## 9. Seguridad y privacidad

plugNmeet está diseñado pensando en la seguridad para instituciones educativas.

-   **Permisos Basados en Roles**: El plugin respeta los roles de Moodle. Por ejemplo, solo los usuarios con la capacidad `mod/plugnmeet:viewrecordings` pueden ver la pestaña de grabaciones. El Informe de Salas Activas también está protegido por una capacidad específica (`mod/plugnmeet:viewactiveroomsreport`).
-   **Seguro de forma predeterminada**: Utilice la **Configuración de Bloqueo Predeterminada** en su actividad para crear un entorno controlado donde los estudiantes deben solicitar permiso para compartir su pantalla o pizarra.
-   **Cifrado de Extremo a Extremo (E2EE)**: Para máxima seguridad, puede habilitar E2EE para sus sesiones. Las salas de tutor de IA son la excepción: se crean con el E2EE desactivado, porque el servidor de IA tiene que procesar el audio.
-   **Control de Acceso de Invitados**: El acceso de invitados se puede deshabilitar globalmente desde la configuración de administración, y el enlace de invitado de cada sesión tiene un tiempo de caducidad configurable.

Esto concluye la guía detallada del **plugin plugNmeet Moodle**. Ahora está listo para construir una experiencia de **videoconferencia de Moodle** segura, atractiva y completamente personalizada para sus usuarios.
