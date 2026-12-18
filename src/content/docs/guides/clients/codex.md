---
title: Codex
description: Configure a Lantis Responses provider for Codex CLI and test it without replacing your existing login.
---

## 1. Check model access

Create a [Lantis API key](https://getlantis.ai/console/token). Check [models and pricing](https://getlantis.ai/pricing) and confirm that your key can use a model with **Responses**, streaming and tool support. A successful Chat Completions request alone does not establish compatibility.

## 2. Choose how to configure Codex

For a guided installation with Windows and macOS/Linux commands, follow [Your first Codex session](/guides/clients/codex/start/). If you already use a profile manager, you can [configure CC-Switch](/guides/clients/cc-switch/) instead. Use only one method to manage the active provider.

### Manual setup

Run `codex --version`. If the command is missing, install the CLI with `npm install -g @openai/codex` using a current Node.js LTS release.

Back up `~/.codex/config.toml` (Windows: `%USERPROFILE%\.codex\config.toml`). If `CODEX_HOME` is set, use that directory instead. Merge the first two settings **above the first table** and add the provider table once. Replace `YOUR_RESPONSES_MODEL_ID` with the exact ID, not a display name.

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

Use the base URL shown in your console if it differs from `https://getlantis.ai/v1`. Codex adds `/responses`. `env_key` names an environment variable; never paste a secret there. Export `LANTIS_API_KEY` before launching Codex as shown in the [terminal walkthrough](/guides/clients/codex/start/). Leave `auth.json` unchanged.

## 3. Verify the connection

Run `codex` in a trusted folder. Check `/status` for the current model and provider, then ask: “Reply only with OK. Do not use tools.” Compare the request time and model with your Lantis usage records. A model's self-description is not proof of routing.

## Common problems

- **Missing environment variable or 401:** start Codex from the shell where you set the key. An already running editor may not inherit it.
- **404 or unsupported operation:** check for a duplicated `/v1` or `/responses` and confirm Responses access for this model.
- **Old provider still active:** check profile and project overrides. To revert, restore the backup, close the test shell and restart Codex.
