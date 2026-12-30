---
title: API para Crear una Sala | Referencia de la API de plugNmeet
description: Documentación del punto final de la API para crear una nueva sala de videoconferencia. Aprenda sobre los parámetros requeridos como room_id, nombres de participantes y configuraciones personalizadas.
keywords: [api, crear sala, nueva sala, generar sala, api de sala, api de video, endpoint]
sidebar_position: 1
sidebar_label: Crear
---

# Crear una sala

Endpoint: `/room/create`

Antes de crear su primera sala, es útil comprender cómo funcionan en plugNmeet. Piense en una sala no como un espacio permanente, sino como una **sesión en vivo de carácter temporal**.

Este es el ciclo de vida típico:
1.  Usted crea una sala utilizando este endpoint de la API.
2.  Usted genera tokens de acceso para que los usuarios se unan a la sesión.
3.  La sesión permanece activa mientras haya participantes presentes.
4.  La sesión finaliza automáticamente cuando el último participante se retira o puede ser terminada mediante una llamada a la API.

Una vez que una sesión ha concluido, la sala se da por finalizada y todos los datos asociados (como mensajes de chat y listas de usuarios) se eliminan. Esto asegura que cada nueva sesión comience desde cero.

> **Consejo Profesional: Cómo Simular Salas Permanentes**
>
> Si desea ofrecer la experiencia de una sala "permanente" a la que los usuarios puedan unirse en cualquier momento, puede implementar esta lógica en su aplicación.
>
> Cuando un usuario intente unirse, su aplicación debería:
> 1.  Verificar si ya existe una sesión activa para ese `room_id` (p. ej., usando la API `isRoomActive`).
> 2.  Si no existe ninguna sesión, llamar a este endpoint `create` para iniciar una nueva.
> 3.  Finalmente, generar un token de acceso para permitir que el usuario se una.
>
> Este enfoque le brinda la flexibilidad de tener salas que parecen persistentes, mientras aprovecha el modelo de sesiones temporales de plugNmeet.

## Parámetros de la solicitud

