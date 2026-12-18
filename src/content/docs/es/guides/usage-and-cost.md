---
title: Uso y coste
description: Calcula el coste aproximado de una solicitud a partir de los tokens y compáralo con el importe registrado en la consola de Lantis.
---

Antes de enviar una solicitud, consulta [Modelos y precios](https://getlantis.ai/pricing). Para saber cuánto se te ha cobrado, abre el [registro de uso](https://getlantis.ai/console/log). Busca el identificador exacto del modelo, ya que dos variantes de una misma familia pueden tener tarifas distintas.

## Consulta el consumo de tokens

Si seguiste el [inicio rápido](/es/quickstart/) con curl, busca `usage` en la respuesta JSON. En los ejemplos de Python y Node.js, consulta `reply.usage`. Esta es una posible respuesta de Chat Completions:

```json
{
  "usage": {
    "prompt_tokens": 1200,
    "completion_tokens": 300,
    "total_tokens": 1500
  }
}
```

`prompt_tokens` cuenta los tokens de entrada, incluido el historial que hayas enviado. `completion_tokens` indica cuántos tokens se han generado. `total_tokens` ya incluye ambos valores. No lo sumes de nuevo ni le apliques una sola tarifa si la entrada y la salida tienen precios distintos.

## Calcula el coste por tokens

1. En la página de precios, busca el ID que usaste en lugar de `YOUR_MODEL_ID`. Comprueba el grupo que corresponde a la solicitud y la unidad de facturación.
2. Si las tarifas se expresan por **millón de tokens**, multiplica cada cantidad por su tarifa, suma los dos importes y divide el resultado entre un millón.
3. Supongamos que cada millón de tokens cuesta 2 USD de entrada y 8 USD de salida. En el ejemplo anterior, el coste sería `(1200 × 2 + 300 × 8) / 1 000 000 = 0,0048 USD`. Son cifras ilustrativas, no tarifas de Lantis.

Si los tokens de entrada en caché tienen una tarifa propia, réstalos del total de entrada antes de aplicar la tarifa normal y calcula su coste por separado. Si el modelo se factura por imagen, segundo o solicitud, utiliza esa unidad y comprueba los ajustes que afectan al precio, como la resolución o la duración.

## Revisa un cargo

Localiza la solicitud en el [registro de uso](https://getlantis.ai/console/log) por fecha, hora y modelo. Si hay varias entradas similares, compara el nombre de la clave o el ID de solicitud cuando estén disponibles. Comprueba si el SDK hizo reintentos o si ejecutaste varios ejemplos del inicio rápido.

Si se agota el tiempo de espera o se interrumpe la transmisión, es posible que no recibas `usage` aunque el modelo haya generado contenido. Antes de repetir la solicitud, revisa el registro y, si se trata de una tarea asíncrona, consulta su estado. Si aún tienes dudas, anota la hora con su zona horaria, el modelo, el ID de solicitud y tu cálculo. No compartas la clave de API.
