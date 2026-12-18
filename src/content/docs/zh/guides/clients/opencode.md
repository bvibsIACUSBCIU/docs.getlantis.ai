---
title: OpenCode
description: 在 OpenCode 中添加兼容 OpenAI 的 Lantis 提供商，并为不同项目指定默认模型。
---

## 1. 选择兼容模型

创建 [Lantis 密钥](https://getlantis.ai/console/token)，查看[模型与价格](https://getlantis.ai/pricing)。下方适配器使用 Chat Completions，请选择有权调用且支持流式输出和工具调用的模型，不能只支持 Responses。

## 2. 安装 OpenCode

准备好 Node.js LTS 和 npm 后，在终端或 PowerShell 运行以下命令。若使用其他包管理器，请参阅[安装说明](https://opencode.ai/docs/)。

```sh
npm install -g opencode-ai
opencode --version
```

## 3. 创建项目配置

进入可信项目，在根目录创建 `opencode.json`。若已有配置，将 `lantis` 合并到 `provider` 中并更新 `model`。替换**两处** `YOUR_CHAT_MODEL_ID`。示例基址为 `https://getlantis.ai/v1`，实际以控制台为准；适配器会追加 `/chat/completions`。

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

`lantis` 是本地提供商 ID，`lantis/` 后面的部分才是远端模型 ID。`Lantis Chat` 只是显示名称，可以自定义。

## 4. 关联密钥

在该目录运行 `opencode`。输入 `/connect`，选择 **Other**，提供商 ID 填 `lantis`，仅在凭据输入框中粘贴密钥。不要把密钥提交到仓库。若新提供商未立即出现，重启 OpenCode。

## 5. 选择并测试模型

打开 `/models`，选择 Lantis 下的 **Lantis Chat**，让模型“不使用工具，简短问好”。接着请它列出空测试目录中的文件，不进行写入。确认权限请求符合预期后再批准。

找不到模型时核对工作目录、提供商 ID 和模型拼写。文本正常但工具调用失败时检查模型能力。遇到 401，使用同一个提供商 ID 重新关联密钥，而不是填写显示名称。
