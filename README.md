# 六便士工作室 · 博客站

面向客户的工作室宣传博客站:展示工程开发项目承接能力(嵌入式/硬件、上位机/自动化、Web/应用软件),基于 [Astro](https://astro.build) + Tailwind CSS 4 构建,纯静态输出。源码托管于 Gitee,站点部署于[腾讯云 EdgeOne Pages](https://pages.edgeone.ai)。

## 本地开发

```bash
npm install      # 首次安装依赖
npm run dev      # 启动开发服务器 http://localhost:4321/blog/
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建产物(验证 Gitee Pages 部署效果)
```

要求 Node ≥ 18.17(建议 20+)。

## 部署架构

- 远程仓库(源码):`https://gitee.com/moon_sixpence/blog.git`
- 线上地址:EdgeOne Pages 分配的默认域名(首次部署后见控制台,形如 `https://xxx.edgeone.app`)
- 说明:Gitee Pages 服务已于 2024 年下线,故站点改托管于腾讯云 EdgeOne Pages(免费,国内访问快,默认域名免备案)
- 部署命令(在 Git Bash 下执行):

```bash
npm run deploy   # = astro build + npx edgeone pages deploy
```

首次运行 `npm run deploy` 会安装 EdgeOne CLI 并引导登录腾讯云账号(浏览器授权),按提示选择项目即可;之后一键部署。

不想装 CLI 的话:控制台手动上传 —— 打开 [EdgeOne Pages 控制台](https://console.cloud.tencent.com/edgeone/pages),选择项目 → 把 `dist/` 目录拖拽上传(Pages Drop)。

> 首次部署拿到默认域名后,把它填进 `astro.config.mjs` 的 `site`(影响 canonical 链接与 sitemap);若以后绑定自定义域名,同样只改这里。

## 写文章 / 加案例

**发文章**:在 `src/content/blog/` 下新建 `xxx.md`:

```markdown
---
title: 文章标题
summary: 一句话摘要(列表页展示用)
pubDate: 2026-01-15
tags: [标签1, 标签2]
---

正文用 Markdown 写……
```

**加案例**:在 `src/content/projects/` 下新建 `xxx.md`:

```markdown
---
title: 项目名称
summary: 一句话简介
category: embedded   # embedded=嵌入式/硬件 | desktop=上位机/自动化 | web=Web/应用
tags: [技术标签]
highlight: 一句话成果亮点(可选)
order: 4             # 展示排序,越小越靠前
---

项目详情正文……
```

保存后 `npm run dev` 即可预览;`npm run build` 会做 schema 校验,字段写错会直接报错提示。

## 站点文案在哪改

- 工作室名称/口号/联系方式:**`src/data/site.ts`**(标注「占位」的字段记得替换)
- 三大能力方向介绍、合作流程:同在 `src/data/site.ts`
- 页面结构:`src/pages/` 下的 `.astro` 文件
- 导航/页脚:`src/components/Header.astro`、`Footer.astro`,导航项在 `site.ts` 的 `NAV`

## 目录结构

```
├── astro.config.mjs        # 站点配置(site/base/sitemap/Tailwind)
├── src/
│   ├── content.config.ts   # 内容集合 schema 定义
│   ├── data/site.ts        # ★ 全站文案与联系方式
│   ├── content/
│   │   ├── blog/           # 博客文章(Markdown)
│   │   └── projects/       # 项目案例(Markdown)
│   ├── components/         # Header/Footer/卡片等组件
│   ├── layouts/            # BaseLayout(全站 HTML 骨架 + SEO)
│   ├── pages/              # 路由页面
│   └── styles/global.css   # Tailwind 入口与全局样式
└── public/                 # 静态资源(favicon 等)
```

## 当前状态

以下内容为**占位示例**,上线前请替换:

- [ ] 工作室名称、口号、联系方式(`src/data/site.ts`)
- [ ] 3 个示例案例(`src/content/projects/`)
- [ ] 2 篇示例文章(`src/content/blog/`)
- [ ] `favicon.svg`(可选,现在是代码括号图标)
