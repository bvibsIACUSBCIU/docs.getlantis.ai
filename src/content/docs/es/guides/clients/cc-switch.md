---
title: CC-Switch
description: Gestiona perfiles de Codex y Claude Code desde una aplicación de escritorio y comprueba la ruta de cada CLI.
---

## 1. Prepara las claves y los modelos

Consulta [Claves de API](https://getlantis.ai/console/token) y [Modelos y precios](https://getlantis.ai/pricing) para confirmar los permisos de cada aplicación. Codex necesita Responses y Claude Code, Anthropic Messages. Si las claves o permisos son distintos, crea perfiles independientes.

## 2. Instala y guarda una copia

Descarga [CC-Switch](https://github.com/farion1231/cc-switch/releases) para tu sistema. Instala las CLI por separado. Cierra las sesiones abiertas, haz copias privadas de `~/.codex/config.toml`, `~/.codex/auth.json` y `~/.claude/settings.json` si existen y anota qué proveedor estaba activo en cada aplicación.

## 3. Añade Lantis

### Opción A: un perfil por aplicación

Selecciona la aplicación, pulsa **+**, elige un proveedor personalizado y llámalo `Lantis Codex` o `Lantis Claude`. Pega la clave en el campo de credenciales. Sustituye cada ID de ejemplo por el ID autorizado exacto.

| Aplicación | URL base | Protocolo y modelo |
| --- | --- | --- |
| [Codex](/es/guides/clients/codex/) | `https://getlantis.ai/v1` | Responses · `YOUR_RESPONSES_MODEL_ID` |
| [Claude Code](/es/guides/clients/claude-code/) | `https://getlantis.ai` | Anthropic Messages · `YOUR_MESSAGES_MODEL_ID` |

Las direcciones de la consola prevalecen sobre estos ejemplos. En la vista previa de Codex comprueba `wire_api = "responses"`. En Claude Code revisa el modelo principal y todos los alias habilitados, incluido Haiku para tareas ligeras. No añadas la ruta final de la operación.

### Opción B: un proveedor universal

Si tu versión ofrece **Add Universal Provider**, úsalo solo cuando ambos clientes compartan pasarela y clave.

1. Pulsa **+ → Add Universal Provider → Custom Gateway**.
2. Indica `https://getlantis.ai` como raíz de la pasarela y `https://getlantis.ai` como sitio web. Introduce la clave localmente.
3. En **Enabled Apps**, selecciona solo los clientes que vas a configurar. Compara las URL generadas y los modelos con la tabla anterior. Si no coinciden, utiliza perfiles separados.
4. Guarda el proveedor. No compartas perfiles exportados ni enlaces de importación que contengan credenciales.

## 4. Activa, verifica y revierte

Activa el proveedor guardado en la pestaña de cada aplicación. Reinicia las CLI y envía un mensaje breve sin herramientas. Comprueba el modelo y la hora de la solicitud en Lantis. Guardar un perfil no demuestra que esté activo.

Si falla un cliente, comprueba si se repite `/v1` o si las variables de la terminal anulan el perfil seleccionado. Para volver atrás, selecciona el proveedor anterior y reinicia la CLI. Si necesitas restaurar las copias privadas, cierra antes CC-Switch.
