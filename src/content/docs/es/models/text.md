---
title: Modelos de texto
description: Usa Chat Completions, Responses y Anthropic Messages con los modelos de texto de Lantis y elige el contrato adecuado para tu cliente.
---

Los modelos de texto de Lantis comparten una clave API y una URL base, pero exponen tres contratos de solicitud. Elige el contrato que ya admite tu cliente y confirma que el ID exacto del modelo acepta ese protocolo. La disponibilidad y los precios aparecen en [Modelos y precios](https://getlantis.ai/pricing).

## Chat Completions

Usa Chat Completions para aplicaciones conversacionales, resúmenes, extracción y clientes basados en el SDK de OpenAI. La URL base de la API es `https://api.getlantis.ai/v1`; el endpoint es `POST /chat/completions`. El SDK de OpenAI añade la ruta automáticamente.

```bash
curl -sS https://api.getlantis.ai/v1/chat/completions \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Responde solo OK."}]}'
```

Consulta el [inicio rápido](/es/quickstart/) para una primera solicitud completa con curl, Python y Node.js.

## Responses

Usa Responses con clientes y agentes de programación que admitan la API Responses de OpenAI, incluido el uso de herramientas y flujos estructurados. La URL base sigue siendo `https://api.getlantis.ai/v1`; el endpoint es `POST /responses`. Un Chat Completions correcto no demuestra que el modelo admita Responses, streaming o herramientas, así que revisa su ficha antes de integrarlo.

Consulta la [guía de Codex](/es/guides/clients/codex/) para una configuración completa del proveedor.

## Anthropic Messages

Usa Anthropic Messages con Claude Code o cualquier cliente basado en la API de mensajes de Anthropic. El cliente añade `/v1/messages`; asigna `https://api.getlantis.ai` a `ANTHROPIC_BASE_URL` sin duplicar `/v1`.

```bash
export ANTHROPIC_BASE_URL='https://api.getlantis.ai'
```

Consulta la [guía de Claude Code](/es/guides/clients/claude-code/) para configurar el cliente y verificar la conexión.

## Comprueba antes de cambiar de modelo

- Confirma el ID exacto del modelo, no su nombre visible, en [Modelos y precios](https://getlantis.ai/pricing).
- Verifica que el modelo admite el contrato elegido: Chat Completions, Responses o Anthropic Messages.
- Comprueba si ese modelo admite streaming, entrada de imagen, llamadas a herramientas o salida estructurada.
- Usa los precios por token, el límite de contexto y los permisos del grupo del modelo al calcular el coste. Consulta [Uso y coste](/es/guides/usage-and-cost/).

Si una solicitud falla después de cambiar solo el ID del modelo, revisa el endpoint y el formato antes de cambiar de modelo de nuevo. Consulta [Errores](/es/guides/errors/) para diagnosticar por código de estado.
