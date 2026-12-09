import { renderPlatformFooter } from './brand-ui';

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function renderPricingHtml(
  rootDomain: string,
  settings: Record<string, string>,
  platformAdHtml = ''
): string {
  const payPhone = settings.payment_phone || '+22237239866';
  const waClean = payPhone.replace(/[^0-9]/g, '');
  const googleVerify = settings.google_site_verification || '';

  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'هل منصة الكافي مجانية بالكامل فعلاً؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم، المنصة مجانية 100% للجميع وتشمل جميع المميزات المتقدمة بدون اشتراك شهري أو رسوم خفية.',
        },
      },
      {
        '@type': 'Question',
        name: 'كيف تستمر المنصة مجاناً للجميع؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'تعتمد المنصة على عرض إعلانات خفيفة وغير مزعجة داخل صفحات المواقع لتغطية تكاليف الاستضافة والذكاء الاصطناعي.',
        },
      },
      {
        '@type': 'Question',
        name: 'هل توجد قيود على عدد المنتجات أو الذكاء الاصطناعي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'لا، يمكنك إضافة منتجات وخدمات غير محدودة، واستخدام الذكاء الاصطناعي، وربط دومينك الخاص، وتصدير الطلبات مجاناً.',
        },
      },
    ],
  });

  const features: Array<[string, string]> = [
    ['المنتجات / الخدمات في موقعك', '✓ غير محدود مجاناً'],
    ['النطاق الفرعي (*.elkafi.app) + SSL', '✓ مجاني مدى الحياة'],
    ['توليد المحتوى والترجمة بالذكاء الاصطناعي', '✓ مفتوح للجميع'],
    ['ألوان التصميم وتخصيص ألوان الأجزاء', '✓ 6 لوحات + ألوان مخصصة'],
    ['سلة الطلبات + الدفع (بنكيلي/سداد/مصرفي)', '✓ مفعّل بالكامل'],
    ['ربط دومين خارجي خاص (shop.brand.com)', '✓ مفعّل مجاناً'],
    ['شريط إعلانات علوي داخل الموقع', '✓ مفعّل مجاناً'],
    ['تصدير الطلبات إلى Excel / CSV', '✓ بنقرة واحدة مجاناً'],
    ['استضافة سحابية سريعة عبر Cloudflare', '✓ مفعّل مجاناً'],
  ];

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>المميزات والباقة المجانية — الكافي (${esc(rootDomain)})</title>
  <meta name="description" content="منصة الكافي مجانية 100% للجميع: كل المميزات المتقدمة مفتوحة مجاناً بدعم الإعلانات." />
  <link rel="canonical" href="https://${esc(rootDomain)}/pricing" />
  ${googleVerify ? `<meta name="google-site-verification" content="${esc(googleVerify)}" />` : ''}
  <meta property="og:title" content="الكافي — مجاني 100% للجميع" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي | Elkafi" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:description" content="أنشئ موقعك أو متجرك مجاناً بالكامل مع كل المميزات المتقدمة." />
  <script type="application/ld+json">${faqJsonLd}</script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen overflow-x-hidden flex flex-col">
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
    <div class="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
      <a href="/" class="flex items-center gap-2.5 font-extrabold text-base text-slate-900">
        <img src="/logo.png" alt="الكافي" class="h-10 w-auto object-contain" />
      </a>
      <div class="flex items-center gap-2">
        <a href="/blog" class="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-100">المدونة</a>
        <a href="/" class="text-xs font-bold bg-neutral-950 hover:bg-neutral-800 text-white px-4 py-2 rounded-xl transition">ابدأ مجاناً</a>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-4xl w-full mx-auto px-4 py-10 space-y-10">
    <section class="text-center space-y-3 max-w-2xl mx-auto">
      <span class="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">مجاني 100% للجميع • مدعوم بالإعلانات</span>
      <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug">كل المميزات الاحترافية مجاناً للأبد</h1>
      <p class="text-sm sm:text-base text-slate-600">لا اشتراكات شهرية ولا قيود؛ أنشئ موقعك أو متجرك بكل المزايا مجاناً، وتستمر المنصة بفضل الإعلانات الخفيفة.</p>
    </section>

    <section class="bg-white border-2 border-neutral-950 rounded-3xl p-6 sm:p-8 shadow-md max-w-2xl mx-auto space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-xl font-extrabold text-neutral-950">الباقة الشاملة المجانية</h2>
          <p class="text-xs text-slate-500 mt-0.5">متاحة لكل مستخدم فور التسجيل</p>
        </div>
        <div class="text-3xl font-extrabold text-emerald-700">0 MRU <span class="text-sm font-normal text-slate-500">/ للأبد</span></div>
      </div>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
        <li>✓ <strong>منتجات وخدمات غير محدودة</strong></li>
        <li>✓ <strong>ذكاء اصطناعي مفتوح</strong> (توليد وترجمة)</li>
        <li>✓ <strong>سلة طلبات + بنكيلي / سداد / مصرفي</strong></li>
        <li>✓ <strong>ربط دومينك الخاص</strong> + ألوان مخصصة</li>
        <li>✓ <strong>شريط إعلانات علوي</strong> + تصدير CSV</li>
        <li>✓ <strong>استضافة Cloudflare + HTTPS مجاني</strong></li>
      </ul>
      <div class="space-y-2.5 pt-2">
        <a href="/" class="block text-center w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-sm transition shadow-sm">أنشئ موقعك مجاناً الآن</a>
        ${waClean ? `<a href="https://wa.me/${waClean}?text=${encodeURIComponent('مرحباً، أود الاستفسار عن منصة الكافي')}" target="_blank" rel="noopener noreferrer" class="block text-center w-full py-2.5 rounded-xl bg-neutral-100 text-neutral-950 font-bold text-xs hover:bg-emerald-100 transition">تواصل معنا عبر واتساب</a>` : ''}
      </div>
    </section>

    <section class="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-4 overflow-x-auto">
      <h2 class="text-xl font-extrabold">جميع المميزات المتوفرة مجاناً</h2>
      <table class="w-full text-sm text-right border-collapse">
        <thead>
          <tr class="border-b border-slate-200 text-slate-500 text-xs">
            <th class="py-3 px-3">الميزة</th>
            <th class="py-3 px-3 text-emerald-700 font-extrabold">الحالة</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${features
            .map(([feat, val]) => `<tr><td class="py-3 px-3 font-semibold text-slate-800">${esc(feat)}</td><td class="py-3 px-3 font-bold text-emerald-700">${esc(val)}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    </section>

    <section class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
      <h2 class="text-xl font-extrabold">أسئلة شائعة</h2>
      <div class="space-y-4 text-sm">
        <div>
          <h3 class="font-bold text-slate-900">هل المنصة مجانية بالكامل فعلاً؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">نعم، كل المميزات المتقدمة مفتوحة مجاناً بدون أي رسوم شهرية.</p>
        </div>
        <div>
          <h3 class="font-bold text-slate-900">كيف تغطي المنصة تكاليف الاستضافة؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">عبر عرض إعلانات خفيفة داخل صفحات المواقع دون التأثير على تجربة عملائك.</p>
        </div>
        <div>
          <h3 class="font-bold text-slate-900">هل يوجد دعم فني إذا واجهت مشكلة؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">نعم، فريق الدعم متاح مباشرة عبر المحادثة داخل لوحة التحكم أو عبر واتساب.</p>
        </div>
      </div>
    </section>
    ${platformAdHtml ? `<aside aria-label="إعلان" class="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm my-4"><div class="text-[10px] font-bold text-slate-400 mb-1.5">إعلان</div><div class="overflow-hidden rounded-xl">${platformAdHtml}</div></aside>` : ''}
  </main>

  ${renderPlatformFooter(settings.platform_socials, rootDomain)}
</body>
</html>`;
}
