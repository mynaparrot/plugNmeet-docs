---
title: API para Verificar si una Sala está Activa | Referencia de la API de plugNmeet
description: Documentación del endpoint de la API para verificar si una sala de videoconferencia está actualmente activa y tiene participantes.
keywords: [api, está activa, verificar sala, estado de la sala, api de sala, endpoint]
sidebar_position: 3
sidebar_label: Estado de la Sala
---

# Estado de la sala (Activa/Inactiva)

Endpoint: `/room/isRoomActive`

Este endpoint le permite verificar si una sesión de sala está actualmente activa. Se considera que una sala está "activa" si ha sido creada y aún no ha sido terminada.

Esta es una forma sencilla de determinar si una reunión está en curso. A menudo se utiliza en la lógica de la aplicación para decidir si crear una nueva sala o permitir que un usuario se una a una existente. Por ejemplo, antes de llamar a la API `create`, puede usar este endpoint para ver si ya se está ejecutando una sesión con el mismo `room_id`.

| Campo   | Tipo   | Posición | Requerido | Descripción           |
| ------- | ------ | -------- | :------- | --------------------- |
| room_id | string | raíz     | Sí      | El ID único de la sala que se desea verificar. |

**Ejemplo de Solicitud:**

```json
{
  "room_id": "sala01"
}
```

## Respuesta

| Campo     | Tipo    | Posición | Descripción                          |
| :-------- | ------- | -------- | :----------------------------------- |
| status    | boolean | raíz     | Indica si la solicitud fue exitosa. |
| is_active | boolean | raíz     | Indica si la sala se encuentra actualmente activa. |
| msg       | string  | raíz     | Mensaje de respuesta.                    |
| status_code | string | raíz     | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| msg_key   | string | raíz     | Clave opcional legible por máquina para el mensaje de respuesta; útil para traducir `msg`. |
