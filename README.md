# 六便士工作室 · 博客站

面向客户的工作室宣传博客站:展示工程开发项目承接能力(嵌入式/硬件、上位机/自动化、Web/应用软件),基于 [Astro](https://astro.build) + Tailwind CSS 4 构建,纯静态输出。源码主仓库在 Gitee,站点部署于 GitHub Pages。

## 本地开发

```bash
npm install      # 首次安装依赖
npm run dev      # 启动开发服务器 http://localhost:4321/blog/
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建产物(验证 Gitee Pages 部署效果)
```

要求 Node ≥ 18.17(建议 20+)。

## 部署架构

- 源码主仓库:[gitee.com/moon_sixpence/blog](https://gitee.com/moon_sixpence/blog)(origin)+ [github.com/ian688t6/blog](https://github.com/ian688t6/blog)(github,同步用)
- 部署仓库:[github.com/ian688t6/ian688t6.github.io](https://github.com/ian688t6/ian688t6.github.io) 的 `master` 分支(用户主页仓库,根路径部署)
- 线上地址:`https://ian688t6.github.io/`
- 部署命令(在 Git Bash 下执行):

```bash
npm run deploy   # = astro build + 同步源码到两个远程 + dist 推送到用户主页仓库
```

推送后 GitHub Pages 自动重建,约 1 分钟生效。旧 Hexo 博客已镜像备份在 `D:\dev-projects\backup-ian688t6-github-io\repo.git`(2026-12-28,HEAD 8ae0f91)。

> 改名/换域名:同步修改 `astro.config.mjs` 中的 `site`,以及 `scripts/deploy.sh` 里的部署地址。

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

## 电子名片(`/card`)

面向手机端的电子名片落地页(无导航/页脚),微信扫码后打开,可一键拨号、复制微信、保存到通讯录,并跳转官网各板块。

- 名片页:`src/pages/card.astro`,文案与联系方式全部取自 `src/data/site.ts`
- 二维码:`public/qrcode.svg`,`npm run build` 时由 `scripts/gen-qrcode.mjs` 自动生成(也可单独执行 `npm run qrcode`),地址 = `astro.config.mjs` 的 `site` + `/card/`,换域名不用改代码
- 通讯录文件:`/card.vcf` 由 `src/pages/card.vcf.ts` 构建时生成,供「保存到通讯录」下载;`public/.gitattributes` 把 `*.vcf` 声明为二进制,防止部署时 git 把 CRLF 换行转成 LF(vCard 规范要求 CRLF)
- 联系页 `/contact` 底部展示该二维码,可直接另存用于印刷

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
│   ├── pages/              # 路由页面(card.astro 电子名片、card.vcf.ts 通讯录文件)
│   └── styles/global.css   # Tailwind 入口与全局样式
├── scripts/
│   ├── deploy.sh           # 构建并部署到 GitHub Pages
│   └── gen-qrcode.mjs      # 构建时生成 public/qrcode.svg(电子名片二维码)
└── public/                 # 静态资源(favicon、qrcode.svg 等)
```

## 当前状态

以下内容为**占位示例**,上线前请替换:

- [ ] 工作室名称、口号、联系方式(`src/data/site.ts`)
- [ ] 3 个示例案例(`src/content/projects/`)
- [ ] 2 篇示例文章(`src/content/blog/`)
- [ ] `favicon.svg`(可选,现在是代码括号图标)
