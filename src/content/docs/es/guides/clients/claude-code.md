---
title: Claude Code
description: Conecta Claude Code mediante Anthropic Messages y asigna modelos al chat y a las tareas en segundo plano.
---

## 1. Comprueba el endpoint y la clave

Crea una [clave de API de Lantis](https://getlantis.ai/console/token). En [modelos y precios](https://getlantis.ai/pricing), busca un modelo autorizado que admita **Anthropic Messages** y herramientas. Elige también uno para tareas ligeras. Si solo tienes un ID compatible, empieza con el mismo para ambas funciones.

Claude Code añade `/v1/messages`. Para la base de ejemplo `https://getlantis.ai/v1`, asigna `https://getlantis.ai` a `ANTHROPIC_BASE_URL`. Si la consola indica otra dirección para Anthropic, usa esa dirección y conserva los prefijos necesarios de la pasarela.

## 2. Instala y elige cómo configurar

Sigue las [instrucciones oficiales](https://code.claude.com/docs/en/setup) de tu sistema y ejecuta `claude --version`. Si gestionas varios proveedores, puedes usar [CC-Switch](/es/guides/clients/cc-switch/) en lugar de editar los ajustes siguientes.

### Proporciona las credenciales de la sesión

Si la pasarela acepta autenticación Bearer, ejecuta uno de estos bloques. Si la consola exige `x-api-key`, sustituye `ANTHROPIC_AUTH_TOKEN` por `ANTHROPIC_API_KEY`. No definas ambas variables.

**macOS / Linux · Bash**

```bash
read -rsp 'Lantis API key: ' ANTHROPIC_AUTH_TOKEN; echo
export ANTHROPIC_AUTH_TOKEN
```

**Windows · PowerShell 7**

```powershell
$env:ANTHROPIC_AUTH_TOKEN = Read-Host 'Lantis API key' -MaskInput
```

### Asigna los alias de modelos

Guarda una copia de `~/.claude/settings.json` (Windows: `%USERPROFILE%\.claude\settings.json`). Si no existen, crea la carpeta y el archivo. Integra los campos en el objeto `env` existente. Sustituye todas las apariciones de `YOUR_MAIN_MODEL_ID` por el modelo principal y `YOUR_SMALL_MODEL_ID` por el modelo del alias Haiku. Estos ajustes de usuario también afectan a otros proyectos.

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://getlantis.ai",
    "ANTHROPIC_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "YOUR_SMALL_MODEL_ID"
  }
}
```

## 3. Prueba ambas rutas

Desde la misma terminal, entra en una carpeta de confianza y ejecuta `claude`. Revisa `/status` y pide un saludo de una palabra sin herramientas. Después, desde la terminal, ejecuta `claude --model haiku -p "Responde solo OK"` para probar el alias ligero. Comprueba ambas solicitudes en Lantis.

Si solo falla la segunda, revisa el acceso al modelo ligero antes de cambiar la clave. Ante un 404, busca `/v1/v1/messages`. Ante un 401, revisa el tipo de autenticación y las credenciales en conflicto. Restaura los ajustes anteriores antes de volver a otro servicio.
