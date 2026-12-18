---
title: Codex
description: 为 Codex CLI 添加 Lantis Responses 提供商，保留现有登录信息并验证首次请求。
---

## 1. 确认模型权限

在 [Lantis 控制台](https://getlantis.ai/console/token)创建 API 密钥。查看[模型与价格](https://getlantis.ai/pricing)，确认密钥能调用支持 **Responses**、流式输出和工具调用的模型。仅能成功调用 Chat Completions 并不代表模型适用于 Codex。

## 2. 选择配置方式

初次安装请跟随 [Codex 首次使用教程](/zh/guides/clients/codex/start/)，其中包含 Windows 和 macOS/Linux 命令。习惯图形界面管理配置的用户也可以使用 [CC-Switch](/zh/guides/clients/cc-switch/)。只选一种方式管理当前提供商，避免设置互相覆盖。

### 手动配置

运行 `codex --version`。若未安装，请先准备近期的 Node.js LTS 版本，再运行 `npm install -g @openai/codex`。

备份 `~/.codex/config.toml`（Windows 为 `%USERPROFILE%\.codex\config.toml`）。若已设置 `CODEX_HOME`，请改用该目录。将前两项合并到**第一个表头之前**，提供商表只保留一份。将 `YOUR_RESPONSES_MODEL_ID` 替换为完整模型 ID，而非展示名称。

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://api.getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

`https://api.getlantis.ai/v1` 是 API 基础地址。Codex 会追加 `/responses`。`env_key` 只填环境变量名，不能填密钥。启动之前按[终端操作教程](/zh/guides/clients/codex/start/)设置 `LANTIS_API_KEY`，无需改动 `auth.json`。

## 3. 验证连接

在可信目录运行 `codex`。输入 `/status` 查看当前模型与提供商，再发送“只回复 OK，不要调用工具”。对照 Lantis 用量记录中的时间和模型核实路由，不要仅凭模型自述判断。

## 常见问题

- **缺少环境变量或返回 401**：从设置密钥的终端启动 Codex。之前已经打开的编辑器可能没有继承新变量。
- **404 或操作不受支持**：检查 `/v1` 和 `/responses` 是否重复，并确认该模型开放了 Responses。
- **仍在使用旧提供商**：检查配置档案和项目级覆盖项。如需恢复，放回备份，关闭测试终端并重启 Codex。
