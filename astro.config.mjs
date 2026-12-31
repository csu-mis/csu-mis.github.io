// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站台網址集中在 src/data/site.json，這裡為避免循環依賴直接寫死。
// 若之後換網域，兩處都要改。
// 部署在 csu-mis.github.io 這個組織站台，站台位於根路徑，因此不設 base。
// 若日後改成子路徑部署（專案站台或子目錄），在這裡加上 base 即可，
// 站內連結都經由 src/lib/url.ts 的 url() 產生，會自動跟著加前綴。
export default defineConfig({
  site: 'https://csu-mis.github.io',
  trailingSlash: 'ignore',
  // 公告網址縮短（2026-12-31）前的舊網址，IG 等處可能貼過，靜態建置會產生轉址頁。
  redirects: {
    '/announcements/2026-09-03-course-selection': '/announcements/115-1-course',
    '/announcements/2026-09-03-new-web': '/announcements/new-site',
    '/announcements/2026-09-29-1115th-club-time': '/announcements/115-1-club',
    '/announcements/2026-09-29-115th-meeting': '/announcements/115-1-meeting',
    '/announcements/2026-10-05-115th-officer-recruit': '/announcements/25-recruit',
    '/announcements/2026-12-02-25th-second-officer-recruit': '/announcements/25-recruit-2',
    '/announcements/2026-10-05-115-09-financial-report': '/announcements/115-09-finance',
    '/announcements/2026-11-04-115-10-financial-report': '/announcements/115-10-finance',
    '/announcements/2026-12-03-115-11-financial-report': '/announcements/115-11-finance',
    '/announcements/2026-10-07-bettercsu-portal': '/announcements/bettercsu',
    '/announcements/2026-10-07-csu-worksign': '/announcements/worksign',
    '/announcements/2026-11-25-christmas-2026': '/announcements/115-1-xmas',
    // 2026-12-31 文件專區收攏：內部作業規範下架，舊網址導回文件列表。
    '/documents/reimbursement': '/documents/',
    '/documents/reimbursement/history': '/documents/',
    '/documents/receipts': '/documents/',
    '/documents/receipts/history': '/documents/',
    '/documents/leave': '/documents/',
    '/documents/leave/history': '/documents/',
    '/documents/maintenance': '/documents/',
    '/documents/maintenance/history': '/documents/',
    '/documents/borrowing': '/documents/',
    '/documents/borrowing/history': '/documents/',
    '/documents/safety': '/documents/',
    '/documents/safety/history': '/documents/',
    '/documents/minutes': '/documents/',
    '/documents/minutes/history': '/documents/',
    '/documents/club-class': '/documents/',
    '/documents/club-class/history': '/documents/',
    '/documents/design': '/documents/',
    '/documents/design/history': '/documents/',
  },
  i18n: {
    // 目前只啟用 zh-TW；未來要加英文版時，把 'en' 加進 locales 即可。
    defaultLocale: 'zh-TW',
    locales: ['zh-TW'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
