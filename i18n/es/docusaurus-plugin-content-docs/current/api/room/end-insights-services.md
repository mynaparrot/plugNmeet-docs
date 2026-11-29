---
title: API para Finalizar los Servicios de Insights | Referencia de la API de plugNmeet
description: Documentación del endpoint de la API para detener los servicios de Insights (IA) de una sala. Aprenda a finalizar la transcripción, la traducción y las sesiones de IA de una reunión en vivo desde su backend.
keywords: [api, insights, servicios de ia, finalizar insights, transcripción, traducción, agente de ia, api de sala, endpoint]
sidebar_position: 10
sidebar_label: Finalizar Servicios de Insights
---

# Finalizar los servicios de Insights

Endpoint: `/room/endInsightsServices`

Este endpoint detiene los servicios de Insights (IA) de una sala desde una aplicación externa, de modo que su backend puede cerrarlos sin esperar al final de la sesión.

Es una solicitud `POST` en la ruta autenticada de la API:

```
POST /auth/room/endInsightsServices
```

Utiliza los encabezados de autenticación estándar: `API-KEY` y `HASH-SIGNATURE`, una firma HMAC-SHA256 del cuerpo de la solicitud sin procesar generada con su secreto de API. Consulte la [Introducción a la API](/docs/api/intro) para más detalles.

## Parámetros de la solicitud

| Campo   | Tipo   | Requerido | Descripción                                                          |
| ------- | ------ | --------- | -------------------------------------------------------------------- |
| room_id | string | Sí        | El identificador único de la sala cuyos servicios de Insights desea detener. |

## Comportamiento

Lo que ocurre depende de cómo la sala utilice Insights.

### Reuniones normales

El endpoint detiene los servicios de Insights en ejecución y sus tareas: transcripción, traducción, chat de texto con IA y resumen de la reunión. La reunión continúa: los participantes siguen conectados y el resto de la sala (audio, video, chat, pizarra, encuestas) no se ve afectado. El uso se finaliza y los artefactos finales, como transcripciones y resúmenes, se procesan y recopilan igual que al final de una sesión.

### Lobbies de sesiones de IA por usuario

Cuando las sesiones de IA por usuario de una sala se aprovisionan automáticamente, la sala principal funciona como lobby que dirige a cada participante a su propia sala para grupos `<Name> (AI Session)`. Aquí, finalizar Insights cierra esas sesiones: al llamar al endpoint para el lobby o para una de las salas para grupos por usuario que genera, se cierran el lobby y sus sesiones.

## Ejemplo

```json
{
  "room_id": "room01"
}
```

## Respuesta

| Campo       | Tipo    | Descripción                                  |
| ----------- | ------- | -------------------------------------------- |
| status      | boolean | Indica si la solicitud fue exitosa.          |
| msg         | string  | Mensaje de respuesta.                        |
| status_code | string  | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| msg_key | string | Clave legible por máquina opcional para el mensaje de respuesta, útil para localizar `msg`. |
