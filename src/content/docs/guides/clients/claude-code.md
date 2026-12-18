---
title: Claude Code
description: Route Claude Code through Anthropic Messages and map both interactive and background model choices.
---

## 1. Check the endpoint and key

Create a [Lantis API key](https://getlantis.ai/console/token). Check [models and pricing](https://getlantis.ai/pricing) for a model your key can use with **Anthropic Messages** and tools. Also choose a model for lightweight tasks. If only one compatible ID is available, start with the same ID for both roles.

Claude Code adds `/v1/messages` itself. For the example API base `https://getlantis.ai/v1`, set `ANTHROPIC_BASE_URL` to `https://getlantis.ai`. Use the Anthropic gateway address specified in your console if different; preserve any required gateway prefix.

## 2. Install and choose a setup method

Follow the [official installation instructions](https://code.claude.com/docs/en/setup) for your OS and run `claude --version`. If you manage several providers, you can use [CC-Switch](/guides/clients/cc-switch/) instead of writing the settings below.

### Supply credentials for the session

For a gateway that accepts Bearer authentication, run one block. If your console specifies `x-api-key` instead, use `ANTHROPIC_API_KEY` in place of `ANTHROPIC_AUTH_TOKEN`. Do not set both.

**macOS / Linux · Bash**

```bash
read -rsp 'Lantis API key: ' ANTHROPIC_AUTH_TOKEN; echo
export ANTHROPIC_AUTH_TOKEN
```

**Windows · PowerShell 7**

```powershell
$env:ANTHROPIC_AUTH_TOKEN = Read-Host 'Lantis API key' -MaskInput
```

### Map model aliases

Back up `~/.claude/settings.json` (Windows: `%USERPROFILE%\.claude\settings.json`). Create the directory and file if needed. Merge these keys into the existing `env` object. Replace both placeholders everywhere; `YOUR_MAIN_MODEL_ID` is for the primary session, `YOUR_SMALL_MODEL_ID` for the Haiku alias. These user settings affect other projects too.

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

## 3. Test both routes

From the same shell, enter a trusted folder and run `claude`. Check `/status` and ask for a one-word greeting without tools. Then run `claude --model haiku -p "Reply only with OK"` from the shell to exercise the lightweight alias. Check both requests in Lantis.

If only the second request fails, verify access to the small model before rotating the key. For a 404, check for `/v1/v1/messages`. For a 401, check the auth scheme and conflicting credentials. Restore your previous settings before switching back to a different service.
