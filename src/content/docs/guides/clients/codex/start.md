---
title: Your first Codex session
description: Install the CLI, practice in an isolated folder and send a small request before opening a real repository.
---

## Prepare a key and model

Open [API keys](https://getlantis.ai/console/token) and [pricing](https://getlantis.ai/pricing). Copy an authorized Responses model ID. Keep the key in a password manager, not in your prompt. The test request may incur usage charges.

## Install and check the CLI

Open Terminal on macOS/Linux or PowerShell 7 on Windows. Install Node.js LTS with npm first. Skip the installation line if Codex is already installed.

```sh
node --version
npm --version
npm install -g @openai/codex
codex --version
```

After you see a version number, continue in the same terminal. If a command is missing, reopen the terminal and check that the npm global binaries are on `PATH`.

## Isolate this test

Use **one** block. It creates a temporary Codex home and an empty project, reads the key without echoing it, and opens a new configuration file. No existing login files are overwritten. In Bash, use your preferred text editor if `nano` is unavailable.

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

## Save the configuration

Paste this into the **editor**, not the terminal. Replace `YOUR_RESPONSES_MODEL_ID` and use the console's base URL if it differs from `https://getlantis.ai/v1`.

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

Save in Nano with `Ctrl+O`, Enter, `Ctrl+X`. In Notepad use `Ctrl+S` and verify the filename is `config.toml`, not `config.toml.txt`.

## Run and review

1. Type `codex` in the same terminal. If prompted for trust, confirm only the empty project you created.
2. Run `/status`. If the model is wrong, exit and check the file before sending any code.
3. Send “Reply only with OK, without tools.” Wait for the answer, then type `/exit`.
4. Close the terminal to discard its variable overrides. Temporary files may remain on disk. To keep this setup, merge only the provider settings using the [Codex guide](/guides/clients/codex/) and supply the key again when launching a new session.
