---
title: 身份验证
description: 在控制台创建 Lantis API 密钥，通过 Bearer 请求头完成身份验证，并在密钥泄露时及时更换。
---

调用 Chat Completions 时，每次请求都要带上 `Authorization` 请求头。`Bearer` 和密钥之间留一个空格：

```http
Authorization: Bearer YOUR_LANTIS_API_KEY
```

## 创建密钥

1. 打开[令牌管理](https://getlantis.ai/console/token)，为当前环境创建密钥。建议开发和生产环境分别使用不同的密钥，方便单独撤销。
2. 复制密钥并保存到密码管理器或密钥管理服务。不要把密钥写进源码、前端配置或公开的工单。
3. 在[模型与价格](https://getlantis.ai/pricing)中找到支持 Chat Completions 的模型，确认密钥有权调用，再复制完整的模型 ID。

## 在本地读取密钥

示例使用 `https://getlantis.ai/v1`，**实际基础地址以控制台为准**。在 Bash 中运行以下命令，看到提示后只粘贴密钥，不加 `Bearer`。终端不会显示输入内容。

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

检查变量是否有值，无需打印密钥：

```bash
test -n "$LANTIS_API_KEY" && echo '已设置 API 密钥'
```

## 验证请求头

把 `YOUR_MODEL_ID` 替换为刚才复制的模型 ID，在同一终端发送一次测试请求。调用可能产生费用。

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"只回复 OK。"}]}'
```

使用[快速开始](/zh/quickstart/)中的 OpenAI SDK 时，直接传入密钥值，SDK 会添加 `Bearer`。如果返回 `401`，先检查是否漏传密钥或重复添加了前缀。遇到 `403`，请按[错误排查](/zh/guides/errors/)检查权限和额度。

## 更换或撤销密钥

生产环境应由服务端读取密钥，不要将它打包进网页或移动应用。定期更换时，先部署新密钥，确认请求成功后再撤销旧密钥。

如果密钥已经泄露，立即在[令牌管理](https://getlantis.ai/console/token)中撤销它，再更新服务并检查[使用日志](https://getlantis.ai/console/log)中是否有异常调用。只删除泄露密钥的代码或截图并不能使密钥失效。

本地测试结束后，执行 `unset LANTIS_API_KEY LANTIS_BASE_URL` 清除当前会话中的变量。
