---
title: Usage and cost
description: Estimate the cost of a request from its token counts and compare it with the charge in your Lantis usage log.
---

Use [Models and pricing](https://getlantis.ai/pricing) to plan a request. To see what a completed call actually cost, open the [usage log](https://getlantis.ai/console/log). Match the exact model ID, not just the model family.

## Read the token counts

If you ran the [quickstart](/quickstart/) with curl, look for `usage` in the JSON response. With the Python or Node.js example, inspect `reply.usage`. A Chat Completions response might include:

```json
{
  "usage": {
    "prompt_tokens": 1200,
    "completion_tokens": 300,
    "total_tokens": 1500
  }
}
```

`prompt_tokens` counts input, including any conversation history you sent. `completion_tokens` counts output. `total_tokens` already includes both. Don't add it to the other two counts or multiply it by a single rate if input and output have different prices.

## Estimate a token-based charge

1. Find `YOUR_MODEL_ID` on the pricing page, replacing the placeholder with the ID from your request. Check the applicable group and billing unit.
2. If both rates are per **million tokens**, multiply each count by its own rate, add the results, then divide by 1,000,000.
3. For example, at hypothetical rates of $2 per million input tokens and $8 per million output tokens, the sample above costs `(1,200 × 2 + 300 × 8) / 1,000,000 = $0.0048`. These are illustrative rates, not a Lantis price quote.

If cached input has a separate rate, split it out of the input count before applying the regular rate. For models billed per image, second, or call, use that unit and the selected settings, such as resolution or duration, instead of the token formula.

## Reconcile a charge

Open the [usage log](https://getlantis.ai/console/log) and locate the request by time and model. If several calls look alike, compare the key name or request ID where available. Check whether the SDK retried the request or whether you ran more than one quickstart example.

A timeout or an interrupted stream can leave you without a final `usage` field even if the model produced output. Check the log and, for an asynchronous job, its status before submitting it again. If the charge is still unclear, keep the timestamp with time zone, model ID, request ID, and your calculation. Never include the API key.
