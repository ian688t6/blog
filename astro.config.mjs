// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 部署平台:GitHub Pages(用户主页仓库,根路径部署)
// 线上地址: https://ian688t6.github.io/
export default defineConfig({
  site: 'https://ian688t6.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
