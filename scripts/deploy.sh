#!/usr/bin/env bash
# 将构建产物 dist/ 推送到远程 pages 分支,供 Gitee Pages 部署
# 用法:npm run deploy  (需在 Git Bash 下运行)
set -euo pipefail
cd "$(dirname "$0")/.."

REMOTE_URL="$(git remote get-url origin)"
BRANCH="pages"

cd dist
git init -q
git checkout -q -b "$BRANCH"
git add -A
git commit -qm "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git remote add origin "$REMOTE_URL"
git push -f -q origin "$BRANCH"
cd ..
rm -rf dist/.git

echo "✓ 构建产物已推送到 ${BRANCH} 分支"
echo "→ 请到 Gitee 仓库「服务 → Gitee Pages」点击「更新」生效(首次使用请选择 ${BRANCH} 分支、根目录,点「启动服务」)"
