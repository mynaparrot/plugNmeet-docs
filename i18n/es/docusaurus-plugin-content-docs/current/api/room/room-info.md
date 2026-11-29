---
title: API para Obtener Información de una Sala | Referencia de la API de plugNmeet
description: Documentación del endpoint de la API para obtener información sobre todas las salas de videoconferencia activas actualmente en el servidor.
keywords: [api, obtener información de sala, detalles de sala, sala activa, api de sala, endpoint]
sidebar_position: 4
sidebar_label: Información de la Sala
---

# Obtener información de una sala activa

Endpoint: `/room/getActiveRoomInfo`

Este endpoint recupera información detallada y en tiempo real sobre una sala activa específica. Mientras que `isRoomActive` simplemente le indica si una sala está en funcionamiento, esta API proporciona una vista completa de la sesión, incluido su estado actual, una lista de todos los participantes y sus detalles individuales.

Esto es útil para crear paneles de administración o herramientas de moderación donde necesite monitorear reuniones en vivo. Puede ver quién está en la sala, cuándo se unieron y otros metadatos asociados tanto con la sala como con los participantes.

## Parámetros de la solicitud

| Campo   | Tipo   | Posición | Requerido | Descripción           |
| ------- | ------ | -------- | :------- | --------------------- |
| room_id | string | raíz     | Sí      | El ID único de la sala. |

**Ejemplo de Solicitud:**

```json
{
  "room_id": "sala01"
}
```

## Respuesta

| Campo   | Tipo                  | Posición | Descripción               |
| ------- | --------------------- | -------- | ------------------------- |
| status  | boolean               | raíz     | Indica si la solicitud fue exitosa. |
| msg     | string                | raíz     | Mensaje de respuesta.         |
| status_code | string | raíz     | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| room    | object\<[Sala](#sala)>| raíz     | Contiene los detalles de la sala.    |
| msg_key | string                | raíz     | Clave opcional legible por máquina para el mensaje de respuesta; útil para traducir `msg`. |

### Sala

| Campo                | Tipo                                         | Descripción                       |
| -------------------- | -------------------------------------------- | --------------------------------- |
| room_info            | object\<[Información de la Sala](#información-de-la-sala)>             | Detalles sobre la sala.           |
| participants_info    | array\<[Información del Participante](#información-del-participante)>| Lista de los participantes actuales.     |
| breakout_rooms       | array\<[Sala](#sala)>                        | Salas de grupo anidadas de esta sala. Una sala de grupo tiene la misma estructura, incluido su propio `breakout_rooms`, por lo que el árbol puede estar anidado. |

### Información de la sala

| Campo               | Tipo    | Descripción                                 |
| ------------------- | ------- | ------------------------------------------- |
| room_title          | string  | Título de la reunión.                       |
| room_id             | string  | ID único de la sala.                             |
| sid                 | string  | ID de sesión único de la sala (SID).                                   |
| joined_participants | number  | Número total de usuarios que se han unido.      |
| is_running          | number  | `1` si la sala está activa en este momento, `0` en caso contrario. |
| is_recording        | number  | `1` si la grabación está en curso, `0` en caso contrario.      |
| is_active_rtmp      | number  | `1` si la transmisión RTMP está activa, `0` en caso contrario.      |
| is_breakout_room    | number  | `1` si esta sala es una sala de grupo, `0` en caso contrario. |
| parent_room_id      | string  | ID de la sala principal cuando se trata de una sala de grupo; vacío en caso contrario. |
| creation_time       | number  | Fecha y hora de creación de la sala (marca de tiempo Unix).        |
| metadata            | string  | Metadatos de la sala.                              |
| webhook_url         | string  | URL del webhook asociada a la sala.       |

### Información del participante

| Campo      | Tipo    | Descripción                                 |
| ---------- | ------- | ------------------------------------------- |
| sid        | string  | ID de sesión único del participante (SID).                            |
| identity   | string  | ID de usuario del participante.                        |
| name       | string  | Nombre del participante.                           |
| state      | string  | Estado del participante.                          |
| metadata   | string  | Metadatos del participante.                       |
| joined_at  | number  | Fecha y hora en que se unió el participante (marca de tiempo Unix).|
| version    | number  | Información de la versión.                        |
