---
title: CC-Switch
description: Manage separate Codex and Claude Code profiles from one desktop app and verify which route each CLI uses.
---

## 1. Prepare keys and model IDs

Use [Lantis API keys](https://getlantis.ai/console/token) and [models and pricing](https://getlantis.ai/pricing) to confirm permissions for each app. Codex needs Responses; Claude Code needs Anthropic Messages. If the keys or access rules differ, use separate profiles rather than sharing one key.

## 2. Install and back up

Download [CC-Switch](https://github.com/farion1231/cc-switch/releases) for your OS. Install the target CLIs separately. Close running sessions, back up `~/.codex/config.toml`, `~/.codex/auth.json` and `~/.claude/settings.json` if present, and keep those copies private. Record the previous active provider for each app.

## 3. Add Lantis

### Option A: one profile per app

Select the target application, click **+**, choose a custom provider and name it `Lantis Codex` or `Lantis Claude`. Paste the key into the credential field. Replace each example ID with the exact authorized ID.

| App | Base URL | Protocol and model |
| --- | --- | --- |
| [Codex](/guides/clients/codex/) | `https://getlantis.ai/v1` | Responses · `YOUR_RESPONSES_MODEL_ID` |
| [Claude Code](/guides/clients/claude-code/) | `https://getlantis.ai` | Anthropic Messages · `YOUR_MESSAGES_MODEL_ID` |

The console takes precedence over these examples. In the Codex configuration preview check `wire_api = "responses"`. In Claude Code check the main model and all enabled aliases, including Haiku for lightweight tasks. Do not append the final operation path yourself.

### Option B: a universal provider

If your version offers **Add Universal Provider**, use it only when both clients share the gateway and key.

1. Click **+ → Add Universal Provider → Custom Gateway**.
2. Set the gateway root to `https://getlantis.ai`, the website to `https://getlantis.ai` and enter the key locally.
3. Under **Enabled Apps**, select only the clients you intend to configure. Check the generated URLs and model mappings against the table above. If they differ, use separate profiles instead.
4. Save the provider. Never share a profile export or import URL containing credentials.

## 4. Activate, verify and revert

Enable the saved provider separately in each app tab. Restart each CLI and send a short prompt without tools. Check the model and request time in Lantis. Saving a profile alone does not prove it is active.

If one client fails, check its base URL for a duplicate `/v1` and look for shell variables overriding the selected profile. To revert, reselect the previous provider and restart the CLI. If needed, close CC-Switch before restoring private backups.
