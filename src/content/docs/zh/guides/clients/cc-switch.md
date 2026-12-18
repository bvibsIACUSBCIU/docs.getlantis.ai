---
title: CC-Switch
description: 通过桌面应用分别管理 Codex 和 Claude Code 配置，切换后验证各客户端的实际请求路径。
---

## 1. 准备密钥和模型 ID

打开[密钥管理](https://getlantis.ai/console/token)与[模型价格页](https://getlantis.ai/pricing)，分别确认客户端权限。Codex 需要 Responses，Claude Code 需要 Anthropic Messages。若两者使用不同密钥或权限范围，请分别创建配置。

## 2. 安装并备份

下载适用于当前系统的 [CC-Switch](https://github.com/farion1231/cc-switch/releases)。目标 CLI 需要另行安装。关闭运行中的会话，备份已有的 `~/.codex/config.toml`、`~/.codex/auth.json` 和 `~/.claude/settings.json`，妥善保管副本，并记下每个应用之前启用的提供商。

## 3. 添加 Lantis

### 方式一：为每个应用单独添加

切换到目标应用，点击 **+**，选择自定义提供商，命名为 `Lantis Codex` 或 `Lantis Claude`。将密钥粘贴到凭据栏，所有示例 ID 都要替换为实际授权的完整模型 ID。

| 应用 | 基址 | 协议与模型 |
| --- | --- | --- |
| [Codex](/zh/guides/clients/codex/) | `https://api.getlantis.ai/v1` | Responses · `YOUR_RESPONSES_MODEL_ID` |
| [Claude Code](/zh/guides/clients/claude-code/) | `https://api.getlantis.ai` | Anthropic Messages · `YOUR_MESSAGES_MODEL_ID` |

在 Codex 配置预览中确认 `wire_api = "responses"`。在 Claude Code 中检查主模型和所有启用的别名，包括轻量任务使用的 Haiku。不要手动追加具体操作路径。

### 方式二：添加通用提供商

若当前版本提供“添加通用提供商”，且两个客户端共用同一网关和密钥，可按以下步骤配置：

1. 点击 **+ → 添加通用提供商 → 自定义网关**。
2. 网关根地址填 `https://api.getlantis.ai`，网站地址填 `https://getlantis.ai`，在本机输入密钥。
3. 在“启用应用”中仅勾选所需客户端。逐项对照上表，检查生成的基址和模型映射。若无法匹配，改为分别添加。
4. 保存提供商。不要分享带凭据的配置导出文件或导入链接。

## 4. 启用、验证和恢复

分别在各应用标签页启用已保存的提供商。重启各 CLI，发送一条无需工具的简短请求，在 Lantis 中核对模型和请求时间。保存配置不等于已经切换成功。

若只有一个客户端失败，检查它的基址是否重复包含 `/v1`，以及终端环境变量是否覆盖了所选配置。如需恢复，重新启用原提供商并重启 CLI。若必须恢复备份，请先关闭 CC-Switch。
