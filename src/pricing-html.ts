import { renderPlatformFooter } from './brand-ui';

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function renderPricingHtml(
  rootDomain: string,
  settings: Record<string, string>
): string {
  const proPrice = settings.pro_price_mru || '500 MRU / شهر';
  const payPhone = settings.payment_phone || '+22237239866';
  const waClean = payPhone.replace(/[^0-9]/g, '');
  const maxSites = settings.free_max_sites || '2';
  const maxItems = settings.free_max_items || '6';
  const maxAi = settings.free_max_ai || '3';
  const googleVerify = settings.google_site_verification || '';

  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'هل أحتاج لبطاقة بنكية دولية للاشتراك في باقة Pro؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'لا، الدفع يتم محلياً عبر بنكيلي (Bankily) أو سداد (Sedad) أو مصرفي (Masrvi) بعد تجربة المنصة مجاناً.',
        },
      },
      {
        '@type': 'Question',
        name: 'هل يمكنني البدء مجاناً قبل الترقية؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `نعم، الباقة المجانية متاحة للأبد وتتيح لك إنشاء حتى ${maxSites} موقعين وتجربة الذكاء الاصطناعي قبل اتخاذ قرار الترقية.`,
        },
      },
      {
        '@type': 'Question',
        name: 'ماذا يحدث لبياناتي وموقعي إذا انتهت باقة Pro؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'بياناتك وموقعك ومنتجاتك لا تُحذف أبداً، ويبقى موقعك يعمل على النطاق الفرعي المجاني.',
        },
      },
    ],
  });

  const rows: Array<[string, string, string]> = [
    ['عدد المواقع المسموحة', `حتى ${maxSites} موقعين`, 'غير محدود'],
    ['المنتجات / الخدمات لكل موقع', `حتى ${maxItems} عناصر`, 'غير محدود'],
    ['النطاق الفرعي (*.elkafi.app) + SSL', '✓ مجاني', '✓ مجاني'],
    ['توليد المحتوى والترجمة بالذكاء الاصطناعي', `${maxAi} محاولات مجانية`, '✓ غير محدود'],
    ['ألوان التصميم والهوية', 'لونان أساسيان', '✓ 6 لوحات ألوان احترافية'],
    ['سلة الطلبات + الدفع (بنكيلي/سداد/مصرفي)', '✗', '✓ مفعّل بالكامل'],
    ['ربط دومين خارجي خاص (shop.brand.com)', '✗', '✓ مفعّل'],
    ['شريط إعلانات علوي داخل الموقع', '✗', '✓ مفعّل'],
    ['تصدير الطلبات إلى Excel / CSV', '✗', '✓ بنقرة واحدة'],
    ['إزالة شارة المنصة أسفل الموقع', '✗', '✓ علامتك التجارية فقط'],
  ];

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الأسعار والباقات — منصة الكافي SaaS (${esc(rootDomain)})</title>
  <meta name="description" content="قارن بين الباقة المجانية وباقة Pro الاحترافية في منصة الكافي SaaS: ابدأ مجاناً ورقِّ عبر بنكيلي وسداد ومصرفي." />
  <link rel="canonical" href="https://${esc(rootDomain)}/pricing" />
  ${googleVerify ? `<meta name="google-site-verification" content="${esc(googleVerify)}" />` : ''}
  <meta property="og:title" content="أسعار وباقات منصة الكافي SaaS" />
    <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي | Elkafi" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:description" content="ابدأ مجاناً أو اشترك في باقة Pro بسعر ${esc(proPrice)} عبر بنكيلي وسداد ومصرفي." />
  <script type="application/ld+json">${faqJsonLd}</script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen overflow-x-hidden flex flex-col">
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
    <div class="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
      <a href="/" class="flex items-center gap-2.5 font-extrabold text-base text-slate-900">
        <img src="/logo.png" alt="الكافي" class="w-9 h-9 rounded-xl object-contain border border-neutral-200 bg-white" />
        <span>منصة الكافي SaaS</span>
      </a>
      <div class="flex items-center gap-2">
        <a href="/blog" class="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-100">المدونة</a>
        <a href="/" class="text-xs font-bold bg-neutral-950 hover:bg-neutral-800 text-white px-4 py-2 rounded-xl transition">ابدأ مجاناً</a>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-10 space-y-12">
    <!-- Hero -->
    <section class="text-center space-y-3 max-w-2xl mx-auto">
      <span class="inline-block px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-950 text-xs font-bold">بدون بطاقة دولية • دفع محلي 100%</span>
      <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug">ابدأ مجاناً، ورقِّ فقط عندما يكبر مشروعك</h1>
      <p class="text-sm sm:text-base text-slate-600">جرّب المنصة وأنشئ موقعك خلال ثوانٍ دون أي التزام مالي، وعندما تكون جاهزاً للمزايا المتقدمة ادفع محلياً عبر بنكيلي أو سداد أو مصرفي.</p>
    </section>

    <!-- Plan Cards -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      <!-- Free Plan -->
      <div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-extrabold">الباقة المجانية (Free)</h2>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">للبداية والتجربة</span>
          </div>
          <div class="text-3xl font-extrabold text-slate-900">0 MRU <span class="text-sm font-normal text-slate-500">/ للأبد</span></div>
          <ul class="space-y-2.5 text-sm text-slate-700 pt-2">
            <li>✓ حتى <strong>${esc(maxSites)} موقعين</strong> بنطاق فرعي <span dir="ltr">*.${esc(rootDomain)}</span></li>
            <li>✓ حتى <strong>${esc(maxItems)} عناصر</strong> (منتجات أو خدمات) في كل موقع</li>
            <li>✓ <strong>${esc(maxAi)} محاولات</strong> توليد وترجمة بالذكاء الاصطناعي</li>
            <li>✓ استقبال الطلبات عبر واتساب ولوحة التحكم</li>
            <li>✓ شهادة أمان HTTPS تلقائية وسرعة Cloudflare</li>
          </ul>
        </div>
        <a href="/" class="block text-center w-full py-3 rounded-xl border border-slate-300 font-bold text-sm hover:bg-slate-50 transition">أنشئ موقعك مجاناً الآن</a>
      </div>

      <!-- Pro Plan -->
      <div class="bg-white border-2 border-neutral-950 rounded-3xl p-6 sm:p-8 shadow-md relative flex flex-col justify-between space-y-6">
        <span class="absolute -top-3.5 left-6 bg-amber-500 text-white text-xs font-extrabold px-3.5 py-1 rounded-full shadow-sm">الأكثر طلباً للتجار ⭐</span>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-extrabold text-neutral-950">باقة Pro الاحترافية</h2>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-neutral-100 text-neutral-950">للمتاجر والشركات</span>
          </div>
          <div class="text-3xl font-extrabold text-emerald-700">${esc(proPrice)}</div>
          <ul class="space-y-2.5 text-sm text-slate-700 pt-2">
            <li>✓ <strong>مواقع وعناصر غير محدودة</strong> بدون قيود</li>
            <li>✓ <strong>ذكاء اصطناعي غير محدود</strong> (توليد وترجمة عربي/فرنسي)</li>
            <li>✓ <strong>سلة طلبات + دفع محلي</strong> (بنكيلي، سداد، مصرفي)</li>
            <li>✓ <strong>ربط دومينك الخاص</strong> + 6 لوحات ألوان + شريط إعلانات</li>
            <li>✓ تصدير الطلبات Excel/CSV وإزالة شارة المنصة</li>
          </ul>
        </div>
        <div class="space-y-2.5">
          <a href="/" class="block text-center w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-sm transition shadow-sm">اشترك الآن من لوحة التحكم</a>
          ${waClean ? `<a href="https://wa.me/${waClean}?text=${encodeURIComponent('مرحباً، أود الاستفسار عن باقة Pro في منصة الكافي')}" target="_blank" rel="noopener noreferrer" class="block text-center w-full py-2.5 rounded-xl bg-neutral-100 text-neutral-950 font-bold text-xs hover:bg-emerald-100 transition">تحدث معنا عبر واتساب قبل الاشتراك</a>` : ''}
        </div>
      </div>
    </section>

    <!-- Trust Guarantees -->
    <section class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
        <div class="font-extrabold text-sm text-neutral-950">🛡️ جرّب قبل أن تدفع</div>
        <p class="text-xs text-slate-600 leading-relaxed">أنشئ متجرك أو موقعك مجاناً بالكامل واختبره مع عملائك، ولا ترقّي إلا بعد أن تقتنع بالنتيجة.</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
        <div class="font-extrabold text-sm text-neutral-950">💳 دفع محلي مريح وآمن</div>
        <p class="text-xs text-slate-600 leading-relaxed">لا حاجة لبطاقة فيزا؛ ادفع عبر بنكيلي أو سداد أو مصرفي إلى الرقم <span dir="ltr" class="font-bold">${esc(payPhone)}</span> ويُفعّل حسابك فوراً.</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
        <div class="font-extrabold text-sm text-neutral-950">🔒 بياناتك محمية دائماً</div>
        <p class="text-xs text-slate-600 leading-relaxed">استضافة سحابية على شبكة Cloudflare العالمية مع نسخ احتياطي يومي وعدم حذف بياناتك أبداً.</p>
      </div>
    </section>

    <!-- Full Comparison Table -->
    <section class="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-4 overflow-x-auto">
      <h2 class="text-xl font-extrabold">مقارنة تفصيلية بين الباقتين</h2>
      <table class="w-full text-sm text-right border-collapse min-w-[480px]">
        <thead>
          <tr class="border-b border-slate-200 text-slate-500 text-xs">
            <th class="py-3 px-3">الميزة</th>
            <th class="py-3 px-3">المجانية (Free)</th>
            <th class="py-3 px-3 text-neutral-950 font-extrabold">الاحترافية (Pro)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${rows
            .map(
              ([feat, freeVal, proVal]) =>
                `<tr><td class="py-3 px-3 font-semibold text-slate-800">${esc(feat)}</td><td class="py-3 px-3 text-slate-600">${esc(freeVal)}</td><td class="py-3 px-3 font-bold text-emerald-700">${esc(proVal)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
    </section>

    <!-- FAQ -->
    <section class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
      <h2 class="text-xl font-extrabold">أسئلة شائعة تطمئنك قبل البدء</h2>
      <div class="space-y-4 text-sm">
        <div>
          <h3 class="font-bold text-slate-900">هل أحتاج لبطاقة بنكية دولية للاشتراك؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">لا، يمكنك الترقية محلياً عبر بنكيلي أو سداد أو مصرفي وإرسال رقم العملية من لوحة التحكم.</p>
        </div>
        <div>
          <h3 class="font-bold text-slate-900">هل سأفقد موقعي أو منتجاتي إذا لم أجدد باقة Pro؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">لا، تبقى جميع منتجاتك وبياناتك محفوظة، ويعود الموقع فقط لحدود الباقة المجانية.</p>
        </div>
        <div>
          <h3 class="font-bold text-slate-900">هل يوجد دعم فني إذا واجهت مشكلة؟</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-1">نعم، فريق الدعم متاح مباشرة عبر واتساب لمساعدتك في إعداد متجرك أو ربط دومينك.</p>
        </div>
      </div>
    </section>
  </main>

  ${renderPlatformFooter(settings.platform_socials, rootDomain)}
</body>
</html>`;
}
