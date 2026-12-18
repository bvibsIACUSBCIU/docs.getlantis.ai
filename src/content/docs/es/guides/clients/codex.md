---
title: Codex
description: Configura un proveedor de Responses en Codex CLI sin sustituir tus credenciales de inicio de sesión.
---

## 1. Comprueba el acceso al modelo

Crea una [clave de API de Lantis](https://getlantis.ai/console/token). Consulta [modelos y precios](https://getlantis.ai/pricing) y confirma que tu clave permite usar un modelo compatible con **Responses**, streaming y herramientas. Una respuesta correcta de Chat Completions no garantiza esa compatibilidad.

## 2. Elige un método de configuración

Si necesitas instrucciones para Windows, macOS o Linux, sigue [Tu primera sesión de Codex](/es/guides/clients/codex/start/). Si prefieres gestionar perfiles desde una aplicación, puedes [configurar CC-Switch](/es/guides/clients/cc-switch/). Usa un solo método para gestionar el proveedor activo.

### Configuración manual

Ejecuta `codex --version`. Si no se reconoce el comando, instala la CLI con `npm install -g @openai/codex` desde una versión LTS reciente de Node.js.

Guarda una copia de `~/.codex/config.toml` (Windows: `%USERPROFILE%\.codex\config.toml`). Si definiste `CODEX_HOME`, usa ese directorio. Integra las dos primeras opciones **antes de la primera tabla** y añade la tabla del proveedor una sola vez. Sustituye `YOUR_RESPONSES_MODEL_ID` por el ID exacto, no por el nombre visible.

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

Si la consola muestra una URL base distinta de `https://getlantis.ai/v1`, usa la de la consola. Codex añade `/responses`. `env_key` contiene el nombre de la variable, nunca la clave. Exporta `LANTIS_API_KEY` antes de iniciar Codex como indica el [tutorial de terminal](/es/guides/clients/codex/start/). No modifiques `auth.json`.

## 3. Verifica la conexión

Ejecuta `codex` en una carpeta de confianza. Consulta el modelo y proveedor con `/status` y pide: «Responde solo OK, sin usar herramientas». Compara la hora y el modelo con el registro de uso de Lantis. La identificación que da el modelo no demuestra qué proveedor atendió la solicitud.

## Problemas frecuentes

- **Falta una variable o aparece 401:** inicia Codex desde la terminal donde definiste la clave. Un editor abierto con anterioridad puede no heredarla.
- **404 u operación no admitida:** descarta que se repitan `/v1` o `/responses` y confirma el acceso a Responses para el modelo elegido.
- **Sigue activo otro proveedor:** revisa los ajustes del perfil y del proyecto. Para volver atrás, restaura la copia, cierra la terminal de prueba y reinicia Codex.
