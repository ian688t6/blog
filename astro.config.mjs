// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Gitee Pages 部署地址: https://moon_sixpence.gitee.io/blog/
// 仓库若改名或换绑定域名,同步修改 site 与 base 两项即可
export default defineConfig({
  site: 'https://moon_sixpence.gitee.io',
  base: '/blog',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
