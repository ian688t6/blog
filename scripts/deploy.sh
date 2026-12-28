#!/usr/bin/env bash
# 构建并部署到 GitHub Pages(需在 Git Bash 下运行)
# 用法:npm run deploy
#
# 首次使用:GitHub 仓库 Settings → Pages → Branch 选 gh-pages / (root) → Save(只需一次)
# 之后每次部署只需运行本脚本,约 1 分钟后线上生效。
set -euo pipefail
cd "$(dirname "$0")/.."

REMOTE_URL="$(git remote get-url github)"
BRANCH="gh-pages"

npm run build

# 同步源码到 GitHub(保持两个远程仓库一致)
git push -q github master

cd dist
git init -q
git checkout -q -b "$BRANCH"
git add -A
git commit -qm "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git remote add origin "$REMOTE_URL"
git push -f -q origin "$BRANCH"
cd ..
rm -rf dist/.git

echo "✓ 构建产物已推送到 github 的 ${BRANCH} 分支"
echo "→ 约 1 分钟后生效: https://ian688t6.github.io/blog/"
