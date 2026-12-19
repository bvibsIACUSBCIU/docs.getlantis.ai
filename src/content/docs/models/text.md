---
title: Text models
description: Use Chat Completions, Responses, and Anthropic Messages with Lantis text models, and choose the right contract for your client.
---

Text models on Lantis share one API key and one base URL, but they expose three request contracts. Choose the contract your client already supports, then confirm that the exact model ID accepts that protocol. Model availability and prices are listed on [Models & Pricing](https://getlantis.ai/pricing).

## Chat Completions

Use Chat Completions for conversational applications, summarization, extraction, and any client built for the OpenAI SDK. The API base URL is `https://api.getlantis.ai/v1`; the endpoint is `POST /chat/completions`. The OpenAI SDK appends the path for you.

```bash
curl -sS https://api.getlantis.ai/v1/chat/completions \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Reply with OK."}]}'
```

See the [quickstart](/quickstart/) for a complete first request in curl, Python, and Node.js.

## Responses

Use Responses for clients and coding agents that support the OpenAI Responses API, including tool use and structured workflows. The base URL is still `https://api.getlantis.ai/v1`; the endpoint is `POST /responses`. A successful Chat Completions call does not prove that a model supports Responses, streaming, or tools, so check the model entry before integrating.

See the [Codex guide](/guides/clients/codex/) for a complete provider configuration.

## Anthropic Messages

Use Anthropic Messages for Claude Code or any client built for the Anthropic Messages API. The client adds `/v1/messages`; set `ANTHROPIC_BASE_URL` to `https://api.getlantis.ai` without adding `/v1` twice.

```bash
export ANTHROPIC_BASE_URL='https://api.getlantis.ai'
```

See the [Claude Code guide](/guides/clients/claude-code/) for the client configuration and verification steps.

## Check before switching models

- Confirm the exact model ID, not its display name, in [Models & Pricing](https://getlantis.ai/pricing).
- Verify that the model supports your chosen contract: Chat Completions, Responses, or Anthropic Messages.
- Check whether streaming, image input, tool calls, or structured output are available for that model.
- Use the model's token prices, context limit, and group permissions when estimating cost. See [Usage and cost](/guides/usage-and-cost/).

If a request fails after changing only the model ID, check the endpoint and request format before changing the model again. See [Errors](/guides/errors/) for status-based troubleshooting.
