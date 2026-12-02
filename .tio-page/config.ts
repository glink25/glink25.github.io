import { defineSite, slug } from '@glink25/tio-pages';
import { folderContent } from '@glink25/tio-pages/node';

import { gtmHead, gtmBody } from './analytics';
import { bed, bedFiles } from './bed';
import legacyAssets from './legacy-assets.json';
import { blogPlan, type BlogOptions } from './template';

const websiteUrl = 'https://www.linkai.work/';

/** Trusted site configuration. HTML hooks may include your own scripts and templates. */
const blog: BlogOptions = {
  workspaceId: 'glink-blog',
  title: 'Link AI',
  description: 'A self-owned full-static blog system',
  siteUrl: 'https://glink25.github.io',
  websiteUrl,
  pageSize: 10,
  postParentId: 'post',
  pageMapId: 'PageMap',
  tagsId: 'Tags',
  lang: 'zh-CN',
  pinTag: 'Pin',
  fields: {
    post: 'post',
    tags: 'tag',
    slug: 'slug',
    draft: 'draft',
    tagName: 'name',
  },
  // Match the original blog: GitHub slugging while preserving letter case.
  slugify: (title) => slug(title, true),
  routes: {
    post: (slug) => '/post/' + slug,
    home: (index) => (index === 0 ? '/' : '/' + index),
    tagIndex: '/tag',
    tag: (tag, index) => '/tag/' + tag + (index === 0 ? '' : '/' + index),
  },
  headHtml:
    '<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" sizes="144x144" href="/favicon.png">' +
    gtmHead,
  headerHtml:
    gtmBody +
    '<header><a href="/" class="header-icon" aria-label="Homepage"><svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M16 18V20H5V18H16ZM21 11V13H3V11H21ZM19 4V6H8V4H19Z"/></svg></a><a href="/tag" class="header-icon" aria-label="Tags"><svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10.9042 2.10025L20.8037 3.51446L22.2179 13.414L13.0255 22.6063C12.635 22.9969 12.0019 22.9969 11.6113 22.6063L1.71184 12.7069C1.32131 12.3163 1.32131 11.6832 1.71184 11.2926L10.9042 2.10025ZM13.7327 10.5855C14.5137 11.3666 15.78 11.3666 16.5611 10.5855C17.3421 9.80448 17.3421 8.53815 16.5611 7.7571C15.78 6.97606 14.5137 6.97606 13.7327 7.7571C12.9516 8.53815 12.9516 9.80448 13.7327 10.5855Z"/></svg></a></header>',
  footerHtml:
    `<footer><nav aria-label="Footer"><a href="/tag">Tags</a><a href="${websiteUrl}" target="_blank" rel="noopener noreferrer">About</a><details class="footer-tools"><summary>Tools</summary><div class="tool-links"><a href="https://oncent.github.io" target="_blank" rel="noopener noreferrer">Oncent - 多人记账PWA，无需服务器</a><a href="https://peek-transfer.github.io" target="_blank" rel="noopener noreferrer">Peek - 点对点快速传输文件</a><a href="https://glink25.gitee.io" target="_blank" rel="noopener noreferrer">My Days - 倒数日</a></div></details></nav><a href="https://github.com/glink25">© Glink</a></footer>`,
  giscus: {
    'data-repo': 'glink25/glink25.github.io',
    'data-repo-id': 'R_kgDONTJ_KQ',
    'data-category': 'Announcements',
    'data-category-id': 'DIC_kwDONTJ_Kc4Ckrg6',
    'data-mapping': 'pathname',
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'bottom',
    'data-theme': 'preferred_color_scheme',
    'data-lang': 'zh-CN',
  },
};

export default defineSite({
  workspaceId: blog.workspaceId,
  assets: {
    'blog.css': './style.css',
    'favicon.ico': './favicon.ico',
    'favicon.png': './favicon.png',
  },
  stylesheets: ['/blog.css'],
  scripts: [],
  code: {
    themes: { light: 'light-plus', dark: 'dark-plus' },
    defaultMode: 'preview',
    previews: ['html', 'mermaid'],
    labels: {
      code: '代码',
      preview: '预览',
      split: '分屏',
      displayMode: '显示模式',
      htmlPreview: 'HTML 预览',
    },
  },
  template: async (objects, context) => {
    const plan = blogPlan(objects, blog, context);
    const content = folderContent(process.cwd(), blog.workspaceId);
    const files = await bedFiles(objects, bed, legacyAssets, (asset) => content.readAsset(asset));
    return { ...plan, files: new Map([...(plan.files ?? []), ...files]) };
  },
});
