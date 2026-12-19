---
title: 文本模型
description: 使用 Chat Completions、Responses 和 Anthropic Messages 调用 Lantis 文本模型，为客户端选择合适的协议。
---

Lantis 的文本模型共用一个 API Key 和基础地址，但提供三种请求协议。请优先选择客户端已经支持的协议，再确认具体模型 ID 是否支持该接口。模型可用性和价格请查看[模型与价格](https://getlantis.ai/pricing)。

## Chat Completions

适用于对话应用、摘要、信息提取，以及基于 OpenAI SDK 的客户端。API 基础地址为 `https://api.getlantis.ai/v1`，接口为 `POST /chat/completions`。OpenAI SDK 会自动拼接该路径。

```bash
curl -sS https://api.getlantis.ai/v1/chat/completions \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"只回复 OK。"}]}'
```

完整的首次调用示例（curl、Python 和 Node.js）请查看[快速开始](/zh/quickstart/)。

## Responses

适用于支持 OpenAI Responses API 的客户端和编程助手，包括工具调用和结构化工作流。基础地址仍为 `https://api.getlantis.ai/v1`，接口为 `POST /responses`。Chat Completions 调用成功，并不能证明模型支持 Responses、流式输出或工具调用，接入前请核对模型说明。

完整的提供商配置请查看 [Codex 指南](/zh/guides/clients/codex/)。

## Anthropic Messages

适用于 Claude Code 或基于 Anthropic Messages API 的客户端。客户端会自行追加 `/v1/messages`；`ANTHROPIC_BASE_URL` 应设为 `https://api.getlantis.ai`，不要重复添加 `/v1`。

```bash
export ANTHROPIC_BASE_URL='https://api.getlantis.ai'
```

客户端配置与验证步骤请查看 [Claude Code 指南](/zh/guides/clients/claude-code/)。

## 切换模型前先确认

- 在[模型与价格](https://getlantis.ai/pricing)中确认准确的模型 ID，不要使用展示名称。
- 确认模型支持所需协议：Chat Completions、Responses 或 Anthropic Messages。
- 核对模型是否支持流式输出、图片输入、工具调用或结构化输出。
- 估算费用时，使用该模型的 token 单价、上下文限制和分组权限。参见[用量与费用](/zh/guides/usage-and-cost/)。

如果只更换模型 ID 后请求失败，请先检查接口路径和请求格式，再考虑更换模型。可按状态码参阅[错误排查](/zh/guides/errors/)。
