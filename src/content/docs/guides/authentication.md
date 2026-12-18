---
title: Authentication
description: Create, store, and send a Lantis API key safely with every request.
---

Lantis authenticates API calls with a Bearer token. Create and manage keys in the [token console](https://getlantis.ai/console/token), then send the key in the `Authorization` header.

```http
Authorization: Bearer YOUR_LANTIS_API_KEY
```

## Create a key

1. Open the [token console](https://getlantis.ai/console/token) and create a key for the environment you are setting up.
2. Copy the value once and put it in your local secret store. Do not paste it into source code, a browser bundle, or a public issue.
3. Check the [pricing page](https://getlantis.ai/pricing) for the exact model ID your account can use.

For the examples below, use the API base URL shown by the console. The default example is `https://getlantis.ai/v1`.

## Set the key locally

Use a hidden prompt while testing from a shell. Paste the key without `Bearer`:

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

Confirm that the variable exists without printing its value:

```bash
test -n "$LANTIS_API_KEY" && echo 'API key is set'
```

## Send the header

Replace `YOUR_MODEL_ID` with a Chat Completions model ID from [Models and pricing](https://getlantis.ai/pricing). Run this test in the same shell. The request may incur a charge.

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Reply with OK only."}]}'
```

The OpenAI SDKs in the [quickstart](/quickstart/) add `Bearer` for you. Pass only the key value. If you get `401`, check for a missing key or a duplicate prefix. For `403`, check permissions and available quota in [Errors](/guides/errors/).

## Protect and rotate keys

Keep a server-side key in your deployment platform's secret manager. A frontend, mobile app, or public repository cannot keep a key private. If a key appears in a commit, log, screenshot, or client bundle, revoke it in the [token console](https://getlantis.ai/console/token), create a replacement, and update the service.

When you finish a local test, remove the shell variable:

```bash
unset LANTIS_API_KEY LANTIS_BASE_URL
```
