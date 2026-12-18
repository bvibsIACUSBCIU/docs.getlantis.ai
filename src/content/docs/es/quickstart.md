---
title: Inicio rápido
description: Envía tu primera solicitud a la API de Chat Completions de Lantis con curl, Python o Node.js y comprueba la respuesta.
---

## 1. Crea una clave y elige un modelo

Abre [Claves de API](https://getlantis.ai/console/token) y crea una clave para desarrollo. Busca en [Modelos y precios](https://getlantis.ai/pricing) un modelo compatible con Chat Completions al que tu clave tenga acceso. Copia el identificador exacto, no el nombre comercial.

En Bash, sustituye `YOUR_MODEL_ID` por ese identificador. El ejemplo usa `https://getlantis.ai/v1` como URL base. **Si la consola indica otra dirección, usa la de la consola.** Cuando se te solicite, pega la clave sin el prefijo `Bearer`. No aparecerá en pantalla.

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
export LANTIS_MODEL='YOUR_MODEL_ID'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

## 2. Envía un mensaje

Elige **uno** de los ejemplos y ejecútalo en la misma terminal. Cada ejecución genera una solicitud independiente que puede tener un coste. Los SDK añaden `/chat/completions` a la URL base; solo curl necesita la ruta completa.

### curl

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -w '\nHTTP %{http_code}\n' \
  -d "{\"model\":\"$LANTIS_MODEL\",\"messages\":[{\"role\":\"user\",\"content\":\"Responde solo con OK.\"}]}"
```

### Python

Instala el cliente con `python -m pip install openai` y ejecuta este código con el mismo intérprete de Python:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["LANTIS_API_KEY"],
    base_url=os.environ["LANTIS_BASE_URL"],
)
reply = client.chat.completions.create(
    model=os.environ["LANTIS_MODEL"],
    messages=[{"role": "user", "content": "Responde solo con OK."}],
)
print(reply.choices[0].message.content)
```

### Node.js

Ejecuta `npm install openai`. Guarda el código en `hello.mjs` y ejecuta `node hello.mjs`:

```js
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.LANTIS_API_KEY,
  baseURL: process.env.LANTIS_BASE_URL,
});
const reply = await client.chat.completions.create({
  model: process.env.LANTIS_MODEL,
  messages: [{ role: 'user', content: 'Responde solo con OK.' }],
});
console.log(reply.choices[0].message.content);
```

## 3. Comprueba el resultado

Si usaste curl, busca `HTTP 200` en la última línea y lee el campo `choices[0].message.content` del JSON anterior. Los ejemplos con SDK imprimen ese campo directamente. En esta prueba deberías recibir `OK`.

- Si recibes un `401`, revisa la [autenticación](/es/guides/authentication/). Para otros fallos, consulta la [guía de errores](/es/guides/errors/).
- Si la respuesta contiene `usage`, usa los recuentos de tokens para [estimar el coste](/es/guides/usage-and-cost/).
- Antes de cambiar de tipo de modelo, comprueba [qué endpoint debes usar](/es/#endpoints). A veces también hay que adaptar el cuerpo de la solicitud.

Cuando termines las pruebas, ejecuta `unset LANTIS_API_KEY` en la terminal.
