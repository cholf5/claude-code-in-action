---
title: "Claude Code 安装与配置"
subtitle: "第 04 节 · Claude Code 安装与配置"
order: 4
tag: "讲义"
source: "https://anthropic.skilljar.com/claude-code-in-action/301614"
---

<strong>准备开始在本地安装 Claude Code！</strong>

完整的安装说明请参考： [https://code.claude.com/docs/en/quickstart](https://code.claude.com/docs/en/quickstart)

简要步骤如下：

1. 安装 Claude Code
    1. macOS（Homebrew）：`brew install --cask claude-code`
    2. macOS / Linux / WSL：`curl -fsSL https://claude.ai/install.sh | bash`
    3. Windows CMD： `curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd`
2. 安装完成后，在终端运行 `claude`。首次运行会提示你进行认证。

如果你使用 AWS Bedrock 或 Google Cloud Vertex，还需要额外配置：

- AWS Bedrock 说明： [https://code.claude.com/docs/en/amazon-bedrock](https://code.claude.com/docs/en/amazon-bedrock)
- Google Cloud Vertex 说明： [https://code.claude.com/docs/en/google-vertex-ai](https://code.claude.com/docs/en/google-vertex-ai)
