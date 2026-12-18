---
title: Errors
description: Use the HTTP status and response body to find the cause of a failed request and decide whether to retry.
---

## Capture the error

Run the curl example in the [quickstart](/quickstart/) once with the same key and a model that supports Chat Completions. The last line shows the HTTP status. In the JSON above it, look for `error.message` and, if present, `error.code` and `error.type`. The message often identifies a specific field or limit.

If curl reports `HTTP 000`, it didn't receive an HTTP response. Check the hostname, DNS, proxy, and TLS certificate before changing your key. Don't disable certificate verification to send credentials.

## Match the status to a fix

| Status | What to check |
| --- | --- |
| `400` | Validate the JSON and required fields. Remove optional parameters, then add them back one at a time. Check that the [endpoint](/#endpoints) supports the model. |
| `401` | Check that the running process has the right [API key](/guides/authentication/) and sends `Bearer` exactly once. Check for revocation in [API keys](https://getlantis.ai/console/token). |
| `403` | Check the key's model and group permissions. If the message mentions a balance or quota, check the account and key limits before retrying. |
| `404` | Check the full path for a missing or duplicated `/v1`. When polling a task, verify the task ID and the URL used to create it. |
| `429` | Reduce concurrency. For a temporary rate limit, respect `Retry-After` if present. Waiting won't fix an exhausted spending allowance. |
| `5xx` | Check whether the service already processed the request before retrying. Keep the request ID if the failure persists. |

## If curl works but the SDK fails

Compare the **final URL** and the model ID. With the example base URL `https://getlantis.ai/v1`, the OpenAI SDK adds `/chat/completions` itself. Use the base URL shown in your console if it differs. Make sure the application has replaced `YOUR_MODEL_ID` with an exact ID from [Models and pricing](https://getlantis.ai/pricing).

## Retry without duplicating work

For a temporary failure that's safe to repeat, try a short backoff, for example 1, 2, then 4 seconds, unless the server specifies a longer wait. Check your SDK's built-in retries first. Stop after a few attempts.

If a stream ended early or a task submission timed out, check the [usage log](https://getlantis.ai/console/log) and any existing task ID first. Resubmitting can create a second [billable request](/guides/usage-and-cost/).

If you need help, share the timestamp and time zone, HTTP method and path, model ID, status, request ID if available, and redacted error message. Remove keys, cookies, and private inputs.
