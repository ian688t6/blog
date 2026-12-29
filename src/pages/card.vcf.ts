import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

/** vCard 文本值转义:反斜杠、分号、逗号有特殊含义,换行写成字面 \n */
const esc = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// 构建时从 site.ts 生成静态 /card.vcf,供名片页「保存到通讯录」下载
const vcard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `N:${esc(SITE.name)};;;;`,
  `FN:${esc(SITE.name)}`,
  `ORG:${esc(SITE.name)}`,
  `TEL;TYPE=CELL:${SITE.phone}`,
  `EMAIL;TYPE=WORK:${SITE.email}`,
  `URL:${new URL(import.meta.env.SITE).origin}/`,
  `NOTE:${esc(`微信:${SITE.wechat}\n${SITE.description}`)}`,
  'END:VCARD',
].join('\r\n');

export const GET: APIRoute = () =>
  new Response(vcard, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `attachment; filename="yujia-studio.vcf"`,
    },
  });
