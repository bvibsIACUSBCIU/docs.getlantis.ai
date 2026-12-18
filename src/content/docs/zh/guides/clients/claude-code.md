---
title: Claude Code
description: 使用 Anthropic Messages 接入 Claude Code，并分别指定交互对话和后台任务使用的模型。
---

## 1. 核对接口和密钥

在 [Lantis 控制台](https://getlantis.ai/console/token)创建密钥。查看[模型与价格](https://getlantis.ai/pricing)，选择密钥有权使用且支持 **Anthropic Messages** 和工具调用的模型。再选一个处理轻量任务的模型。若只有一个可用 ID，可先给两个角色填相同的 ID。

Claude Code 会自行追加 `/v1/messages`。若 API 基址为 `https://getlantis.ai/v1`，则 `ANTHROPIC_BASE_URL` 填 `https://getlantis.ai`。实际以控制台给出的 Anthropic 网关地址为准，保留必要的网关路径前缀。

## 2. 安装并选择配置方式

按[官方安装说明](https://code.claude.com/docs/en/setup)选择对应系统，完成后运行 `claude --version`。若需管理多个提供商，可以改用 [CC-Switch](/zh/guides/clients/cc-switch/)，不必再手动写入下方设置。

### 为当前会话提供密钥

若网关支持 Bearer 认证，运行对应系统的命令。如果控制台要求 `x-api-key`，请将 `ANTHROPIC_AUTH_TOKEN` 换成 `ANTHROPIC_API_KEY`。不要同时设置两者。

**macOS / Linux · Bash**

```bash
read -rsp 'Lantis API key: ' ANTHROPIC_AUTH_TOKEN; echo
export ANTHROPIC_AUTH_TOKEN
```

**Windows · PowerShell 7**

```powershell
$env:ANTHROPIC_AUTH_TOKEN = Read-Host 'Lantis API key' -MaskInput
```

### 映射模型别名

备份 `~/.claude/settings.json`（Windows 为 `%USERPROFILE%\.claude\settings.json`）。若目录或文件不存在，请先创建。将以下字段合并到已有 `env` 对象中，把所有 `YOUR_MAIN_MODEL_ID` 换成主模型 ID，`YOUR_SMALL_MODEL_ID` 换成 Haiku 别名对应的模型 ID。用户级设置也会影响其他项目。

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://getlantis.ai",
    "ANTHROPIC_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "YOUR_MAIN_MODEL_ID",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "YOUR_SMALL_MODEL_ID"
  }
}
```

## 3. 分别验证两条请求路径

在同一终端进入可信目录并运行 `claude`。用 `/status` 核对配置，再要求模型“不调用工具，只回复你好”。随后回到终端运行 `claude --model haiku -p "只回复 OK"`，单独测试轻量别名，并在 Lantis 中核对两次请求。

若仅第二次失败，优先检查轻量模型权限，不必急于更换密钥。遇到 404 检查是否拼成 `/v1/v1/messages`；遇到 401 检查认证方式以及是否存在冲突凭据。切回其他服务前请恢复原设置。
