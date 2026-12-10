---
title: Integración de plugNmeet con Joomla | Agregue Reuniones de Video a su Sitio
description: Cómo instalar y configurar el componente plugNmeet para agregar reuniones de video autoalojadas y funciones de conferencia a su sitio web de Joomla.
keywords: [joomla, integración con joomla, componente de joomla, videoconferencia en joomla, webrtc en joomla]
sidebar_position: 6
sidebar_label: Integración con Joomla
---

# Cómo añadir videoconferencias a Joomla con la extensión plugNmeet

Esta guía cubre el componente plugNmeet para Joomla. Ofrece las mismas funciones completas que los plugins de WordPress y Moodle: control total de salas, grabaciones con fusión, artefactos con exportación de analíticas y acceso basado en permisos de Joomla, todo dentro de su sitio.

---

## 1. Funciones principales de la integración con Joomla

- **Control total de salas:** Cree salas con todas las funciones de plugNmeet: sala de espera, salas de grupo, encuestas, pizarra, cifrado de extremo a extremo, acceso telefónico SIP e Insights con IA (transcripción, traducción de chat y resumen automático).
- **Gestión interna:** Administre salas, grabaciones y artefactos desde **Componentes > Plug N Meet**, sin salir de Joomla.
- **Grabaciones con fusión:** Liste, reproduzca, descargue, elimine y **fusione varios segmentos** en un solo MP4 desde la pantalla de Grabaciones.
- **Artefactos y analíticas:** Consulte informes de analíticas, transcripciones y resúmenes con IA por sala. Descargue las analíticas en Excel.
- **Publicación nativa de Joomla:** Las salas son elementos como artículos, con categorías y dos tipos de menú: **Sala única** y **Lista de salas**.
- **Acceso por permisos:** Controle quién puede entrar sin contraseña, quién entra como moderador y quién puede ver, reproducir, descargar o eliminar grabaciones en cada sala mediante la ACL de Joomla.

## 2. Instalación y configuración inicial

### Paso 2.1: Instalar la extensión

- Desde el panel de administración de Joomla, vaya a **Sistema > Instalar > Extensiones**.
- Seleccione la pestaña **Instalar desde la Web** y busque **plugnmeet**.
- Encuentre la extensión oficial de plugNmeet y haga clic en **Instalar**.

![Joomla-install.png](/img/Joomla/Joomla-install.png)

- Tras unos instantes verá la confirmación de instalación correcta.

![Joomla-success.png](/img/Joomla/Joomla-success.png)

