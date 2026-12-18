---
title: Codex 首次使用教程
description: 从安装命令行工具到收到第一条回复，先在独立目录测试，再打开正式项目。
---

## 准备密钥和模型

打开[密钥管理](https://getlantis.ai/console/token)和[价格页](https://getlantis.ai/pricing)，复制已授权的 Responses 模型 ID。密钥请存入密码管理器，不要贴到对话框里。测试请求可能产生费用。

## 安装并检查命令行工具

macOS/Linux 打开终端，Windows 打开 PowerShell 7。请先安装带 npm 的 Node.js LTS。如果已有 Codex，可跳过安装命令。

```sh
node --version
npm --version
npm install -g @openai/codex
codex --version
```

看到版本号后继续使用同一终端。若找不到命令，重开终端，确认 npm 全局可执行文件目录已加入 `PATH`。

## 隔离测试环境

只运行**对应系统的一组**命令。命令会新建临时 Codex 配置目录和空项目，隐藏输入密钥，并打开新配置文件，不覆盖已有登录文件。若没有 `nano`，可换成其他文本编辑器。

### macOS / Linux · Bash

```bash
export CODEX_HOME="$(mktemp -d)"
mkdir "$CODEX_HOME/project" && cd "$CODEX_HOME/project"
read -rsp 'Lantis API key: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
nano "$CODEX_HOME/config.toml"
```

### Windows · PowerShell 7

```powershell
$env:CODEX_HOME = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path "$env:CODEX_HOME\project" -Force | Out-Null
Set-Location "$env:CODEX_HOME\project"
$env:LANTIS_API_KEY = Read-Host 'Lantis API key' -MaskInput
notepad "$env:CODEX_HOME\config.toml"
```

## 保存配置

将下面的内容粘贴到**编辑器**，而不是终端。替换 `YOUR_RESPONSES_MODEL_ID`，示例地址为 `https://getlantis.ai/v1`，实际以控制台为准。

```toml
model_provider = "lantis"
model = "YOUR_RESPONSES_MODEL_ID"

[model_providers.lantis]
name = "Lantis"
base_url = "https://getlantis.ai/v1"
wire_api = "responses"
env_key = "LANTIS_API_KEY"
```

Nano 中依次按 `Ctrl+O`、回车、`Ctrl+X`。记事本中按 `Ctrl+S`，确认文件名是 `config.toml` 而不是 `config.toml.txt`。

## 启动并检查

1. 在原终端输入 `codex`。如果提示信任目录，只确认刚刚创建的空项目。
2. 输入 `/status`。模型不符时先退出检查配置，不要发送项目代码。
3. 发送“只回复 OK，不使用工具”。等待回复，再输入 `/exit`。
4. 关闭终端即可结束本次环境变量覆盖，临时文件可能仍保留在磁盘上。如需长期使用，按 [Codex 配置指南](/zh/guides/clients/codex/)合并提供商设置，并在下次启动时重新提供密钥。
