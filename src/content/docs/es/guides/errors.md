---
title: Errores
description: Interpreta el estado HTTP y el cuerpo de la respuesta para identificar el fallo y decidir si conviene repetir la solicitud.
---

## Localiza el mensaje de error

Ejecuta una vez el ejemplo de curl del [inicio rápido](/es/quickstart/) con la misma clave y un modelo compatible con Chat Completions. La última línea indica el estado HTTP. En el JSON anterior, busca `error.message` y, si aparecen, `error.code` y `error.type`. El mensaje suele indicar qué campo o límite ha causado el problema.

Si curl muestra `HTTP 000`, no recibió una respuesta HTTP. Antes de cambiar la clave, revisa el dominio, la resolución DNS, el proxy y el certificado TLS. No desactives la verificación del certificado para enviar credenciales.

## Interpreta el estado HTTP

| Estado | Qué comprobar |
| --- | --- |
| `400` | Valida el JSON y los campos obligatorios. Quita los parámetros opcionales y vuelve a añadirlos de uno en uno. Comprueba que el [endpoint](/es/#endpoints) admita el modelo. |
| `401` | Verifica que el proceso tenga la [clave correcta](/es/guides/authentication/) y que `Bearer` aparezca una sola vez. Comprueba en [Claves de API](https://getlantis.ai/console/token) que no se haya revocado. |
| `403` | Revisa los permisos de la clave para el modelo y el grupo. Si el mensaje menciona el saldo o la cuota, revisa los límites de la cuenta y de la clave antes de volver a intentarlo. |
| `404` | Comprueba que la ruta incluya `/v1` una sola vez. Si consultas una tarea, revisa su ID y la URL que usaste para crearla. |
| `429` | Reduce el número de solicitudes simultáneas. Si el límite es temporal, respeta `Retry-After` cuando aparezca. Esperar no resuelve un límite de gasto agotado. |
| `5xx` | Antes de repetir la solicitud, comprueba si el servicio ya la procesó. Guarda el ID de la solicitud si el fallo persiste. |

## Si curl funciona pero el SDK falla

Compara la **URL final** y el ID del modelo. Con la URL base del ejemplo, `https://getlantis.ai/v1`, el SDK de OpenAI añade `/chat/completions` automáticamente. Si la consola indica otra URL base, utiliza esa dirección. Comprueba que la aplicación haya sustituido `YOUR_MODEL_ID` por el ID exacto de [Modelos y precios](https://getlantis.ai/pricing).

## Evita duplicar solicitudes

Si el fallo es temporal y puedes repetir la operación sin riesgo, aumenta la espera entre intentos, por ejemplo, a 1, 2 y 4 segundos. Si el servidor indica un plazo mayor, respétalo. Comprueba primero si el SDK ya hace reintentos y limita el número total de intentos.

Si se corta la transmisión o se agota el tiempo de espera al enviar una tarea, revisa el [registro de uso](https://getlantis.ai/console/log) y consulta el estado de la tarea si tienes su ID. Volver a enviarla puede generar [otro cargo](/es/guides/usage-and-cost/).

Si necesitas ayuda, indica la fecha y la hora con la zona horaria, el método HTTP, la ruta, el modelo, el estado, el ID de solicitud si lo tienes y el mensaje de error. Elimina las claves, las cookies y los datos privados antes de compartirlos.
