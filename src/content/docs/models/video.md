---
title: Video models
description: Call video models on Lantis, including Seedance, Wan, Kling, MiniMax, and Runway asynchronous task workflows.
---

Video models on Lantis generate video from text, images, or reference media. Most video families use an asynchronous workflow: submit a task, receive a task identifier, poll for completion, and then retrieve the generated file or result. Because each family has its own request fields, use the exact model entry rather than a shared chat schema.

Check [Models & Pricing](https://getlantis.ai/pricing) for the models currently available in your account, their supported inputs, durations, resolutions, and billing units.

## How asynchronous tasks work

1. **Submit a task** with the model ID, prompt, and the input media fields required by that model.
2. **Save the task ID** returned by the service. Do not submit the same generation repeatedly while a task is still running.
3. **Poll task status** using the status mechanism listed for the model. Wait for a completed or failed state rather than assuming the task failed after a client timeout.
4. **Retrieve and store the result** before the provider's result link expires. If you need the video long-term, copy it to your own storage.

A client timeout or dropped connection does not necessarily mean the task was not created or billed. Check the task status before retrying.

## Seedance

Seedance video models use their own task and asset fields for text-to-video, image-to-video, and reference-driven generation. Confirm the model ID, duration, resolution, and input requirements in the model entry. If your workflow manages reusable media assets, follow the asset rules and retention settings shown for that feature.

## Wan and Kling

Wan and Kling models expose task-based generation with model-specific inputs for text, first-frame images, or reference content. Check whether your chosen model is a text-to-video, image-to-video, or reference-to-video variant, then map only the fields that variant accepts.

## MiniMax and Runway

MiniMax and Runway video models may accept text, image, or reference inputs depending on the selected model. Verify the output aspect ratio, duration, resolution, and whether the result is returned as a URL or an asset before building the download step.

## Before you submit a task

- Confirm the exact model ID and its input modes in [Models & Pricing](https://getlantis.ai/pricing).
- Know the billing unit: video models are often priced by generated second or task, not by token.
- Keep API keys on the server and avoid putting them in browser-generated video requests.
- Poll conservatively and cache task statuses in your own system so a page refresh does not resubmit the task.
- Download the result promptly and do not rely on provider URLs as permanent storage.

For a failed submission or polling error, see [Errors](/guides/errors/) and [Usage and cost](/guides/usage-and-cost/).
