---
title: OpenCode
description: Add Lantis as a custom OpenAI-compatible provider and select a model per project in OpenCode.
---

## 1. Choose a compatible model

Create a [Lantis key](https://getlantis.ai/console/token) and check [models and pricing](https://getlantis.ai/pricing). The adapter below uses Chat Completions. Choose an authorized model with streaming and tool calling, not a Responses-only model.

## 2. Install OpenCode

With Node.js LTS and npm installed, run these commands in Terminal or PowerShell. If you use another package manager, see the [installation guide](https://opencode.ai/docs/).

```sh
npm install -g opencode-ai
opencode --version
```

## 3. Create the project configuration

Open a trusted project and create `opencode.json` at its root. If it already exists, merge the `lantis` entry into `provider` and update `model`. Replace **both** occurrences of `YOUR_CHAT_MODEL_ID`. Use the base URL from the console if different from `https://getlantis.ai/v1`; the adapter adds `/chat/completions`.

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

`lantis` is the local provider ID. Only the part after `lantis/` identifies the remote model. `Lantis Chat` is a display label and can be changed freely.

## 4. Connect the key

Run `opencode` in that folder. Enter `/connect`, choose **Other**, enter `lantis` as the provider ID and paste the key only in the credential prompt. Do not commit a key to the project. Restart OpenCode if the new provider does not appear immediately.

## 5. Select and test

Open `/models`, choose **Lantis Chat** under Lantis and ask for a short greeting without tools. Then ask the agent to list files in an empty test directory without writing anything. Review permission prompts before approving them.

If the model is missing, check the working directory, provider ID and model spelling. If text works but tools fail, check model capabilities. For a 401, reconnect the key under the same provider ID, not the display name.
