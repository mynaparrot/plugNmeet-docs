---
title: API para Obtener Salas Anteriores | Referencia de la API de plugNmeet
description: Documentación del endpoint de la API para obtener una lista de salas de videoconferencia pasadas (inactivas) dentro de un rango de fechas especificado.
keywords: [api, obtener salas anteriores, historial de salas, historial de reuniones, api de sala, endpoint]
sidebar_position: 8
sidebar_label: Obtener Salas Anteriores
---

# Obtener información de salas anteriores

Endpoint: `/room/fetchPastRooms`

Este endpoint le permite recuperar información histórica sobre las sesiones de sala que ya han concluido. Después de que finaliza una sesión, ya sea cuando el último participante se va o cuando se termina a través de la API `end`, sus metadatos se almacenan y se pueden acceder mediante esta API.

Esto es particularmente útil para crear funciones que requieren un historial de reuniones pasadas, como mostrar una lista de sesiones anteriores en la interfaz de usuario de su aplicación. Puede consultar uno o más `room_id` para obtener detalles como cuándo se creó la sesión, cuándo terminó y cuántos participantes se unieron.

## Parámetros de la solicitud

| Campo    | Tipo   | Requerido | Descripción                                 |
| -------- | ------ | -------- | ------------------------------------------- |
| room_ids | array  | Sí      | Un array de IDs de sala para consultar.                 |
| from     | number | No       | Índice inicial para los registros. El valor predeterminado es 0.   |
| limit    | number | No       | Número máximo de registros a devolver. El valor predeterminado es 20. |
| order_by | string | No       | Orden de clasificación: `DESC` o `ASC`. El valor predeterminado es `DESC`. |

**Ejemplo de Solicitud:**

```json
{
  "room_ids": ["sala01"],
  "from": 0,
  "limit": 20,
  "order_by": "DESC"
}
```

## Respuesta

| Campo             | Tipo                        | Posición | Descripción                       |
| ----------------- | -------------------------- | -------- | --------------------------------- |
| status            | boolean                     | raíz     | Indica si la solicitud fue exitosa. |
| msg               | string                      | raíz     | Mensaje de respuesta.                 |
| status_code | string | raíz     | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| [result](#resultado) | object                      | raíz     | Contiene los datos de los resultados.        |
| msg_key | string | raíz | Clave opcional legible por máquina para el mensaje de respuesta; útil para traducir `msg`. |

### Resultado

| Campo            | Tipo                                      | Descripción                                 |
| ---------------- | ----------------------------------------- | ------------------------------------------- |
| total_rooms      | number                                    | Número total de salas encontradas para la consulta.  |
| from             | number                                    | Índice inicial de los registros devueltos.    |
| limit            | number                                    | Número de registros devueltos.                 |
| order_by         | string                                    | Orden de clasificación utilizado para los registros.            |
| rooms_list       | Array\<[Información de Sala Anterior](#información-de-sala-anterior)> | Lista de registros de salas anteriores.                  |

### Información de sala anterior

| Campo               | Tipo   | Descripción                                                                                   |
| ------------------- | ------ | --------------------------------------------------------------------------------------------- |
| room_title          | string | Título de la sala.                                                                            |
| room_id             | string | Identificador único de la sala.                                                               |
| room_sid            | string | SID (Identificador de Sesión) de la sala.                                                                              |
| joined_participants | number | Número de participantes que se unieron (puede no ser exacto; utilice los análisis para obtener información detallada). |
| webhook_url         | string | URL del webhook asociada a la sala.                                                         |
| created             | string | Fecha y hora de creación de la sala.                                                                           |
| ended               | string | Fecha y hora de finalización de la sala.                                                                                |
| analytics_file_id   | string | Identificador del archivo de análisis. El campo se omite cuando no existe un archivo de análisis.               |
