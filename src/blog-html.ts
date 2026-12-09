import { renderPlatformFooter } from './brand-ui';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  keywords: string;
  is_published: number;
  created_at: string;
}

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function renderBlogListHtml(posts: BlogPost[], rootDomain: string, googleVerify: string, socialsRaw = "", platformAdHtml = ""): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>مدونة الكافي — أدلة التجارة الإلكترونية وإنشاء المواقع في موريتانيا</title>
  <meta name="description" content="مقالات وأدلة عملية حول إنشاء المتاجر والمواقع، الدفع الإلكتروني في موريتانيا، وتحسين محركات البحث." />
  <link rel="canonical" href="https://${esc(rootDomain)}/blog" />
  ${googleVerify ? `<meta name="google-site-verification" content="${esc(googleVerify)}" />` : ''}
  <meta property="og:title" content="مدونة الكافي SaaS" />
  <meta property="og:type" content="website" />
    <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي | Elkafi" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:url" content="https://${esc(rootDomain)}/blog" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen overflow-x-hidden flex flex-col">
  <header class="bg-white border-b border-slate-200 sticky top-0 z-20">
    <div class="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2.5 font-extrabold text-base text-slate-900">
        <img src="/logo.png" alt="الكافي" class="h-9 w-auto object-contain" />
        
      </a>
      <div class="flex items-center gap-2"><a href="/pricing" class="text-xs font-bold border border-slate-300 px-3 py-2 rounded-xl">الأسعار</a><a href="/" class="text-xs font-bold bg-neutral-950 text-white px-4 py-2 rounded-xl">أنشئ موقعك مجاناً</a></div>
    </div>
  </header>

  <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-6">
    <div class="space-y-2">
      <h1 class="text-2xl sm:text-3xl font-extrabold">أدلة ومقالات منصة الكافي</h1>
      <p class="text-sm text-slate-600">كل ما تحتاجه لإطلاق موقعك أو متجرك الرقمي والنجاح في محركات البحث.</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      ${posts
        .map(
          (p) => `<article class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <span class="text-[11px] text-slate-400">${esc((p.created_at || '').slice(0, 10))}</span>
              <h2 class="font-extrabold text-base mt-1 leading-snug text-slate-900">${esc(p.title)}</h2>
              <p class="text-xs text-slate-600 mt-2 leading-relaxed">${esc(p.excerpt)}</p>
            </div>
            <a href="/blog/${esc(p.slug)}" class="text-xs font-bold text-emerald-700 hover:underline">اقرأ المقال كاملاً ←</a>
          </article>`
        )
        .join('')}
    </div>
    ${platformAdHtml ? `<aside aria-label="إعلان" class="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm my-4"><div class="text-[10px] font-bold text-slate-400 mb-1.5">إعلان</div><div class="overflow-hidden rounded-xl">${platformAdHtml}</div></aside>` : ''}
  </main>

  ${renderPlatformFooter(socialsRaw, rootDomain)}
</body>
</html>`;
}

export function renderBlogPostHtml(post: BlogPost, rootDomain: string, googleVerify: string, socialsRaw = "", platformAdHtml = ""): string {
  const url = `https://${rootDomain}/blog/${post.slug}`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    datePublished: post.created_at,
    author: { '@type': 'Organization', name: 'Al-Kafi SaaS' },
    mainEntityOfPage: url,
  });

  const paragraphs = (post.content || '')
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p class="leading-relaxed text-slate-700">${esc(line)}</p>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(post.title)} — مدونة الكافي</title>
  <meta name="description" content="${esc(post.excerpt)}" />
  <meta name="keywords" content="${esc(post.keywords)}" />
  <link rel="canonical" href="${esc(url)}" />
  ${googleVerify ? `<meta name="google-site-verification" content="${esc(googleVerify)}" />` : ''}
  <meta property="og:title" content="${esc(post.title)}" />
  <meta property="og:description" content="${esc(post.excerpt)}" />
  <meta property="og:type" content="article" />
    <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي | Elkafi" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:url" content="${esc(url)}" />
  <script type="application/ld+json">${jsonLd}</script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen flex flex-col">
  <header class="bg-white border-b border-slate-200 sticky top-0 z-20">
    <div class="max-w-3xl mx-auto px-4 py-3.5 flex items-center justify-between">
      <a href="/blog" class="text-xs font-bold text-slate-600 hover:underline">→ جميع المقالات</a>
      <a href="/" class="text-xs font-bold bg-neutral-950 text-white px-4 py-2 rounded-xl">أنشئ موقعك مجاناً</a>
    </div>
  </header>

  <main class="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
    <article class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-5">
      <div class="text-xs text-slate-400">${esc((post.created_at || '').slice(0, 10))}</div>
      <h1 class="text-2xl sm:text-3xl font-extrabold leading-snug">${esc(post.title)}</h1>
      <p class="text-sm font-semibold text-emerald-800 bg-emerald-50 p-4 rounded-2xl">${esc(post.excerpt)}</p>
      <div class="space-y-4 text-sm sm:text-base">${paragraphs}</div>
      <div class="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <span class="text-xs text-slate-500">جاهز لإطلاق مشروعك؟</span>
        <a href="/" class="bg-neutral-950 text-white text-xs font-bold px-5 py-2.5 rounded-xl">ابدأ مجاناً على ${esc(rootDomain)}</a>
      </div>
    </article>
    ${platformAdHtml ? `<aside aria-label="إعلان" class="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm my-4"><div class="text-[10px] font-bold text-slate-400 mb-1.5">إعلان</div><div class="overflow-hidden rounded-xl">${platformAdHtml}</div></aside>` : ''}
  </main>
  ${renderPlatformFooter(socialsRaw, rootDomain)}
</body>
</html>`;
}
