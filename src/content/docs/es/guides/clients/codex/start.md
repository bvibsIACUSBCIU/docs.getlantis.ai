---
title: Tu primera sesión de Codex
description: Instala la CLI y prueba una solicitud en una carpeta aislada antes de abrir tu repositorio.
---

## Prepara la clave y el modelo

Abre [Claves de API](https://getlantis.ai/console/token) y [Precios](https://getlantis.ai/pricing). Copia el ID de un modelo de Responses autorizado. Guarda la clave en un gestor de contraseñas y no la incluyas en el mensaje. La prueba puede generar cargos.

## Instala y comprueba la CLI

Abre Terminal en macOS/Linux o PowerShell 7 en Windows. Primero instala Node.js LTS con npm. Omite la línea de instalación si ya tienes Codex.

```sh
node --version
npm --version
npm install -g @openai/codex
codex --version
```

Cuando aparezca la versión, sigue en la misma terminal. Si falta un comando, vuelve a abrirla y comprueba que `PATH` incluye los ejecutables globales de npm.

## Aísla la prueba

Ejecuta **un solo** bloque. Se crea un directorio temporal de Codex y un proyecto vacío, se lee la clave sin mostrarla y se abre un archivo de configuración nuevo. No se sobrescriben tus credenciales. En Bash, sustituye `nano` por tu editor si no está instalado.

### macOS / Linux · Bash

```bash
export CODEX_HOME="$(mktemp -d)"
mkdir "$CODEX_HOME/project" && cd "$CODEX_HOME/project"
read -rsp 'Lantis API key: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
nano "$CODEX_HOME/config.toml"
```

### Windows · PowerShell 7

```powershell
$env:CODEX_HOME = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path "$env:CODEX_HOME\project" -Force | Out-Null
Set-Location "$env:CODEX_HOME\project"
$env:LANTIS_API_KEY = Read-Host 'Lantis API key' -MaskInput
notepad "$env:CODEX_HOME\config.toml"
```

## Guarda la configuración

Pega este bloque en el **editor**, no en la terminal. Sustituye `YOUR_RESPONSES_MODEL_ID` y usa la URL base de la consola si difiere de `https://getlantis.ai/v1`.

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

En Nano guarda con `Ctrl+O`, Intro y `Ctrl+X`. En el Bloc de notas usa `Ctrl+S` y comprueba que se llame `config.toml`, no `config.toml.txt`.

## Ejecuta y revisa

1. Escribe `codex` en la misma terminal. Si te pide confirmar la confianza, acepta solo la carpeta vacía que acabas de crear.
2. Ejecuta `/status`. Si el modelo no coincide, sal y revisa el archivo antes de enviar código.
3. Envía «Responde solo OK, sin herramientas». Espera la respuesta y escribe `/exit`.
4. Cierra la terminal para descartar los cambios en las variables. Los archivos temporales pueden permanecer en disco. Para conservar la configuración, integra solo los ajustes del proveedor según la [guía de Codex](/es/guides/clients/codex/) y vuelve a proporcionar la clave al iniciar otra sesión.
