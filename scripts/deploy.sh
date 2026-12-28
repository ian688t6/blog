#!/usr/bin/env bash
# 构建并部署到腾讯云 EdgeOne Pages(需在 Git Bash 下运行)
# 用法:npm run deploy
#
# - 首次运行:npx 会安装 EdgeOne CLI,并引导你登录腾讯云账号(浏览器授权),
#   按提示选择/创建项目即可;之后再次运行即一键部署。
# - 不想装 CLI:直接把 dist/ 目录拖拽上传到 EdgeOne Pages 控制台(Pages Drop)。
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
npx -y edgeone pages deploy
