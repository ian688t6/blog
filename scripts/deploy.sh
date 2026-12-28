#!/usr/bin/env bash
# 构建并部署到 GitHub Pages(需在 Git Bash 下运行)
# 用法:npm run deploy
#
# 部署目标:用户主页仓库 ian688t6/ian688t6.github.io 的 master 分支(根路径)
# 线上地址: https://ian688t6.github.io/
# 旧 Hexo 博客已镜像备份在 D:\dev-projects\backup-ian688t6-github-io\repo.git
set -euo pipefail
cd "$(dirname "$0")/.."

REMOTE_URL="https://github.com/ian688t6/ian688t6.github.io.git"
BRANCH="master"

npm run build

# 同步源码到两个远程(Gitee 主仓库 + GitHub blog 仓库)
git push -q origin master
git push -q github master

# 构建产物推送到用户主页仓库
cd dist
git init -q
git checkout -q -b "$BRANCH"
git add -A
git commit -qm "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git remote add origin "$REMOTE_URL"
git push -f -q origin "$BRANCH"
cd ..
rm -rf dist/.git

echo "✓ 构建产物已推送到 ian688t6.github.io 的 ${BRANCH} 分支"
echo "→ 约 1 分钟后生效: https://ian688t6.github.io/"
