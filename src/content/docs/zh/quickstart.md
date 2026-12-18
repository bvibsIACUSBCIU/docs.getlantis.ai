---
title: 快速开始
description: 使用 curl、Python 或 Node.js 向 Lantis 发送第一条 Chat Completions 请求，并检查模型回复。
---

## 1. 创建密钥并选择模型

打开[令牌管理](https://getlantis.ai/console/token)，创建一把用于开发的 API 密钥。在[模型与价格](https://getlantis.ai/pricing)中选择支持 Chat Completions 的模型，确认密钥有权调用该模型，再复制完整的模型 ID。不要用展示名称代替 ID。

将下面的 `YOUR_MODEL_ID` 替换为实际模型 ID，在 Bash 中执行。示例使用 `https://getlantis.ai/v1` 作为基础地址，**实际地址以控制台为准**。看到提示后只粘贴密钥，不加 `Bearer`。输入时终端不会回显。

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
export LANTIS_MODEL='YOUR_MODEL_ID'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

## 2. 发送消息

在同一个终端里**任选一种**方式测试。每个示例都会单独发起一次请求，可能产生费用。SDK 会自动拼接 `/chat/completions`，只有 curl 需要写出完整路径。

### curl

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -w '\nHTTP %{http_code}\n' \
  -d "{\"model\":\"$LANTIS_MODEL\",\"messages\":[{\"role\":\"user\",\"content\":\"只回复 OK。\"}]}"
```

### Python

运行 `python -m pip install openai` 安装客户端，然后用同一个 Python 解释器执行以下代码：

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["LANTIS_API_KEY"],
    base_url=os.environ["LANTIS_BASE_URL"],
)
reply = client.chat.completions.create(
    model=os.environ["LANTIS_MODEL"],
    messages=[{"role": "user", "content": "只回复 OK。"}],
)
print(reply.choices[0].message.content)
```

### Node.js

运行 `npm install openai` 安装客户端。将下面的代码保存为 `hello.mjs`，再执行 `node hello.mjs`：

```js
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.LANTIS_API_KEY,
  baseURL: process.env.LANTIS_BASE_URL,
});
const reply = await client.chat.completions.create({
  model: process.env.LANTIS_MODEL,
  messages: [{ role: 'user', content: '只回复 OK。' }],
});
console.log(reply.choices[0].message.content);
```

## 3. 验证结果

使用 curl 时，先确认最后一行是 `HTTP 200`，再查看上方 JSON 中的 `choices[0].message.content`。两个 SDK 示例会直接打印这个字段。本次测试预期收到 `OK`。

- 返回 `401` 时，先检查[身份验证](/zh/guides/authentication/)。其他问题可按[错误信息](/zh/guides/errors/)排查。
- 如果响应包含 `usage`，可以根据其中的 token 数[估算费用](/zh/guides/usage-and-cost/)。
- 切换模型类型前，先确认[该用哪个接口](/zh/#endpoints)。有时除了模型 ID，还需要更换请求路径和参数。

测试结束后，在终端执行 `unset LANTIS_API_KEY` 清除密钥变量。
