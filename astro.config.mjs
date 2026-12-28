// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 部署平台:腾讯云 EdgeOne Pages(根路径部署,无需 base)
// TODO: 首次部署后把 site 改为 EdgeOne 分配的默认域名(如 https://yujia-blog.edgeone.app),
//       canonical 链接与 sitemap 会随之生效
export default defineConfig({
  site: 'https://moon_sixpence.gitee.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
