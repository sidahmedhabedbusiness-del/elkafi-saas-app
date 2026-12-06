export interface PlatformSocial {
  name: string;
  url: string;
}

export const DEFAULT_PLATFORM_SOCIALS: PlatformSocial[] = [
  { name: 'تيك توك', url: 'https://tiktok.com/@elkafi.app' },
  { name: 'فيسبوك', url: 'https://www.facebook.com/share/1DfHX5m6Pq/' },
  { name: 'واتساب', url: 'https://wa.me/message/QFMIRO5HVSGTN1' },
];

export function parsePlatformSocials(raw?: string): PlatformSocial[] {
  try {
    const parsed = JSON.parse(raw || '[]');
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((x) => x && x.name && x.url);
    }
  } catch {}
  return DEFAULT_PLATFORM_SOCIALS;
}

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

function getSocialIcon(url: string, name: string): string {
  const s = (url + ' ' + name).toLowerCase();
  if (s.includes('tiktok')) {
    return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>';
  }
  if (s.includes('facebook') || s.includes('fb.com')) {
    return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>';
  }
  if (s.includes('wa.me') || s.includes('whatsapp')) {
    return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15L2 22l5.14-1.35A9.93 9.93 0 1 0 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.63-1.23-3.11s.78-2.21 1.06-2.51c.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z"/></svg>';
  }
  return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
}

export function renderPlatformFooter(socialsRaw: string | undefined, rootDomain: string): string {
  const list = parsePlatformSocials(socialsRaw);
  const linksHtml = list
    .map((item) => {
      const url = item.url.startsWith('http://') || item.url.startsWith('https://') ? item.url : 'https://' + item.url;
      return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-950 hover:text-white transition text-xs font-bold">${getSocialIcon(url, item.name)}<span>${esc(item.name)}</span></a>`;
    })
    .join('');

  return `<footer class="border-t border-neutral-200 bg-white mt-10">
    <div class="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2.5">
        <img src="/logo.png" alt="الكافي" class="w-8 h-8 rounded-lg object-contain border border-neutral-200 bg-white" />
        <span class="text-xs font-bold text-neutral-700">© ${new Date().getFullYear()} منصة الكافي • ${esc(rootDomain)}</span>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-2">${linksHtml}</div>
      <div class="flex items-center gap-3 text-xs font-semibold text-neutral-500">
        <a href="/pricing" class="hover:text-neutral-950">الأسعار</a>
        <a href="/blog" class="hover:text-neutral-950">المدونة</a>
        <a href="/sitemap.xml" class="hover:text-neutral-950">Sitemap</a>
      </div>
    </div>
  </footer>`;
}