| Campo                 | Tipo   | Requerido | Descripción                                                                            |
| --------------------- | ------ | -------- |----------------------------------------------------------------------------------------|
| room_id               | string | Sí       | Un identificador único para la sala. Dado que las salas son temporales, puede reutilizar un `room_id` después de que una sesión haya finalizado. |
| max_participants      | number | No       | El número máximo de participantes permitidos en la sala.                                |
| empty_timeout         | number | No       | El número de segundos que la sala permanecerá activa después de su creación si nadie se une.      |
| [metadata](#metadatos) | object | Sí       | Detalles adicionales sobre la configuración de la sala.                                                 |

### Metadatos

| Campo                                           | Tipo                | Requerido | Descripción                                                                                      |
| ----------------------------------------------- |---------------------| -------- | ------------------------------------------------------------------------------------------------ |
| room_title                                      | string              | Sí       | El título de la sala o reunión.                                                                |
| welcome_message                                 | string              | No       | Un mensaje que se muestra a los participantes cuando se unen.                                              |
| webhook_url                                     | string              | No       | La URL para recibir eventos de webhook desde plugNmeet.                                                  |
| logout_url                                      | string              | No       | La URL a la que se redirigirá a los usuarios después de que termine la reunión o sesión.                                         |
| [room_features](#características-de-la-sala)                 | object              | Sí       | Configuraciones para habilitar o deshabilitar diversas características de la sala.                                             |
| [default_lock_settings](#configuraciones-de-bloqueo-predeterminadas) | object              | No       | Configuraciones predeterminadas para bloquear funcionalidades específicas para los usuarios.                                            |
| [copyright_conf](#configuración-de-copyright)             | object              | No       | Configuración de los derechos de autor.                                                                         |
| extra_data                                      | map | No       | Un mapa de pares clave-valor personalizados. Tanto las claves como los valores deben ser cadenas de texto. Por ejemplo: `{"key": "value"}`|.                                                           |

### Características de la sala

| Campo                                                                | Tipo    | Requerido | Descripción                                                                                            |
| -------------------------------------------------------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------ |
| allow_webcams                                                        | boolean | Sí       | Habilitar o deshabilitar el uso de cámaras web.                                                                      |
| mute_on_start                                                        | boolean | Sí       | Silenciar automáticamente los micrófonos cuando los participantes se unen.                                                 |
| allow_screen_share                                                   | boolean | Sí       | Habilitar o deshabilitar la función de compartir pantalla.                                                                      |
| admin_only_webcams                                                   | boolean | Sí       | Permitir el acceso a la cámara web solo a los administradores.                                                                   |
| allow_view_other_webcams                                             | boolean | Sí       | Permitir que los participantes vean las cámaras de los demás. Si es `false`, solo los moderadores podrán ver todas las cámaras. |
| allow_view_other_users_list                                          | boolean | Sí       | Restringir la visualización de la lista de usuarios solo a los moderadores.                                                  |
| enable_analytics                                                     | boolean | No       | Habilitar o deshabilitar los informes de análisis para la sesión. Predeterminado: `false`.                                  |
| allow_virtual_bg                                                     | boolean | No       | Habilitar o deshabilitar las opciones de fondo virtual.                                                          |
| allow_raise_hand                                                     | boolean | No       | Habilitar o deshabilitar la función de "levantar la mano".                                                            |
| auto_gen_user_id                                                     | boolean | No       | PlugNmeet requiere un `userId` único para cada participante. Habilite esta opción si prefiere no gestionar los `userId` o si necesita permitir que el mismo usuario se una desde múltiples dispositivos. Cuando es `true`, PlugNmeet genera un `user_id` único para cada sesión. Cualquier `user_id` que usted proporcione se almacenará como `ex_user_id` y podrá ser recuperado a través de la API `getActiveRoomInfo`. Predeterminado: `false`. |
| room_duration                                                        | number  | No       | Establecer una duración fija para la sala en minutos. `0` significa que no hay límite.                                       |
| [recording_features](#características-de-grabación)                            | object  | Sí       | Configuraciones de grabación.                                                                                    |
| [chat_features](#características-del-chat)                                      | object  | Sí       | Configuraciones del chat.                                                                                         |
| [shared_note_pad_features](#características-del-bloc-de-notas-compartido)                | object  | Sí       | Configuraciones del bloc de notas compartido.                                                                               |
| [whiteboard_features](#características-de-la-pizarra)                          | object  | Sí       | Configuraciones de la pizarra.                                                                                   |
| [external_media_player_features](#características-del-reproductor-multimedia-externo)    | object  | Sí       | Configuraciones del reproductor multimedia externo.                                                                        |
| [external_broadcasting_features](#características-de-transmisión-externa)    | object  | No       | Configuraciones de transmisión externa.                                                                        |
| [waiting_room_features](#características-de-la-sala-de-espera)                      | object  | Sí       | Configuraciones de la sala de espera.                                                                                 |
| [breakout_room_features](#características-de-las-salas-para-grupos)                    | object  | Sí       | Configuraciones de las salas para grupos.                                                                                |
| [display_external_link_features](#características-de-visualización-de-enlaces-externos)    | object  | Sí       | Configuraciones para mostrar enlaces externos.                                                                |
| [ingress_features](#características-de-ingesta)                                | object  | No       | Configuraciones de ingesta RTMP.                                                                                 |
| [polls_features](#características-de-encuestas)                                    | object  | No       | Configuraciones de encuestas.                                                                                        |
| [insights_features](#insights-features)                              | object  | No       | Configuraciones de análisis, transcripción y traducción impulsadas por IA.                                          |
| [sip_dial_in_features](#características-de-acceso-telefónico-sip)                        | object  | No       | Configuración de llamadas SIP.                                                                                  |
| [end_to_end_encryption_features](#características-de-cifrado-de-extremo-a-extremo-e2ee) | object  | No       | Configuraciones de Cifrado de Extremo a Extremo (E2EE).                                                                 |
| [template_features](#características-de-plantillas) | object | No | Plantilla predeterminada de la sala y opciones para cambiarla durante la sesión. |

### Características de grabación
<details>
<summary>Ver Detalles</summary>

| Campo                       | Tipo    | Requerido | Descripción                                                                           |
| --------------------------- | ------- | -------- | ------------------------------------------------------------------------------------- |
| is_allow                    | boolean | Sí       | Habilitar o deshabilitar la grabación para la reunión.                                          |
| is_allow_cloud              | boolean | Sí       | Habilitar o deshabilitar la grabación en la nube.                                                    |
| is_allow_local              | boolean | Sí       | Habilitar o deshabilitar la grabación local.                                                    |
| enable_auto_cloud_recording | boolean | No       | Iniciar automáticamente la grabación en la nube cuando un moderador o administrador se una.                  |
| [recorder_bot_options](#opciones-del-bot-grabador) | object | No | Opciones avanzadas para el bot grabador.                                        |

</details>

### Características del chat
<details>
<summary>Ver Detalles</summary>

| Campo               | Tipo    | Requerido | Descripción                             |
| ------------------- | ------- | -------- | --------------------------------------- |
| is_allow            | boolean | Sí       | Habilitar o deshabilitar el chat para la reunión. |
| is_allow_file_upload | boolean | Sí       | Habilitar o deshabilitar la carga de archivos en el chat. |

</details>

### Características del bloc de notas compartido
<details>
<summary>Ver Detalles</summary>

| Campo    | Tipo    | Requerido | Descripción                                   |
| -------- | ------- | -------- | --------------------------------------------- |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la función de bloc de notas compartido. |

</details>

### Características de la pizarra
<details>
<summary>Ver Detalles</summary>

| Campo        | Tipo    | Requerido | Descripción                                                                                                   |
| ------------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| is_allow     | boolean | Sí       | Habilitar o deshabilitar la función de pizarra.                                                                     |
| preload_file | string  | No       | Precargar un archivo de presentación remoto (http/https) para la pizarra. El archivo debe ser accesible directamente, sin redirecciones. |

</details>

### Características del reproductor multimedia externo
<details>
<summary>Ver Detalles</summary>

| Campo    | Tipo    | Requerido | Descripción                                                                              |
| -------- | ------- | -------- | ---------------------------------------------------------------------------------------- |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la reproducción de video/audio de fuentes externas. Los moderadores también pueden subir archivos multimedia locales. |

</details>

### Características de transmisión externa
<details>
<summary>Ver Detalles</summary>

| Campo                | Tipo   | Requerido | Descripción                                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------------------------ |
| is_allow             | boolean| Sí       | Habilitar o deshabilitar las funciones de transmisión externa.           |
| is_allow_rtmp        | boolean| Sí       | Cuando está habilitado, los moderadores pueden iniciar la transmisión en vivo de la sala a plataformas externas como YouTube. |
| [recorder_bot_options](#opciones-del-bot-grabador) | object | No | Opciones avanzadas para el bot grabador utilizado para la transmisión. |

</details>

### Características de la sala de espera
<details>
<summary>Ver Detalles</summary>

| Campo     | Tipo    | Requerido | Descripción                                                                                                     |
| --------- | ------- | -------- | --------------------------------------------------------------------------------------------------------------- |
| is_active | boolean | Sí       | Habilitar para activar la sala de espera. Los usuarios permanecerán en ella hasta que un moderador les permita el acceso. |

</details>

### Características de las salas para grupos
<details>
<summary>Ver Detalles</summary>

| Campo | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| is_allow | boolean | Sí | Habilitar o deshabilitar las salas para grupos. |
| allowed_number_rooms | number | No | Número máximo de salas para grupos que se pueden crear simultáneamente. Predeterminado: 6. |
| allow_return_to_main_room | boolean | No | Permitir que los participantes regresen a la sala principal desde una sala de grupo. Predeterminado: `true`. |
| allow_self_select | boolean | No | Permitir que los participantes elijan por sí mismos a qué sala de grupo unirse. Predeterminado: `false`. |
| preassigned_rooms | array | No | Preasignar participantes a salas de grupo específicas. |

#### Sala de grupo preasignada

| Campo | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| title | string | Sí | El título de la sala de grupo preasignada. |
| user_ids | array(string) | No | Una lista de IDs de usuario que se asignarán automáticamente a esta sala de grupo. |

</details>

### Características de visualización de enlaces externos
<details>
<summary>Ver Detalles</summary>

| Campo    | Tipo    | Requerido | Descripción                                                                                                                                                                                                                                                                                       |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la visualización de enlaces externos dentro de un iframe. Útil para mostrar sitios web, cuestionarios o juegos. **Nota:** El sitio externo debe permitir ser incrustado en un iframe. Los moderadores pueden pasar valores como `name`, `userId`, `role` y `meetingId` a la URL. |

</details>

### Características de ingesta
<details>
<summary>Ver Detalles</summary>

| Campo    | Tipo    | Requerido | Descripción                                                                                                   |
| -------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| is_allow | boolean | Sí       | Habilitar la ingesta de medios para transmitir contenido directamente a la sesión. Esto es útil para transmisiones profesionales con software como OBS Studio. plugNmeet admite tanto RTMP como WHIP (Protocolo de Ingesta HTTP de WebRTC) para una transmisión de baja latencia. |

</details>

### Características de encuestas
<details>
<summary>Ver Detalles</summary>

| Campo    | Tipo    | Requerido | Descripción                       |
| -------- | ------- | -------- | --------------------------------- |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la función de encuestas. |

</details>

### Características de Insights {#insights-features}
<details>
<summary>Ver Detalles</summary>

:::note[Se Requiere Configuración del Servidor]
Para que cualquiera de estas características funcione, primero debe configurar la sección `insights` en el archivo principal `config.yaml` de su servidor.

La configuración tiene una potente estructura de dos partes:
1.  Primero, usted define sus **cuentas de proveedor**, como `azure` o `google`, y añade sus credenciales de API para cada una.
2.  Segundo, usted asigna cada **servicio** (p. ej., `transcription`, `ai_text_chat`) a una cuenta de proveedor específica.

Este diseño flexible le permite usar diferentes proveedores para distintas tareas (p. ej., Azure para traducción y Google para chat con IA) e incluso seleccionar diferentes modelos para optimizar la relación costo-rendimiento (p. ej., un modelo potente para chat y uno más económico para resúmenes). Consulte la guía de configuración del servidor para obtener instrucciones detalladas.
:::

Este objeto controla todas las características impulsadas por IA que proporciona la Plataforma Insights. Cada función tiene su propia guía: [subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation), [resumen de reuniones](/docs/ai-agent/meeting-summarization), [chat de texto con IA](/docs/ai-agent/ai-text-chat) y la [descripción general del Agente de IA e Insights](/docs/ai-agent/overview).

| Campo                                       | Tipo   | Requerido | Descripción                                           |
| ------------------------------------------- | ------ | -------- | ----------------------------------------------------- |
| is_allow                                    | boolean| Sí       | Habilitar o deshabilitar todas las características de la Plataforma Insights.     |
| [transcription_features](#características-de-transcripción) | object | No       | Configuraciones para la conversión de voz a texto y la traducción hablada.   |
| [chat_translation_features](#características-de-traducción-de-chat) | object | No       | Configuraciones para la traducción del chat.                        |
| [ai_features](#características-de-ia)                 | object | No       | Configuraciones para las características de IA generativa.                  |
| [ai_agent_features](#características-del-agente-de-ia)     | object | No       | Agente autónomo de voz 1 a 1 con pizarra (educación, demostraciones y onboarding). Incluye `mcp_servers`. |

#### Características de transcripción

| Campo                       | Tipo    | Requerido | Descripción                                                 |
| --------------------------- | ------- | -------- | ----------------------------------------------------------- |
| is_allow                    | boolean | Sí       | Habilitar o deshabilitar la transcripción en tiempo real.                  |
| is_allow_translation        | boolean | No       | Habilitar o deshabilitar la traducción de la transcripción.         |
| is_allow_speech_synthesis   | boolean | No       | Habilitar o deshabilitar las traducciones habladas (texto a voz).     |

Consulte [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) para conocer el ciclo de vida en tiempo de ejecución.

#### Características de traducción de chat

| Campo    | Tipo    | Requerido | Descripción                                           |
| -------- | ------- | -------- | ----------------------------------------------------- |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la traducción en tiempo real de los mensajes de chat. |

Consulte [Subtítulos en vivo, STT y traducción](/docs/ai-agent/speech-to-text-and-translation) para los controles del moderador y de los participantes.

#### Características de IA

| Campo                                              | Tipo   | Requerido | Descripción                                |
| -------------------------------------------------- | ------ | -------- | ------------------------------------------ |
| is_allow                                           | boolean| Sí       | Habilitar o deshabilitar todas las características de IA generativa.  |
| [ai_text_chat_features](#características-del-chat-de-texto-con-ia)    | object | No       | Configuraciones para el Asistente de Chat con IA.        |
| [meeting_summarization_features](#características-de-resumen-de-reunión) | object | No       | Configuraciones para los resúmenes de reuniones impulsados por IA. |

#### Características del chat de texto con IA

| Campo    | Tipo    | Requerido | Descripción                          |
| -------- | ------- | -------- | ------------------------------------ |
| is_allow | boolean | Sí       | Habilitar o deshabilitar el Asistente de Chat con IA. |
| mcp_servers | map | No | Hasta 2 servidores MCP externos de solo lectura. Consulte [Chat de IA en la reunión](/docs/ai-agent/ai-text-chat). |

#### Características de resumen de reunión

| Campo    | Tipo    | Requerido | Descripción                                      |
| -------- | ------- | -------- | ------------------------------------------------ |
| is_allow | boolean | Sí       | Habilitar o deshabilitar la generación de resúmenes de reuniones. |
| summarization_prompt | string | No | Instrucción personalizada que define el resultado del resumen. Consulte [Resumen de reuniones con IA](/docs/ai-agent/meeting-summarization). |

</details>

#### Características del agente de IA
<details>
<summary>Ver Detalles</summary>

El Agente de IA es un asistente de voz 1 a 1 con una pizarra y un bloc de notas compartidos. Admite tres modos de sesión: `AI_AGENT_SESSION_MODE_NORMAL_ROOM` (salas de grupo iniciadas por el moderador), `AI_AGENT_SESSION_MODE_CONTROLLED_USERS` (hasta 32 participantes preautorizados) y `AI_AGENT_SESSION_MODE_OPEN_PER_USER` (autoservicio, limitado a 16 sesiones simultáneas). La tabla muestra los campos principales. Para la referencia completa de campos, ejemplos de solicitudes y reglas de BYOK, consulte la [Guía para desarrolladores y de la API del Agente de IA](/docs/ai-agent/developer-guide).

| Campo                      | Tipo      | Requerido         | Descripción |
| -------------------------- | --------- | ----------------- | ----------- |
| is_allow                   | boolean   | Sí                | Interruptor general del Agente de IA en esta sala. |
| session_mode               | enum      | Sí                | `NORMAL_ROOM`, `CONTROLLED_USERS` u `OPEN_PER_USER`. |
| auto_session_config        | object    | Depende del modo  | `allowed_participant_ids` (hasta 32) y `max_concurrent_sessions` (límite del servidor: 16). |
| [avatar](/docs/ai-agent/developer-guide#avatar) | object | No | Avatar de video en tiempo real con sincronización labial: `is_enabled`, `provider` (`beyond_presence`, `anam`, `simli`, `tavus`, `heygen`, `livekit_datastream`, `websocket`), `avatar_id`, `max_avatar_minutes` (hasta 240) y, para BYOK, `api_key`, `endpoint` y `auth_header`. Requiere el E2EE desactivado. |
| system_prompt              | string    | Sí, si `is_allow` | Instrucciones del moderador para el agente. |
| topic                      | string    | Sí, si `is_allow` | Tema dentro del cual debe mantenerse el agente. |
| [activity_rules](/docs/ai-agent/developer-guide#activity_rules) | object | No | Cuotas obligatorias `min_whiteboard_drawings`, `min_quizzes`, `min_notepad_entries` y `min_participant_exercises` (cada una de 0 a 20), más hasta 16 `required_milestones`. |
| agent_lang | string | No | Idioma predeterminado para el habla, la conversación, las explicaciones y el texto del agente (BCP-47). Si está vacío, se usa `en`. |
| allow_web_fetch            | boolean   | No                | Permite consultar páginas HTTPS aprobadas. Predeterminado `false`. |
| allowed_knowledge_urls     | string[]  | No                | Hasta 20 prefijos de URL HTTPS que el agente puede consultar, de hasta 1024 caracteres cada uno. |
| [mcp_servers](/docs/ai-agent/developer-guide#servidores-mcp-externos-mcp_servers) | map | No | Hasta 2 servidores MCP externos. Cada uno tiene `url` (HTTPS), `headers`, `allowed_tools` (hasta 8, solo lectura) y un `scope` opcional. |
| max_session_seconds        | integer   | No                | Límite de duración de la sesión, de `60` a `7200`. Predeterminado `1800`. |
| custom_provider            | object    | No                | BYOK por sala para Google, OpenAI o xAI (`xai`): `provider`, `api_key`, `endpoint`, `auth_header` y sobrescrituras de modelo. Nunca se difunde; se almacena solo en Redis. |

:::note Hook de URL externa
Si el servidor configura un [`external_url_hook`](/docs/others/hooks#hook-de-url-externa-server), se invoca una vez por cada prefijo de `allowed_knowledge_urls` y por cada clave de `mcp_servers`. Si el hook rechaza la entrada, se devuelve su mensaje y no se crea la sala.
:::

</details>

### Características de acceso telefónico SIP
<details>
<summary>Ver Detalles</summary>

:::note[Se Requiere Configuración del Servidor]
Para que la llamada por SIP funcione, primero debe configurar la sección `livekit_sip_info` en el archivo principal `config.yaml` de su servidor. Esto implica configurar la pasarela SIP (p. ej., `livekit/sip`) e integrarla con un proveedor de troncales SIP externo.

Consulte la guía de configuración del servidor y el [repositorio de GitHub de livekit/sip](https://github.com/livekit/sip) para obtener instrucciones de configuración detalladas.
:::

| Campo                      | Tipo    | Requerido | Descripción                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| is_allow                   | boolean | Sí       | Habilitar o deshabilitar el acceso telefónico SIP para la sala.                                                                                                                                                                                                                                                                                                                                                                                    |
| enable_dial_in_on_create   | boolean | No       | Si es `true`, el servicio de llamada por SIP se iniciará automáticamente cuando se cree la sala. Si es `false`, un moderador deberá iniciarlo manualmente desde la reunión. Predeterminado: `false`.                                                                                                                                                                                                                                                |
| hide_phone_number          | boolean | No       | Si es `true`, el número del llamante quedará oculto en la lista de participantes, mostrando solo los últimos 4 dígitos. Predeterminado: `false`.                                                                                                                                                                                                                                                                    |

</details>

### Características de cifrado de extremo a extremo (E2EE)
<details>
<summary>Ver Detalles</summary>

| Campo | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| is_enabled | boolean | Sí | Habilitar o deshabilitar E2EE. Navegadores compatibles: Chromium 83+, Google Chrome, Microsoft Edge, Safari, Firefox 117+. **Nota:** Los usuarios no podrán unirse si su navegador no es compatible con E2EE. |
| included_chat_messages | boolean | No | Habilitar o deshabilitar el cifrado E2EE para los mensajes de chat. |
| included_whiteboard | boolean | No | Habilitar o deshabilitar el cifrado E2EE para los mensajes de la pizarra (SCENE_UPDATE, POINTER_UPDATE). Puede aumentar el uso de la CPU; habilítelo solo si es necesario. |
| encryption_key | string | No | Opcional. Si proporciona una clave, se utilizará como clave E2EE. Si no se proporciona, se generará una clave automáticamente. La clave debe ser una cadena de cualquier longitud. |
| enabled_self_insert_encryption_key | boolean | No | Si es `true`, se pedirá a los usuarios que introduzcan una clave secreta al unirse. Esto habilita un modelo de confianza cero donde la clave **nunca se envía al servidor**. Si es `false`, el servidor genera y distribuye la clave. Predeterminado: `false`. <br/><br/> **Importante:** Cuando esta opción es `true`, todas las características de IA basadas en audio (como la transcripción y el resumen) se deshabilitan automáticamente. Esto se debe a que el servidor no tiene la clave y, por lo tanto, no puede proporcionarla al agente de IA para acceder al flujo de audio. |

</details>

### Características de plantillas
<details>
<summary>Ver Detalles</summary>

| Campo | Tipo | Requerido | Descripción |
| --- | --- | --- | --- |
| template_id | string | No | ID de una plantilla incluida en el cliente de plugNmeet (`default`, `media-room` o `stage`). El servidor de plugNmeet no verifica si el ID existe en el cliente; si no se reconoce, se usa `default`. Si se omite o está vacío, el cliente determina la plantilla. Consulte la [guía de plantillas](/docs/developer-guide/templates). |
| disable_runtime_change | boolean | No | Si es `true`, nadie puede cambiar la plantilla durante la sesión: se ocultan el selector y la opción de sincronización del moderador, y el servidor de plugNmeet rechaza las actualizaciones de plantilla durante la sesión. Predeterminado: `false`. |
| lock_for_users | boolean | No | Si es `true`, los participantes no pueden elegir su propia plantilla, pero los administradores aún pueden elegir una y sincronizarla para todos. Predeterminado: `false`. |

</details>

### Opciones del bot grabador
<details>
<summary>Ver Detalles</summary>

| Campo                         | Tipo   | Requerido | Descripción                                                              |
| ----------------------------- | ------ | -------- | ------------------------------------------------------------------------ |
| enable_auto_close_chat_panel  | boolean| No       | Si es `true`, el panel de chat se cerrará automáticamente después de una cierta duración. |
| duration_after_last_message   | number | No       | Duración en segundos. Después de esta duración, el panel de chat se cerrará. |
| template_id                   | string | No       | ID de una plantilla incluida en el cliente de plugNmeet para usar en grabaciones a pantalla completa y transmisiones RTMP, independientemente de la plantilla que ven los participantes. Consulte [Usar una plantilla para grabar](/docs/developer-guide/templates#usar-una-plantilla-para-grabar). |

</details>

### Configuraciones de bloqueo predeterminadas
<details>
<summary>Ver Detalles</summary>

| Campo                  | Tipo    | Requerido | Descripción                  |
| ---------------------- | ------- | -------- | ---------------------------- |
| lock_microphone        | boolean | No       | Bloquear el micrófono para los usuarios.   |
| lock_webcam            | boolean | No       | Bloquear la cámara web para los usuarios.       |
| lock_screen_sharing    | boolean | No       | Bloquear la función de compartir pantalla para los usuarios.|
| lock_chat              | boolean | No       | Bloquear el chat para los usuarios.         |
| lock_chat_send_message | boolean | No       | Bloquear el envío de mensajes en el chat.|
| lock_chat_file_share   | boolean | No       | Bloquear el envío de archivos en el chat.   |
| lock_private_chat      | boolean | No       | Bloquear el chat privado para los usuarios. |

</details>

### Configuración de copyright
<details>
<summary>Ver Detalles</summary>

Esta característica solo está disponible si la configuración del servidor `client > copyright_conf > allow_override` está establecida en `true`.

| Campo   | Tipo   | Requerido | Descripción                                                                 |
| ------- | ------ | -------- | ----------------------------------------------------------------------------- |
| display | boolean| Sí       | Habilitar o deshabilitar la visualización del texto de derechos de autor.                           |
| text    | string | Sí       | Texto de derechos de autor. Sea conciso. Etiquetas HTML compatibles: `b`, `i`, `em`, `strong`, `a`. |

</details>

### Ejemplo

```json
{
  "room_id": "sala01",
  "metadata": {
    "room_title": "Sala de Prueba",
    "welcome_message": "Bienvenido a la sala",
    "room_features": {
      "allow_webcams": true,
      "mute_on_start": false,
      "allow_screen_share": true,
      "admin_only_webcams": false,
      "allow_view_other_webcams": true,
      "allow_view_other_users_list": true,
      "enable_analytics": true,
      "allow_virtual_bg": true,
      "allow_raise_hand": true,
      "auto_gen_user_id": false,
      "recording_features": {
        "is_allow": true,
        "is_allow_cloud": true,
        "is_allow_local": true,
        "enable_auto_cloud_recording": false,
        "recorder_bot_options": {
          "enable_auto_close_chat_panel": true,
          "duration_after_last_message": 10
        }
      },
      "chat_features": {
        "is_allow": true,
        "is_allow_file_upload": true
      },
      "shared_note_pad_features": {
        "is_allow": true
      },
      "whiteboard_features": {
        "is_allow": true
      },
      "external_media_player_features": {
        "is_allow": true
      },
      "external_broadcasting_features": {
        "is_allow": true,
        "is_allow_rtmp": true,
        "recorder_bot_options": {
          "enable_auto_close_chat_panel": true,
          "duration_after_last_message": 10
        }
      },
      "waiting_room_features": {
        "is_active": false
      },
      "breakout_room_features": {
        "is_allow": true,
        "allowed_number_rooms": 2,
        "allow_return_to_main_room": true,
        "allow_self_select": false,
        "preassigned_rooms": [
          {
            "title": "Equipo A",
            "user_ids": ["usuario1", "usuario2"]
          }
        ]
      },
      "display_external_link_features": {
        "is_allow": true
      },
      "ingress_features": {
        "is_allow": true
      },
      "polls_features": {
        "is_allow": true
      },
      "insights_features": {
        "is_allow": true,
        "transcription_features": {
          "is_allow": true,
          "is_allow_translation": true,
          "is_allow_speech_synthesis": true
        },
        "chat_translation_features": {
          "is_allow": true
        },
        "ai_features": {
          "is_allow": true,
          "ai_text_chat_features": {
            "is_allow": true
          },
          "meeting_summarization_features": {
            "is_allow": true
          }
        }
      },
      "sip_dial_in_features": {
        "is_allow": true,
        "enable_dial_in_on_create": true,
        "hide_phone_number": false
      },
      "end_to_end_encryption_features": {
        "is_enabled": false,
        "enabled_self_insert_encryption_key": false
      },
      "template_features": {
        "template_id": "stage",
        "disable_runtime_change": false,
        "lock_for_users": false
      }
    },
    "default_lock_settings": {
      "lock_microphone": false,
      "lock_webcam": false,
      "lock_screen_sharing": true,
      "lock_whiteboard": true,
      "lock_shared_notepad": true,
      "lock_chat": false,
      "lock_chat_send_message": false,
      "lock_chat_file_share": false,
      "lock_private_chat": false
    },
    "copyright_conf": {
      "display": true,
      "text": "Impulsado por <a href=\"https://www.plugnmeet.org\" target=\"_blank\">plugNmeet</a>"
    }
  }
}
```

## Respuesta

| Campo                  | Tipo                           | Descripción               |
| :--------------------- | ------------------------------ | ------------------------- |
| status                 | boolean                        | Indica si la solicitud fue exitosa. |
| msg                    | string                         | Mensaje de respuesta.         |
| status_code | number     | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| [room_info](./room-info#información-de-la-sala) | object | Detalles sobre la sala.   |
| msg_key | string | Clave opcional legible por máquina para el mensaje de respuesta; útil para traducir `msg`. |
