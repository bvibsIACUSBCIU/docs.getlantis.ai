---
title: Quickstart
description: Send your first Chat Completions request to Lantis with curl, Python, or Node.js and check the reply.
---

## 1. Create a key and choose a model

Open [API keys](https://getlantis.ai/console/token) and create a key for development. In [Models and pricing](https://getlantis.ai/pricing), find a model that supports Chat Completions and check that your key has access. Copy its exact ID, not its display name.

In Bash, replace `YOUR_MODEL_ID` with that ID. The example uses `https://getlantis.ai/v1` as the base URL. **If your console shows a different address, use the one in the console.** Paste the key at the hidden prompt, without `Bearer`.

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
export LANTIS_MODEL='YOUR_MODEL_ID'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

## 2. Send a message

Run **one** example from the same shell. Each example makes a separate, potentially billable request. The SDKs append `/chat/completions` to the base URL; only curl needs the full path.

### curl

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -w '\nHTTP %{http_code}\n' \
  -d "{\"model\":\"$LANTIS_MODEL\",\"messages\":[{\"role\":\"user\",\"content\":\"Reply with OK only.\"}]}"
```

### Python

Install the client with `python -m pip install openai`, then run this script with the same Python interpreter:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["LANTIS_API_KEY"],
    base_url=os.environ["LANTIS_BASE_URL"],
)
reply = client.chat.completions.create(
    model=os.environ["LANTIS_MODEL"],
    messages=[{"role": "user", "content": "Reply with OK only."}],
)
print(reply.choices[0].message.content)
```

### Node.js

Run `npm install openai`. Save the following as `hello.mjs` and run `node hello.mjs`:

```js
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.LANTIS_API_KEY,
  baseURL: process.env.LANTIS_BASE_URL,
});
const reply = await client.chat.completions.create({
  model: process.env.LANTIS_MODEL,
  messages: [{ role: 'user', content: 'Reply with OK only.' }],
});
console.log(reply.choices[0].message.content);
```

## 3. Check the result

With curl, look for `HTTP 200` at the end and the reply in `choices[0].message.content` in the JSON above it. The SDK examples print that field directly. For this test, the expected answer is `OK`.

- If you see `401`, check [Authentication](/guides/authentication/). For other failures, start with the [error message](/guides/errors/).
- If the response includes `usage`, compare its token counts with your [estimated cost](/guides/usage-and-cost/).
- Before switching to a different kind of model, check [which endpoint to use](/#endpoints). Changing the model ID alone may not be enough.

When you finish testing, run `unset LANTIS_API_KEY` in the shell.
