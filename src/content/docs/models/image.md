---
title: Image models
description: Choose and call image models on Lantis, including OpenAI Images, Gemini native image, Wan, and Seedream.
---

Image models on Lantis generate or edit images from text prompts and optional reference images. Unlike text models, they keep their own request contracts: an image request is not a Chat Completions message, and the fields for size, count, and output format depend on the model. Check [Models & Pricing](https://getlantis.ai/pricing) for the model IDs currently available to your account.

## What to confirm before calling

1. The exact model ID and the interface listed for it in the catalog.
2. Whether it accepts text-only prompts, reference images, or both.
3. Supported size, aspect ratio, number of images, and output format.
4. The billing unit shown on the pricing page — for example, per generated image rather than per token.

Do not copy parameters from one image family to another. A parameter accepted by one model may be ignored or rejected by another.

## OpenAI Images

OpenAI image models use their image-generation contract rather than the chat contract. Use the model ID and image parameters documented for that model, and send the request to the image endpoint shown in Lantis documentation or the model listing.

For interactive use, open the [Lantis console](https://getlantis.ai/console) and select an image model from the available catalog. For API use, keep the API key on the server and read the generated image from the response format you request.

## Gemini image

Gemini image models can generate and edit images through their native image interface. Use the endpoint and fields specific to the selected Gemini model, and verify whether the model expects a reference image or a text-only prompt.

## Wan / Seedream

Wan and Seedream image models expose their own prompt, reference-image, size, and seed fields. Check the model entry carefully before mapping parameters from an existing application, especially when switching from a chat or OpenAI image model.

## Working with generated files

Image responses may return image data inline or a URL. If you need to keep an image, store a copy in your own systems according to the response format and retention terms shown for that model. See the [Privacy Policy](/privacy-policy/) for how Lantis handles generated assets. For cost, compare the number and resolution of generated images with the pricing page.

If a request fails, start with [Errors](/guides/errors/) and check that the model supports the endpoint and parameters you sent.
