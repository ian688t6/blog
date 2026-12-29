#!/usr/bin/env node
// 生成电子名片二维码:node scripts/gen-qrcode.mjs
// 已接入 npm run build,每次构建自动刷新;地址取自 astro.config.mjs 的 site,换域名无需改这里
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const root = fileURLToPath(new URL('..', import.meta.url));
const { default: config } = await import(new URL('../astro.config.mjs', import.meta.url).href);

// 带尾斜杠:GitHub Pages 会把目录形式页面的 /card 301 到 /card/,二维码直接指向最终地址,扫码少一次往返
const target = `${config.site.replace(/\/$/, '')}/card/`;
const out = new URL('../public/qrcode.svg', import.meta.url);

// qrcode 输出的 SVG 没有 width/height(只有 viewBox),补上默认尺寸,便于直接印刷或插入文档
const svg = (
  await QRCode.toString(target, {
    type: 'svg',
    // 四周静区取印刷标准的 4 个模块,微信扫码和印刷都留足余量
    margin: 4,
    errorCorrectionLevel: 'M',
  })
).replace('<svg ', '<svg width="512" height="512" ');

await writeFile(out, svg);
console.log(`✓ 二维码已生成:${target} → public/qrcode.svg`);
