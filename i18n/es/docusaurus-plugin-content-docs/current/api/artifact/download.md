---
title: API para Descargar Artefacto | Referencia de la API de plugNmeet
description: Documentación del endpoint de API para generar un token de descarga para un artefacto de reunión.
keywords: [api, artefacto, descargar, obtener token, token de descarga]
sidebar_position: 3
sidebar_label: Descargar
---

# Obtener token de descarga

Endpoint: `/artifact/getDownloadToken`

Este endpoint genera un token seguro de un solo uso que se puede utilizar para descargar un archivo de artefacto.

:::info[¿Qué Artefactos son Descargables?]
Este punto final es solo para tipos de artefactos que representan un archivo físico, como `MEETING_SUMMARY` o `SPEECH_TRANSCRIPTION`. No funcionará para artefactos que solo contienen metadatos, como `MEETING_SUMMARY_USAGE`.
:::

## Parámetros de la solicitud

| Campo       | Tipo   | Requerido | Descripción                            |
| ----------- | ------ | --------- | -------------------------------------- |
| artifact_id | string | Sí        | El identificador único del artefacto. |

### Ejemplo de solicitud

```json
{
  "artifact_id": "ID_DEL_ARTEFACTO"
}
```

## Respuesta

| Campo       | Tipo    | Descripción                      |
| :---------- | :------ | -------------------------------- |
| status      | boolean | Indica si la solicitud fue exitosa. |
| msg         | string  | Mensaje de respuesta.            |
| status_code | string  | [Código de estado](https://github.com/mynaparrot/plugnmeet-protocol/blob/main/proto_files/plugnmeet_common_api.proto#L10) de la respuesta. |
| token       | string  | El token de descarga de un solo uso. |
| msg_key | string | Clave opcional legible por máquina para el mensaje de respuesta; útil para traducir `msg`. |

Después de recibir el token, puede proporcionar la siguiente URL de descarga a su usuario:
`https://Su-Servidor-plugNmeet.com/download/artifact/EL_TOKEN_AQUÍ`

:::tip[¿Descarga analíticas de reuniones?]
Para el flujo completo — listar artefactos `MEETING_ANALYTICS`, descargar el JSON y darle formato de informes de asistencia y participación con el SDK para PHP — consulte la [guía de Analíticas de reuniones e informes](/docs/others/analytics).
:::