Como alternativa, descargue el paquete desde [versiones de plugNMeet-Joomla en GitHub](https://github.com/mynaparrot/plugNMeet-Joomla) e instálelo con **Subir Archivo de Paquete**.

### Paso 2.2: Conectar con su servidor (ajustes de API)

Este es el paso más importante. Debe conectar la extensión a un servidor plugNmeet operativo.

- Desde el panel de administración vaya a **Sistema > Configuración Global**.
- En el menú lateral seleccione **plugNmeet**.

![Joomla-plugin-config.png](/img/Joomla/Joomla-plugin-config.png)

- Verá: **URL del Servidor**, **Clave de API**, **Secreto de API** y **Carga del cliente** (`Remoto` o `Redirección`).
- Tras la instalación vienen rellenados con credenciales de demostración. **Sustitúyalos por los datos de su propio servidor autoalojado o de plugNmeet Cloud.** El servidor demo solo sirve para pruebas temporales y tiene limitaciones.
- **Carga del cliente:** `Remoto` (predeterminado) mantiene la reunión integrada en su sitio Joomla. `Redirección` lleva al usuario a la interfaz de su servidor plugNmeet (`url-servidor/?access_token=...`), fuera del diseño de su sitio. Joomla no ofrece cliente Local como WordPress.

![Joomla-plugnmeet-config.png](/img/Joomla/Joomla-plugnmeet-config.png)

- Tras introducir sus credenciales, pulse **Guardar**.
- Aquí también están los valores globales: **Copyright** (marca del pie), **Diseño** (logotipo, colores, fondo, CSS personalizado) y **Avanzado** (simulcast, dynacast, resoluciones, preajuste de audio, códec). Las salas los heredan salvo que los cambie por sala.

---

## 3. Creación y publicación de su primera reunión

### Paso 3.1: Organizar con categorías (opcional)

Las salas pueden agruparse con las categorías de Joomla:

- Vaya a **Componentes > Plug N Meet > Categorías de Salas** y cree categorías (por ejemplo, Clases, Reuniones).
- Asigne la categoría en el campo **Categoría** al crear la sala.
- El tipo de menú **Lista de salas** puede filtrar por una categoría.

### Paso 3.2: Crear una sala de reuniones

- Desde el panel de administración vaya a **Componentes > Plug N Meet > Administrar Salas**.
- Pulse **+ Nuevo** para crear una sala.

![Joomla-12.png](/img/Joomla/Joomla-12.png)

El formulario de sala incluye estas pestañas:

**Básico**
- **Título, categoría y descripción:** el título se muestra en el sitio; la descripción aparece en la página de la sala.
- **Contraseñas:** separadas para **Moderador** y **Asistente**. Deben ser distintas.
- **Mensaje de bienvenida:** se muestra en el chat al entrar.
- **Máximo de participantes:** `0` para ilimitado.

**Funciones de Sala**
Opciones principales: cámaras web, silenciar al entrar, compartir pantalla, ver otras cámaras o la lista de usuarios, solo cámaras de administradores, analíticas, fondo virtual, levantar la mano, reacciones, generar identificadores de usuario y duración de la sala (minutos, `0` = sin límite). **El moderador entra primero:** si se activa, los asistentes ven «la reunión aún no ha comenzado» hasta que entra un moderador; es distinto de la Sala de Espera, donde sí pueden esperar dentro.

**Funciones de Grabación**
Interruptor general más grabación en la nube, inicio automático de la grabación en la nube y grabación local.

**Chat / Notas Compartidas / Pizarra / Reproductor Externo / Mostrar Enlace Externo**
Activa cada herramienta. La pizarra admite una **URL de archivo precargado** (PDF o presentación).

**Sala de Espera**
Permite filtrar participantes antes de entrar, con mensaje personalizado.

**Salas de grupo**
Actívelas y defina el máximo (hasta 10).

**Ingress / Difusión Externa**
Permite entrada RTMP y difusión externa (con interruptor RTMP independiente).

**Cifrado de Extremo a Extremo**
Active E2EE con opciones de clave propia, chat y pizarra. Nota: E2EE desactiva funciones del servidor como la grabación en la nube y la transcripción.

**Encuestas / Acceso Telefónico SIP**
Active encuestas. El acceso SIP añade opciones para activar al crear y ocultar el número (requiere SIP configurado en el servidor).

**Funciones de Insights**
Interruptor general más transcripción (con traducción y síntesis de voz), traducción de chat, chat de texto con IA y resumen de reunión con IA. Requieren Insights/IA activados en su servidor plugNmeet.

**Ajustes de Bloqueo Predeterminados**
Estado inicial de micrófono, cámara, compartir pantalla, pizarra, notas compartidas, chat, chat privado, envío de mensajes, envío de archivos y reacciones. Los moderadores pueden desbloquear en vivo.

**Personalización del Diseño**
Logotipo, imagen de fondo, colores primario, secundario, fondo, cabecera, pie y panel lateral, además de URL de CSS personalizado (HTTPS) por sala. Vacío = hereda los valores globales de **Diseño** en la Configuración Global.

**Ajustes Avanzados**
Anulación por sala de los valores globales de **Avanzado**: simulcast, dynacast, detener pista de micrófono al silenciar, resolución de cámara (`h90`–`h2160`), resolución de pantalla compartida, preajuste de audio (`telephone`–`musicHighQualityStereo`) y códec de video (`vp8`, `h264`, `vp9`, `av1`). Deje un campo vacío para mantener el valor global.

Pulse **Guardar** al terminar.

### Paso 3.3: Permisos

En la pestaña **Permisos** al editar una sala controle el acceso por grupo de Joomla:

- **Entrar sin contraseña** (`join.passwordless`): los grupos permitidos entran solo con su nombre.
- **Entrar como administrador** (`join.admin`): los grupos permitidos entran como moderadores incluso con contraseña de asistente o sin contraseña.
- **Ver / reproducir / descargar / eliminar grabaciones** (`recording.*`): control detallado de la lista de grabaciones. Los invitados nunca deberían poder eliminar.

![room_permission.png](/img/Joomla/room_permission.png)

Use **Componentes > Plug N Meet > Opciones > Permisos** para los valores generales del sitio.

### Paso 3.4: Mostrar la sala en su sitio

Dispone de dos tipos de menú en **Plug N Meet**:

**Sala única** — para una reunión concreta:

- Vaya a **Menús > Menú Principal** y pulse **+ Nuevo Elemento de Menú**.
- En **Tipo de Elemento de Menú** pulse **Seleccionar** y elija **Plug N Meet > Sala única**.

![Joomla-25.png](/img/Joomla/Joomla-25.png)

- En **Seleccionar una sala** elija la sala creada.
- Asigne un **Título** (por ejemplo, «Clase en Vivo») y pulse **Guardar**.

![Joomla-26.png](/img/Joomla/Joomla-26.png)

**Lista de salas** — para un directorio de salas:

- Elija **Plug N Meet > Lista de salas** como tipo de menú.
- Opcionalmente filtre con **Elegir una Categoría**.

---

## 4. Salas con agente de IA

:::warning Importante para administradores
-   **Administradores y moderadores siempre empiezan en la sala principal.** Entran primero en la sala principal, incluso cuando su ID de usuario figura en la lista de **Participantes autorizados** (Allowed participants). Desde allí pueden ver las sesiones activas y unirse a una de ellas, incluida su propia sesión asignada.
-   **Los usuarios autorizados que no son administradores pasan directamente a su propia sesión 1 a 1.** En el modo controlado, un usuario autenticado que no está en la lista queda rechazado.
-   **Cada participante tiene su propia sesión individual con el agente de IA.** Los participantes entran directamente en ella; los administradores pueden abrir cualquier sesión activa desde la sala principal para observar y ayudar.
-   **Un administrador en la sala principal es observador, no el participante asignado.** El micrófono, el chat privado y el chat con IA no están disponibles; el chat público sí. Los controles de agente de moderador siguen disponibles.
:::

:::info Disponibilidad del agente de IA (beta)
El Agente de IA de plugNmeet (un asistente de voz y pizarra 1 a 1) sigue en **beta** y aún no está disponible de forma general. Los detalles de la integración con Joomla descritos en esta sección corresponden a la implementación beta y pueden cambiar antes del lanzamiento general. En la beta se configura por sala con el ajuste **Modo de sala** (Room mode). Consulte la [descripción general del Agente de IA](/docs/ai-agent/overview) y la [guía para desarrolladores y de la API](/docs/ai-agent/developer-guide).
:::

El agente se ejecuta en su servidor plugNmeet, por lo que el servidor debe tener habilitado el servicio de Agente de IA, ya sea el servicio de IA alojado de plugNmeet o su propio proveedor (BYOK). Joomla no puede iniciar una sesión sin él.

**Configuración global** (**Sistema > Configuración Global > plugNmeet > Agente de IA**):

- **Habilitar agente de IA** (Enable AI Agent) está activado de forma predeterminada. Si lo desactiva, se desactivan tanto las sesiones autónomas del agente como el agente dentro de la sala en todo el sitio, y las salas ya guardadas en modo de agente de IA se comportan como salas de conferencia normales hasta que vuelva a activarlo.
- **Permitir el acceso web** (Allow web fetch) debe estar activado aquí *y* en cada sala para que el agente pueda leer las fuentes de conocimiento. En cada sala, añada **archivos de conocimiento** desde el gestor de medios (PDF, Word, Excel, PowerPoint, imagen, TXT o MD, hasta 10 MB cada uno) o **URL de conocimiento** (páginas HTTPS o enlaces directos a archivos) — archivos y URL comparten un límite de 20 fuentes.
- **Permitir avatar de IA** (Allow AI avatar) está desactivado de forma predeterminada; las salas solo pueden habilitar el avatar parlante después de activarlo.
- **Máximo de sesiones simultáneas** (Maximum concurrent sessions, 10 de forma predeterminada), **Duración predeterminada de la sesión** (Default session duration, 30 minutos) y **Duración máxima de la sesión** (Maximum session duration, 60 minutos de forma predeterminada, con un tope máximo de 120 minutos) acotan lo que las salas pueden solicitar.
- **Servidores MCP** (MCP servers) ofrece dos ranuras, cada una con una URL, una lista de herramientas permitidas y un ámbito de aplicación (agente de IA, chat de texto con IA o ambos).

### Modos de sala

El formulario de edición de sala comienza con un selector **Modo de sala** (Room mode):

- **Conferencia web** — una sala multiusuario normal. Active **Ejecutar el agente de IA en esta sala** para que el agente participe como un participante adicional. No se crea ninguna sesión autónoma por usuario; el agente se ejecuta en el modo de sesión `0`.
- **Agente de IA autónomo → Sesión controlada para usuarios seleccionados** (modo `1`) — la sala solo aloja sesiones del agente. Cada usuario registrado seleccionado recibe una sesión privada que se inicia de forma automática. Elija hasta 32 usuarios en **Participantes permitidos**; se pide a los invitados que inicien sesión y se rechaza a los usuarios con sesión iniciada que no estén en la lista. Los usuarios con permiso **Entrar como administrador** para la sala no se filtran: entran en la sala principal, tal como se describe en la nota anterior.
- **Agente de IA autónomo → Sesión abierta para cada usuario** (modo `2`) — todos los visitantes, incluidos los invitados, reciben una sesión privada que se inicia de forma automática. El **Máximo de sesiones simultáneas** de la sala sigue limitado por el máximo global.

### Inicio de sesión e identidad del usuario

- En las salas de agente, el botón de acceso aparece como **Start AI session** (Iniciar una sesión con IA), que es la forma habitual de entrar: la sesión se crea en cuanto accede.
- Los usuarios que han iniciado sesión se vinculan a su cuenta de Joomla (`ex_user_id`), de modo que las sesiones y los informes quedan asociados a un usuario real. Los identificadores de usuario generados automáticamente están desactivados en las sesiones de IA.
- **El moderador entra primero** se ignora en las salas de agente: la sesión se inicia con el primer participante permitido, sin necesidad de un moderador humano.

### Qué activan las salas de agente

Las salas de agente siempre activan la pizarra, el bloc de notas compartido, las encuestas, el chat, las analíticas y las salas de grupo, y fuerzan la desactivación de E2EE. Los permisos del agente por sala determinan si puede escribir en la pizarra, usar la captura visual, crear encuestas, escribir en el bloc de notas y publicar mensajes de chat.

:::tip Haga la sesión de IA más útil: entregue el material adecuado
El agente solo responde bien lo que usted le entrega. Sin sus páginas o archivos, responde desde datos genéricos de entrenamiento, que pueden estar desactualizados o no servir para su curso. Con el material adecuado, explica su capítulo, sigue sus pasos y evalúa desde su contenido.

- **No adjunte todo el libro.** Añada solo las páginas que cubre cada sala. Los archivos adicionales cuestan más y distraen al agente.
- **Divida un capítulo en varias salas.** Una sala = una parte. Ejemplo: el capítulo 5 se convierte en Sala 1 (páginas 1–3: conceptos), Sala 2 (solo la página 4: la parte difícil), Sala 3 (páginas 5–6: ejercicios). Ajuste el tema de cada sala a su parte.
- **Deje que recuerde.** El agente retoma desde el resumen de la última sesión, así la siguiente sala continúa en lugar de empezar de nuevo.
:::

### Límites y salvaguardas

- **Duración de la sesión:** las salas se limitan al máximo global configurado (60 minutos de forma predeterminada; tope máximo de 120 minutos). La misma duración acota el presupuesto de audio de IA y el avatar.
- **Concurrencia:** el límite efectivo es el menor entre el ajuste de la sala y el máximo global.
- **Acceso web:** requiere el interruptor global y la activación en la sala.
- **Avatar:** requiere el interruptor global, **Habilitar un avatar parlante** en la sala y se ejecuta como máximo durante la duración de la sesión.

### Informes de sesión de IA

Vaya a **Componentes > Plug N Meet > Artefactos**, seleccione la sala y abra el artefacto que produjo la sesión del agente. Su página de detalles muestra el resumen y las puntuaciones de la sesión, la evaluación del cuestionario, el registro de progreso, la actividad en el espacio de trabajo, además del uso de tokens y de avatar (duración, proveedor y costo estimado). Utilice **Descargar informe de Excel** (Download Excel report) para exportarlo.

---

## 5. Experiencia de los participantes

Al pulsar el elemento de menú, el usuario ve el título, la descripción y el formulario de acceso.

- Introduce su nombre y la contraseña de la sala, luego pulsa **Unirse**. Con **Carga del cliente = Remoto**, la reunión se abre en una pestaña nueva; al cerrarla regresa con `?returned=true`. Con **Carga del cliente = Redirección**, el usuario sale de Joomla y entra directamente en la URL de su servidor plugNmeet.
- Los grupos con permiso **Entrar sin contraseña** no ven el campo de contraseña.
- En las salas de conferencia, si **El moderador entra primero** está activado y ningún moderador ha iniciado la sala, los asistentes ven «La reunión aún no ha comenzado» y no pueden entrar.
- Si tiene permiso de **Ver grabaciones**, bajo el formulario aparece la tabla de grabaciones con botones **Reproducir / Descargar / Eliminar** según sus permisos.

![Joomla-28.png](/img/Joomla/Joomla-28.png)

**Cómo entrar en una sala de agente de IA**

Entrar en una sala de agente de IA funciona igual que en cualquier otra sala: el visitante la abre desde su elemento de menú y entra. La sesión de IA se inicia de forma automática en cuanto accede, sin página de inicio de sesión del agente, sin una URL externa del agente y sin ningún paso adicional para empezar. Además, como **El moderador entra primero** está desactivado en las salas de agente, nadie tiene que esperar a que un anfitrión humano abra la sala.

Lo que necesita un visitante depende del **Modo de sala** seleccionado:

- **Sesión controlada para usuarios seleccionados**: los requisitos de inicio de sesión y de lista de participantes autorizados se describen en la [sección 4](#4-salas-con-agente-de-ia).
- **Sesión abierta para cada usuario**: todos los visitantes, incluidos los invitados, reciben una sesión privada en cuanto entran, dentro de los límites de sesiones simultáneas.

Cada participante autorizado obtiene su propia sesión de agente aislada, vinculada a su cuenta de Joomla cuando ha iniciado sesión. Los administradores y moderadores permanecen en la sala principal como observadores y pueden unirse a una sesión desde allí.

---

## 6. Gestión posterior a la sesión (administración)

Todos los recursos se gestionan desde **Componentes > Plug N Meet**, sin salir de Joomla.

### Gestión de grabaciones

Vaya a **Componentes > Plug N Meet > Grabaciones**:

1. Seleccione una sala y pulse **Mostrar**.
2. Marque segmentos con las casillas y pulse **Fusionar** para unirlos en un solo MP4 (la confirmación muestra el orden elegido).
3. Use las acciones **Reproducir / Descargar / Eliminar** por fila.

### Acceso a artefactos

Vaya a **Componentes > Plug N Meet > Artefactos**:

1. Seleccione una sala y pulse **Mostrar**.
2. Pulse un ID de artefacto para ver su detalle: tabla de analíticas de la sala, tabla por usuario (entradas, salidas, tiempo de palabra, calidad de conexión) y resumen de la reunión si existe.
3. Use **Descargar** para archivos, **Descargar Excel** para informes de analíticas y **Eliminar** para borrar.

## 7. Configuración avanzada

### Personalización del diseño

- **Global:** **Sistema > Configuración Global > plugNmeet > Personalización del Diseño** — se aplica a las salas que dejan los campos vacíos.
- **Por sala:** pestaña **Personalización del Diseño** al editar la sala — prevalece sobre lo global.

![Joomla-globalcust.png](/img/Joomla/Joomla-globalcust.png)

### Calidad de medios predeterminada

Ajuste valores razonables en **Ajustes Avanzados** por sala: cámara `h720`, pantalla `h1080fps15`, audio `music` y códec `vp8` sirven para la mayoría de sitios. Súbalos solo si su servidor y los clientes tienen ancho suficiente.

---

## 8. Seguridad y privacidad

- **Control de datos:** usted controla el servidor (autoalojado o nube privada), así que controla sus datos.
- **Alojamiento local:** el servidor open-source de plugNmeet puede correr en su propio hardware para cargas sensibles (RGPD/HIPAA).
- **Cifrado:** todo el multimedia va cifrado con estándares WebRTC. Active **E2EE** por sala para máxima seguridad.
- **Mínimo privilegio:** reserve **Entrar como administrador** y **Eliminar grabaciones** a Mánager, Administradores y Superusuarios.

---

## Preguntas comunes y solución de problemas

**¿Por qué veo un error de «API no válida» en mi página de reunión?**
Sigue usando las credenciales demo. Sustitúyalas en **Sistema > Configuración Global > plugNmeet** por los datos de su servidor.

**¿Error de «misma contraseña» al guardar?**
Las contraseñas de moderador y asistente deben ser distintas. Cambie una y guarde de nuevo.

**¿Cómo encuentro los ajustes globales tras instalar?**
Como administrador, vaya a **Sistema > Configuración Global > plugNmeet**.

**¿No aparecen grabaciones en la portada?**
El usuario necesita permiso de **Ver grabaciones** para esa sala (pestaña Permisos) y debe existir al menos una grabación en la nube para ese ID de sala.
