// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 部署平台:GitHub Pages
// 线上地址: https://ian688t6.github.io/blog/ (子路径由 base 决定)
// 若仓库改名或换用户名,同步修改 site 与 base 两项
export default defineConfig({
  site: 'https://ian688t6.github.io',
  base: '/blog',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
