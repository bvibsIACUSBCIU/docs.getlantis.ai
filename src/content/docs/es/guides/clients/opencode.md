---
title: OpenCode
description: Añade Lantis como proveedor compatible con OpenAI y selecciona un modelo por proyecto en OpenCode.
---

## 1. Elige un modelo compatible

Crea una [clave de Lantis](https://getlantis.ai/console/token) y consulta [modelos y precios](https://getlantis.ai/pricing). El adaptador siguiente usa Chat Completions. Elige un modelo autorizado con streaming y llamadas a herramientas, no uno exclusivo de Responses.

## 2. Instala OpenCode

Con Node.js LTS y npm instalados, ejecuta estos comandos en Terminal o PowerShell. Para otros gestores de paquetes, consulta la [guía de instalación](https://opencode.ai/docs/).

```sh
npm install -g opencode-ai
opencode --version
```

## 3. Crea la configuración del proyecto

Abre un proyecto de confianza y crea `opencode.json` en la raíz. Si ya existe, incorpora `lantis` a `provider` y actualiza `model`. Sustituye **las dos** apariciones de `YOUR_CHAT_MODEL_ID`. Si la consola indica una URL base distinta de `https://getlantis.ai/v1`, usa la de la consola. El adaptador añade `/chat/completions`.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "lantis/YOUR_CHAT_MODEL_ID",
  "provider": {
    "lantis": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Lantis",
      "options": { "baseURL": "https://getlantis.ai/v1" },
      "models": {
        "YOUR_CHAT_MODEL_ID": { "name": "Lantis Chat" }
      }
    }
  }
}
```

`lantis` es el ID local del proveedor. Solo la parte posterior a `lantis/` identifica al modelo remoto. `Lantis Chat` es una etiqueta que puedes cambiar.

## 4. Conecta la clave

Ejecuta `opencode` en esa carpeta. Escribe `/connect`, elige **Other**, indica `lantis` como ID del proveedor y pega la clave solo cuando se solicite la credencial. No guardes la clave en el repositorio. Reinicia OpenCode si el proveedor no aparece de inmediato.

## 5. Selecciona y prueba

Abre `/models`, selecciona **Lantis Chat** en Lantis y pide un saludo breve sin herramientas. Después, pide al agente que enumere los archivos de una carpeta de prueba vacía sin escribir nada. Revisa los permisos antes de aceptarlos.

Si no aparece el modelo, comprueba la carpeta actual, el ID del proveedor y la ortografía del modelo. Si funciona el texto pero fallan las herramientas, revisa las capacidades del modelo. Ante un 401, vuelve a conectar la clave con el mismo ID del proveedor, no con el nombre visible.
