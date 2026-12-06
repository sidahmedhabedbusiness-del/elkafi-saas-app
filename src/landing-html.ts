import { renderPlatformFooter } from './brand-ui';

export function renderLandingAndDashboardHtml(rootDomain: string, googleVerify = "", socialsRaw = ""): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الكافي SaaS — أنشئ موقعك الاحترافي على ${rootDomain}</title>
  <meta name="description" content="منصة الكافي SaaS لإنشاء المواقع والمتاجر الإلكترونية في موريتانيا بنطاق فرعي مجاني وربط مباشر بواتساب والذكاء الاصطناعي." />
  <link rel="canonical" href="https://${rootDomain}/" />
  ${googleVerify ? `<meta name="google-site-verification" content="${googleVerify.replace(/"/g, '&quot;')}" />` : ''}
  <meta property="og:title" content="منصة الكافي SaaS — أنشئ موقعك الاحترافي" />
  <meta property="og:description" content="أنشئ موقعك أو متجرك في موريتانيا خلال ثوانٍ على *.${rootDomain}" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي | Elkafi" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Al-Kafi SaaS",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "url": `https://${rootDomain}/`,
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "MRU" }
  })}</script>
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "كيف أنشئ موقعاً مجانياً على الكافي؟", "acceptedAnswer": { "@type": "Answer", "text": "سجّل حساباً واختر نطاقاً فرعياً بصيغة name.elkafi.app ليتم إنشاء موقعك فوراً مع لوحة تحكم كاملة." } },
      { "@type": "Question", "name": "هل يدعم المتجر طرق الدفع الموريتانية؟", "acceptedAnswer": { "@type": "Answer", "text": "نعم، تدعم باقة Pro سلة الطلبات مع بنكيلي وسداد ومصرفي والدفع عند الاستلام." } }
    ]
  })}</script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    body{font-family:'Cairo',system-ui,sans-serif;}
    .dark-ui{background:#0b1120;color:#f1f5f9;}
    .dark-ui .card{background:#131c2e;border-color:#1e293b;color:#f1f5f9;}
    .dark-ui .inp{background:#0b1120;border-color:#334155;color:#f8fafc;}
    .dark-ui .muted{color:#94a3b8;}
    .dark-ui .soft-box{background:#0f172a;border-color:#1e293b;}
  </style>
</head>
<body class="bg-white text-neutral-950 min-h-screen flex flex-col overflow-x-hidden transition-colors">
  <div id="global-banner" class="hidden bg-amber-600 text-white text-center text-xs font-bold py-2 px-4"></div>

  <header class="card bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <a href="/" class="flex items-center gap-2 min-w-0">
        <img src="/logo.png" alt="الكافي" class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-contain border border-neutral-200 bg-white shrink-0" />
        <div class="min-w-0">
          <div class="font-extrabold text-xs sm:text-base truncate">منصة الكافي SaaS</div>
          <div class="text-[10px] sm:text-[11px] muted text-slate-500 truncate" dir="ltr">*.${rootDomain}</div>
        </div>
      </a>
      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <a href="/pricing" class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-[11px] sm:text-xs font-bold hover:bg-slate-100">الأسعار</a>
        <a href="/blog" class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-[11px] sm:text-xs font-bold hover:bg-slate-100">المدونة</a>
        <button id="btn-ui-mode" class="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold" aria-label="تبديل المظهر">🌙</button>
        <div id="auth-nav" class="flex items-center gap-1.5"></div>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
    <!-- PUBLIC LANDING + AUTH -->
    <section id="view-public" class="space-y-8">
      <div class="card bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="inline-block px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-950 border border-neutral-300 text-xs font-bold">مدعوم بـ Cloudflare Workers AI</span>
          <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug">أنشئ موقعك أو متجرك الاحترافي خلال ثوانٍ</h1>
          <p class="text-sm sm:text-base muted text-slate-600 leading-relaxed">ابدأ مجاناً بموقعين وذكاء اصطناعي مدمج، أو رقِّ إلى باقة Pro لفتح السلة الإلكترونية والدفع المحلي والدومين الخارجي وعناصر غير محدودة.</p>
          <div class="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div class="p-3.5 rounded-2xl soft-box bg-slate-100/70 border border-slate-200">
              <strong class="block text-sm text-slate-900 mb-1">الباقة المجانية (Free)</strong>
              <span class="block text-slate-600">• حتى موقعين • 6 عناصر/موقع • 3 استخدامات AI</span>
            </div>
            <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
              <strong class="block text-sm text-amber-900 mb-1">باقة Pro الاحترافية</strong>
              <span class="block text-amber-800">• غير محدود • سلة ودفع محلي • دومين خاص • تصدير CSV</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 soft-box bg-slate-100/70 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button id="mode-login" class="flex-1 py-2 rounded-lg bg-neutral-950 text-white">تسجيل الدخول</button>
            <button id="mode-register" class="flex-1 py-2 rounded-lg text-slate-600">حساب جديد</button>
          </div>
          <form id="auth-form" class="space-y-3">
            <div id="name-wrap" class="hidden">
              <label class="block text-xs font-semibold mb-1">الاسم الكامل</label>
              <input id="auth-name" type="text" placeholder="مثال: محمد سالم" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">البريد الإلكتروني</label>
              <input id="auth-email" type="email" required dir="ltr" placeholder="name@example.com" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">كلمة المرور</label>
              <input id="auth-pass" type="password" required minlength="6" dir="ltr" placeholder="••••••" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <button type="submit" id="auth-submit" class="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-sm transition">دخول</button>
            <p id="auth-err" class="text-xs text-rose-600 font-semibold hidden"></p>
          </form>
        </div>
      </div>
    </section>

    <!-- TENANT DASHBOARD -->
    <section id="view-dash" class="hidden space-y-5">
      <div class="card bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 w-full sm:w-auto sm:flex-1 min-w-0">
          <select id="site-select" class="inp px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl bg-white font-bold flex-1 min-w-0 sm:max-w-xs"></select>
          <button id="btn-open-create" class="px-3.5 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold whitespace-nowrap">+ موقع جديد</button>
        </div>
        <div id="site-actions-bar" class="hidden flex flex-wrap items-center gap-2">
          <a id="site-live-link" href="#" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-neutral-100 text-neutral-950 border border-neutral-300 text-xs font-bold" dir="ltr"></a>
          <button id="btn-copy-link" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold">نسخ</button>
          <button id="btn-qr" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold">QR</button>
          <button id="btn-open-upgrade" class="px-3 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold">ترقية إلى Pro ⭐</button>
        </div>
      </div>

      <div id="sites-empty" class="hidden card text-center py-12 bg-white border border-dashed border-slate-300 rounded-2xl">
        <p class="text-sm muted text-slate-600">لا توجد مواقع لديك بعد. اضغط «+ موقع جديد» للبدء!</p>
      </div>

      <div id="site-editor" class="hidden space-y-5">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="card bg-white border border-slate-200 rounded-2xl p-3.5"><div class="text-[11px] muted text-slate-500">الزيارات</div><div id="stat-views" class="text-xl font-extrabold text-neutral-950 mt-0.5">0</div></div>
          <div class="card bg-white border border-slate-200 rounded-2xl p-3.5"><div class="text-[11px] muted text-slate-500">العناصر</div><div id="stat-items" class="text-xl font-extrabold text-indigo-700 mt-0.5">0</div></div>
          <div class="card bg-white border border-slate-200 rounded-2xl p-3.5"><div class="text-[11px] muted text-slate-500">الذكاء الاصطناعي</div><div id="stat-ai" class="text-xl font-extrabold text-teal-700 mt-0.5">0</div></div>
          <div class="card bg-white border border-slate-200 rounded-2xl p-3.5"><div class="text-[11px] muted text-slate-500">الباقة</div><div id="stat-plan" class="text-xl font-extrabold mt-0.5">Free</div></div>
        </div>

        <div class="card flex gap-1.5 overflow-x-auto bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <button data-dtab="content" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">المحتوى والذكاء</button>
          <button data-dtab="design" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">التصميم والألوان</button>
          <button data-dtab="items" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">المنتجات / الخدمات</button>
          <button data-dtab="domain" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">الدومين الخارجي</button>
          <button data-dtab="leads" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">الطلبات <span id="leads-count" class="bg-neutral-950 text-white text-[11px] px-1.5 py-0.5 rounded-full">0</span></button>
        </div>

        <div id="dpanel-content" class="dpanel card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/60">
            <div>
              <h3 class="font-bold text-base">محتوى الموقع والذكاء الاصطناعي</h3>
              <p id="ai-quota-hint" class="text-xs muted text-slate-500"></p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="btn-ai-fill" class="px-3.5 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold">توليد ذكي ✨</button>
              <button id="btn-ai-translate" class="px-3.5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold">ترجمة عربي ⇄ فرنسي 🌐</button>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label class="block text-xs font-semibold mb-1">اسم الموقع</label><input id="ed-title" type="text" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
            <div><label class="block text-xs font-semibold mb-1">رقم واتساب</label><input id="ed-wa" type="text" dir="ltr" placeholder="+222..." class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold mb-1">شعار الموقع (رابط أو رفع صورة)</label>
              <div class="flex gap-2">
                <input id="ed-logo" type="text" dir="ltr" placeholder="https://... أو ارفع صورة" class="inp flex-1 px-3 py-2 text-sm border border-slate-300 rounded-xl" />
                <label class="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer whitespace-nowrap">رفع صورة<input id="logo-file" type="file" accept="image/*" class="hidden" /></label>
              </div>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold mb-1">شريط إعلان أعلى الموقع (ميزة Pro ⭐)</label>
              <input id="ed-announcement" type="text" placeholder="مثال: توصيل مجاني اليوم في نواكشوط!" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
                        <div><label class="block text-xs font-semibold mb-1">القالب / المجال</label><select id="ed-category" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"><option value="store">متجر إلكتروني</option><option value="creator">صانع محتوى (Link-in-Bio)</option><option value="restaurant">مطعم / قائمة طعام</option><option value="portfolio">معرض أعمال</option><option value="clinic">عيادة طبية</option><option value="agency">شركة / أكاديمية</option></select></div>
            <div>
              <label class="block text-xs font-semibold mb-1">معرّف تيليجرام للإشعارات الفورية (Chat ID)</label>
              <div class="flex gap-1.5">
                <input id="ed-tg" type="text" dir="ltr" placeholder="123456789" class="inp flex-1 px-3 py-2 text-sm border border-slate-300 rounded-xl min-w-0" />
                <button type="button" id="btn-test-tg" class="px-3 py-2 rounded-xl bg-sky-700 text-white text-xs font-bold whitespace-nowrap">اختبار</button>
              </div>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold mb-1">رابط فيديو يوتيوب (لصناع المحتوى / التعريف)</label>
              <input id="ed-video" type="text" dir="ltr" placeholder="https://youtube.com/watch?v=..." class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
            <div class="sm:col-span-2 p-3.5 rounded-xl border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between"><span class="text-xs font-bold">روابط صانع المحتوى (Link-in-Bio)</span><button type="button" id="btn-add-link" class="text-xs font-bold text-neutral-950">+ إضافة رابط</button></div>
              <div id="creator-links-wrap" class="space-y-2"></div>
            </div>
            <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">العنوان الترحيبي (Hero)</label><input id="ed-hero" type="text" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
            <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">الوصف المختصر</label><textarea id="ed-sub" rows="2" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea></div>
            <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">نبذة عن المشروع</label><textarea id="ed-about" rows="2" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea></div>
          </div>
          <button id="btn-save-content" class="bg-neutral-950 hover:bg-neutral-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ المحتوى</button>
        </div>

        <div id="dpanel-design" class="dpanel hidden card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
          <h3 class="font-bold text-base">ألوان التصميم والمظهر (الألوان الإضافية لباقة Pro ⭐)</h3>
          <div id="color-swatches" class="flex flex-wrap gap-2.5"></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold mb-1">نمط الموقع</label>
              <select id="ed-mode" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"><option value="light">نهاري فاتح</option><option value="dark">ليلي داكن</option></select>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">اللغة والاتجاه</label>
              <select id="ed-dir" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white"><option value="rtl">العربية (RTL)</option><option value="ltr">الفرنسية (LTR)</option></select>
            </div>
          </div>
          <div class="space-y-2 pt-2 border-t border-slate-200/60">
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">قسم المنتجات / الخدمات</span><input id="sec-items" type="checkbox" class="w-4 h-4 accent-neutral-950" /></label>
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">قسم نبذة عنّا</span><input id="sec-about" type="checkbox" class="w-4 h-4 accent-neutral-950" /></label>
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">نموذج الطلب والحجز</span><input id="sec-form" type="checkbox" class="w-4 h-4 accent-neutral-950" /></label>
          </div>
          <div class="space-y-2 pt-2 border-t border-slate-200/60">
            <div class="text-xs font-bold">روابط التواصل الاجتماعي والخريطة</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input id="soc-tt" type="text" dir="ltr" placeholder="TikTok (tiktok.com/@...)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="soc-ig" type="text" dir="ltr" placeholder="Instagram (instagram.com/...)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="soc-fb" type="text" dir="ltr" placeholder="Facebook (fb.com/...)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="soc-yt" type="text" dir="ltr" placeholder="YouTube (youtube.com/@...)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="soc-map" type="text" dir="ltr" placeholder="رابط خرائط جوجل" class="inp sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl" />
            </div>
          </div>
          <button id="btn-save-design" class="bg-neutral-950 hover:bg-neutral-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ التصميم</button>
        </div>

        <div id="dpanel-items" class="dpanel hidden card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-base">إدارة المنتجات / الخدمات</h3>
            <span id="items-limit-hint" class="text-xs muted text-slate-500"></span>
          </div>
          <form id="item-form" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl border border-slate-200">
            <input id="it-id" type="hidden" />
            <input id="it-name" type="text" required placeholder="اسم المنتج أو الخدمة" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-price" type="text" required placeholder="السعر (مثال: 1,500 MRU)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-badge" type="text" placeholder="وسم اختياري (جديد / مميز)" class="inp px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <div class="flex gap-1.5">
              <input id="it-img" type="text" dir="ltr" placeholder="رابط صورة أو ارفع" class="inp flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white min-w-0" />
              <label class="px-2.5 py-2 rounded-xl bg-slate-900 text-white text-[11px] font-bold cursor-pointer whitespace-nowrap">رفع<input id="it-file" type="file" accept="image/*" class="hidden" /></label>
            </div>
            <input id="it-desc" type="text" required placeholder="وصف مختصر" class="inp sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <div class="sm:col-span-2 flex gap-2">
              <button type="submit" id="it-submit" class="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs">إضافة عنصر</button>
              <button type="button" id="it-cancel" class="hidden border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold">إلغاء</button>
            </div>
          </form>
          <div id="items-wrap" class="space-y-2.5"></div>
        </div>

        <div id="dpanel-domain" class="dpanel hidden card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 class="font-bold text-base">ربط دومين خارجي (ميزة Pro ⭐)</h3>
          <p class="text-xs muted text-slate-500">أضف سجل CNAME لدى مزود الدومين يشير إلى <strong dir="ltr">customers.${rootDomain}</strong> ثم احفظ الدومين هنا.</p>
          <div class="flex flex-col sm:flex-row gap-2">
            <input id="ed-custom-domain" type="text" dir="ltr" placeholder="shop.mybrand.com" class="inp flex-1 px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            <button id="btn-save-domain" class="bg-neutral-950 text-white font-bold px-5 py-2 rounded-xl text-xs">حفظ الدومين</button>
          </div>
        </div>

        <div id="dpanel-leads" class="dpanel hidden card bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-base">الطلبات والرسائل الواردة</h3>
            <button id="btn-export-csv" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">تصدير CSV (Pro ⭐)</button>
          </div>
          <div id="leads-wrap" class="space-y-2.5"></div>
        </div>
      </div>
    </section>
  </main>
  ${renderPlatformFooter(socialsRaw, rootDomain)}

  <!-- Create Site Modal -->
  <div id="create-modal" class="fixed inset-0 z-50 bg-slate-900/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between"><h3 class="font-bold text-base">إنشاء موقع جديد</h3><button id="btn-close-create" class="font-bold text-sm">✕</button></div>
      <form id="new-site-form" class="space-y-3">
        <div class="flex items-stretch rounded-xl border border-slate-300 overflow-hidden" dir="ltr">
          <input id="ns-sub" type="text" required pattern="[a-z0-9-]{3,32}" placeholder="myshop" class="inp flex-1 px-3 py-2.5 text-sm focus:outline-none min-w-0" />
          <span class="bg-slate-100 text-slate-600 px-3 py-2.5 text-xs font-semibold border-l border-slate-300 flex items-center">.${rootDomain}</span>
        </div>
        <input id="ns-title" type="text" required placeholder="اسم المشروع أو المتجر" class="inp w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl" />
        <select id="ns-cat" class="inp w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white">
          <option value="store">متجر إلكتروني</option>
          <option value="creator">صانع محتوى / مؤثر (Link-in-Bio)</option>
          <option value="portfolio">معرض أعمال (Portfolio)</option>
          <option value="clinic">عيادة طبية</option>
          <option value="restaurant">مطعم / كافيه</option>
          <option value="agency">شركة / أكاديمية</option>
        </select>
        <button type="submit" class="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-sm">إنشاء الموقع الآن</button>
      </form>
    </div>
  </div>

  <!-- Upgrade Pro Modal -->
  <div id="upgrade-modal" class="fixed inset-0 z-50 bg-slate-900/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between"><h3 class="font-bold text-base">الترقية إلى باقة Pro ⭐</h3><button id="btn-close-upgrade" class="font-bold text-sm">✕</button></div>
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
        <div>السعر: <strong id="up-price-lbl">500 MRU / شهر</strong></div>
        <div>حوّل المبلغ عبر بنكيلي / سداد / مصرفي إلى الرقم: <strong dir="ltr" id="up-phone-lbl">+22237239866</strong></div>
      </div>
      <form id="upgrade-form" class="space-y-3">
        <input id="up-phone" type="text" required dir="ltr" placeholder="رقم هاتفك (+222...)" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        <select id="up-method" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white">
          <option value="بنكيلي (Bankily)">بنكيلي (Bankily)</option>
          <option value="سداد (Sedad)">سداد (Sedad)</option>
          <option value="مصرفي (Masrvi)">مصرفي (Masrvi)</option>
        </select>
        <input id="up-ref" type="text" required placeholder="رقم العملية / الإيصال" class="inp w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        <button type="submit" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 rounded-xl text-sm">إرسال طلب الترقية</button>
      </form>
    </div>
  </div>

  <!-- QR Modal -->
  <div id="qr-modal" class="fixed inset-0 z-50 bg-slate-900/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-xs w-full p-6 shadow-xl text-center space-y-3">
      <div class="flex items-center justify-between"><h3 class="font-bold text-sm">رمز QR لموقعك</h3><button id="btn-close-qr" class="font-bold text-sm">✕</button></div>
      <img id="qr-img" src="" alt="QR Code" class="mx-auto w-48 h-48 rounded-xl border border-slate-200" />
      <p id="qr-url-lbl" class="text-xs font-bold text-neutral-950" dir="ltr"></p>
    </div>
  </div>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    const COLORS = [
      { id: 'emerald', name: 'زمردي', hex: '#047857', pro: false },
      { id: 'slate', name: 'فاخر', hex: '#0f172a', pro: false },
      { id: 'indigo', name: 'نيلي ⭐', hex: '#4338ca', pro: true },
      { id: 'amber', name: 'ذهبي ⭐', hex: '#b45309', pro: true },
      { id: 'rose', name: 'ياقوتي ⭐', hex: '#be123c', pro: true },
      { id: 'cyan', name: 'سماوي ⭐', hex: '#0e7490', pro: true }
    ];
    let token = '', sites = [], currentSiteId = '', activeDtab = 'content', authMode = 'login', isAdmin = false, selectedColor = 'emerald', creatorLinks = [];
    let limits = { free_max_sites: 2, free_max_items: 6, free_max_ai: 3, pro_price_mru: '500 MRU / شهر', payment_phone: '+22237239866', global_banner: '' };
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}

    function applyUiMode(dark) {
      document.body.classList.toggle('dark-ui', dark);
      document.getElementById('btn-ui-mode').textContent = dark ? '☀️' : '🌙';
    }
    try { applyUiMode(localStorage.getItem('elkafi_ui') === 'dark'); } catch {}
    document.getElementById('btn-ui-mode').onclick = () => {
      const dark = !document.body.classList.contains('dark-ui');
      applyUiMode(dark);
      try { localStorage.setItem('elkafi_ui', dark ? 'dark' : 'light'); } catch {}
    };

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg; el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 3000);
    }

    async function compressImage(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const max = 640, scale = Math.min(1, max / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.72));
          };
          img.onerror = reject; img.src = reader.result;
        };
        reader.onerror = reject; reader.readAsDataURL(file);
      });
    }
    async function uploadImageToR2(file) {
      const dataUrl = await compressImage(file);
      try {
        const res = await api('/api/sites/' + currentSiteId + '/upload', { method: 'POST', body: JSON.stringify({ dataUrl }) });
        return res.url;
      } catch {
        return dataUrl;
      }
    }
    document.getElementById('logo-file').onchange = async (e) => { if (e.target.files?.[0]) { toast('جارٍ رفع الشعار...'); document.getElementById('ed-logo').value = await uploadImageToR2(e.target.files[0]); toast('تم رفع الشعار بنجاح'); } };
    document.getElementById('it-file').onchange = async (e) => { if (e.target.files?.[0]) { toast('جارٍ رفع الصورة...'); document.getElementById('it-img').value = await uploadImageToR2(e.target.files[0]); toast('تم رفع الصورة بنجاح'); } };

    async function api(path, opts = {}) {
      const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (token) headers['Authorization'] = 'Bearer ' + token;
      const res = await fetch(path, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'حدث خطأ غير متوقع');
      return data;
    }

    function setAuthMode(mode) {
      authMode = mode;
      document.getElementById('name-wrap').classList.toggle('hidden', mode === 'login');
      document.getElementById('auth-submit').textContent = mode === 'login' ? 'دخول' : 'إنشاء حساب';
      document.getElementById('mode-login').className = mode === 'login' ? 'flex-1 py-2 rounded-lg bg-neutral-950 text-white' : 'flex-1 py-2 rounded-lg text-slate-600';
      document.getElementById('mode-register').className = mode === 'register' ? 'flex-1 py-2 rounded-lg bg-neutral-950 text-white' : 'flex-1 py-2 rounded-lg text-slate-600';
    }
    document.getElementById('mode-login').onclick = () => setAuthMode('login');
    document.getElementById('mode-register').onclick = () => setAuthMode('register');

    function switchDtab(tab) {
      activeDtab = tab;
      document.querySelectorAll('.dpanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('dpanel-' + tab).classList.remove('hidden');
      document.querySelectorAll('.dtab').forEach(b => {
        const on = b.dataset.dtab === tab;
        b.className = 'dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ' + (on ? 'bg-neutral-950 text-white' : 'text-slate-500 hover:bg-slate-100');
      });
    }
    document.querySelectorAll('.dtab').forEach(b => b.onclick = () => switchDtab(b.dataset.dtab));

    document.getElementById('auth-form').onsubmit = async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('auth-err'); errEl.classList.add('hidden');
      try {
        const path = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        const res = await api(path, { method: 'POST', body: JSON.stringify({ email: document.getElementById('auth-email').value.trim(), password: document.getElementById('auth-pass').value, name: document.getElementById('auth-name').value.trim() }) });
        token = res.token;
        try { localStorage.setItem('elkafi_token', token); } catch {}
        await loadDashboard();
      } catch (err) { errEl.textContent = err.message; errEl.classList.remove('hidden'); }
    };

    async function loadDashboard() {
      if (!token) {
        document.getElementById('view-public').classList.remove('hidden');
        document.getElementById('view-dash').classList.add('hidden');
        document.getElementById('auth-nav').innerHTML = '';
        return;
      }
      try {
        const data = await api('/api/sites');
        sites = data.sites || [];
        isAdmin = !!data.isAdmin;
        if (data.settings) {
          limits = { ...limits, ...data.settings };
          const gb = document.getElementById('global-banner');
          if (limits.global_banner) { gb.textContent = limits.global_banner; gb.classList.remove('hidden'); }
          else gb.classList.add('hidden');
          document.getElementById('up-price-lbl').textContent = limits.pro_price_mru;
          document.getElementById('up-phone-lbl').textContent = limits.payment_phone;
        }
        document.getElementById('view-public').classList.add('hidden');
        document.getElementById('view-dash').classList.remove('hidden');
        document.getElementById('auth-nav').innerHTML =
          (isAdmin ? '<a href="/admin" class="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1.5 rounded-lg">إدارة المنصة</a>' : '') +
          '<button id="btn-logout" class="text-xs font-bold text-rose-600 px-3 py-1.5 rounded-lg">خروج</button>';
        document.getElementById('btn-logout').onclick = () => { token = ''; try { localStorage.removeItem('elkafi_token'); } catch {} loadDashboard(); };
        renderSites();
      } catch {
        token = ''; try { localStorage.removeItem('elkafi_token'); } catch {} loadDashboard();
      }
    }

    function renderSwatches(isPro) {
      document.getElementById('color-swatches').innerHTML = COLORS.map(c => {
        const locked = c.pro && !isPro;
        return '<button type="button" onclick="pickColor(\\'' + c.id + '\\',' + locked + ')" class="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold ' + (selectedColor === c.id ? 'border-neutral-950 ring-2 ring-neutral-300' : 'border-slate-300') + (locked ? ' opacity-60' : '') + '">' +
        '<span class="w-4 h-4 rounded-full" style="background:' + c.hex + '"></span><span>' + c.name + '</span></button>';
      }).join('');
    }
    window.pickColor = (id, locked) => {
      if (locked) { toast('هذا اللون متاح في باقة Pro فقط'); return; }
      selectedColor = id;
      const s = sites.find(x => x.id === currentSiteId);
      renderSwatches(s?.plan === 'pro');
    };

    function renderSites() {
      const empty = document.getElementById('sites-empty'), editor = document.getElementById('site-editor'), actions = document.getElementById('site-actions-bar');
      if (sites.length === 0) { empty.classList.remove('hidden'); editor.classList.add('hidden'); actions.classList.add('hidden'); return; }
      empty.classList.add('hidden'); editor.classList.remove('hidden'); actions.classList.remove('hidden');
      if (!currentSiteId || !sites.some(s => s.id === currentSiteId)) currentSiteId = sites[0].id;
      const sel = document.getElementById('site-select');
      sel.innerHTML = sites.map(s => '<option value="' + s.id + '">' + s.title + ' (' + s.subdomain + ')</option>').join('');
      sel.value = currentSiteId;
      switchDtab(activeDtab);
      loadSiteDetails();
    }
    document.getElementById('site-select').onchange = (e) => { currentSiteId = e.target.value; loadSiteDetails(); };

    async function loadSiteDetails() {
      const site = sites.find(s => s.id === currentSiteId);
      if (!site) return;
      const isPro = site.plan === 'pro';
      const liveUrl = 'https://' + site.subdomain + '.' + ROOT;
      const link = document.getElementById('site-live-link');
      link.href = liveUrl; link.textContent = site.subdomain + '.' + ROOT + ' ↗';
      document.getElementById('btn-copy-link').onclick = () => { navigator.clipboard?.writeText(liveUrl); toast('تم نسخ الرابط'); };
      document.getElementById('btn-qr').onclick = () => {
        document.getElementById('qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(liveUrl);
        document.getElementById('qr-url-lbl').textContent = liveUrl;
        document.getElementById('qr-modal').classList.remove('hidden'); document.getElementById('qr-modal').classList.add('flex');
      };
      document.getElementById('btn-open-upgrade').classList.toggle('hidden', isPro);

      document.getElementById('stat-views').textContent = site.views_count || 0;
      document.getElementById('stat-plan').textContent = isPro ? 'Pro ⭐' : 'Free';
      document.getElementById('stat-ai').textContent = isPro ? 'غير محدود' : ((site.ai_uses || 0) + ' / ' + limits.free_max_ai);
      document.getElementById('ai-quota-hint').textContent = isPro ? 'مفتوح بلا حدود لباقة Pro' : ('متبقي في المجاني: ' + Math.max(0, Number(limits.free_max_ai) - (site.ai_uses || 0)) + ' محاولات');

            document.getElementById('ed-category').value = site.category || 'store';
      document.getElementById('ed-tg').value = site.telegram_chat_id || '';
      document.getElementById('ed-video').value = site.video_url || '';
      try { creatorLinks = JSON.parse(site.links_json || '[]'); } catch { creatorLinks = []; }
      renderCreatorLinks();
      document.getElementById('ed-title').value = site.title || '';
      document.getElementById('ed-wa').value = site.whatsapp || '';
      document.getElementById('ed-logo').value = site.logo_url || '';
      document.getElementById('ed-announcement').value = site.announcement || '';
      document.getElementById('ed-announcement').disabled = !isPro;
      document.getElementById('ed-hero').value = site.hero_title || '';
      document.getElementById('ed-sub').value = site.hero_sub || '';
      document.getElementById('ed-about').value = site.about_text || '';
      document.getElementById('ed-custom-domain').value = site.custom_domain || '';

      const th = JSON.parse(site.theme_json || '{}');
      selectedColor = th.color || 'emerald';
      renderSwatches(isPro);
      document.getElementById('ed-mode').value = th.mode || 'light';
      document.getElementById('ed-dir').value = th.dir || 'rtl';

      const sec = JSON.parse(site.sections_json || '{"items":true,"about":true,"form":true}');
      document.getElementById('sec-items').checked = sec.items !== false;
      document.getElementById('sec-about').checked = sec.about !== false;
      document.getElementById('sec-form').checked = sec.form !== false;

      const soc = JSON.parse(site.social_json || '{}');
      document.getElementById('soc-tt').value = soc.tiktok || '';
      document.getElementById('soc-yt').value = soc.youtube || '';
      document.getElementById('soc-fb').value = soc.facebook || '';
      document.getElementById('soc-ig').value = soc.instagram || '';
      document.getElementById('soc-map').value = soc.maps || '';

      const [itemsRes, leadsRes] = await Promise.all([api('/api/sites/' + site.id + '/items'), api('/api/sites/' + site.id + '/leads')]);
      window.__itemsCache = itemsRes.items || [];
      window.__leadsCache = leadsRes.leads || [];

      document.getElementById('stat-items').textContent = isPro ? window.__itemsCache.length : (window.__itemsCache.length + ' / ' + limits.free_max_items);
      document.getElementById('items-limit-hint').textContent = isPro ? 'عناصر غير محدودة' : ('الحد المجاني: ' + limits.free_max_items + ' عناصر');

      document.getElementById('items-wrap').innerHTML = window.__itemsCache.map(it =>
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 text-xs">' +
          '<div><strong>' + it.name + '</strong> <span class="text-neutral-950 font-bold">(' + it.price + ')</span><div class="muted text-slate-500 mt-0.5">' + it.description + '</div></div>' +
          '<div class="flex gap-2"><button onclick="editItem(\\'' + it.id + '\\')" class="text-indigo-600 font-bold">تعديل</button><button onclick="delItem(\\'' + it.id + '\\')" class="text-rose-600 font-bold">حذف</button></div>' +
        '</div>'
      ).join('') || '<div class="text-xs muted text-slate-400">لا توجد عناصر بعد</div>';

      document.getElementById('leads-count').textContent = window.__leadsCache.length;
      document.getElementById('leads-wrap').innerHTML = window.__leadsCache.map(ld =>
        '<div class="p-3 rounded-xl border border-slate-200 text-xs flex flex-wrap items-center justify-between gap-2">' +
          '<div><strong>' + ld.customer_name + '</strong> — <span dir="ltr">' + ld.customer_phone + '</span><p class="muted text-slate-600 mt-1 whitespace-pre-line">' + ld.message + '</p></div>' +
          '<select onchange="setLeadStatus(\\'' + ld.id + '\\', this.value)" class="inp px-2 py-1 rounded-lg border border-slate-300 bg-white font-bold">' +
            '<option ' + (ld.status === 'جديد' ? 'selected' : '') + '>جديد</option>' +
            '<option ' + (ld.status === 'تم التواصل' ? 'selected' : '') + '>تم التواصل</option>' +
            '<option ' + (ld.status === 'مكتمل' ? 'selected' : '') + '>مكتمل</option>' +
          '</select>' +
        '</div>'
      ).join('') || '<div class="text-xs muted text-slate-400">لا توجد طلبات واردة بعد</div>';
    }

    window.editItem = (id) => {
      const it = (window.__itemsCache || []).find(x => x.id === id); if (!it) return;
      document.getElementById('it-id').value = it.id; document.getElementById('it-name').value = it.name;
      document.getElementById('it-price').value = it.price; document.getElementById('it-badge').value = it.badge || '';
      document.getElementById('it-img').value = it.image_url || ''; document.getElementById('it-desc').value = it.description;
      document.getElementById('it-submit').textContent = 'حفظ التعديل'; document.getElementById('it-cancel').classList.remove('hidden');
    };
    document.getElementById('it-cancel').onclick = () => {
      document.getElementById('item-form').reset(); document.getElementById('it-id').value = '';
      document.getElementById('it-submit').textContent = 'إضافة عنصر'; document.getElementById('it-cancel').classList.add('hidden');
    };
    window.delItem = async (id) => { await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'DELETE' }); toast('تم الحذف'); loadSiteDetails(); };
    window.setLeadStatus = async (leadId, status) => { await api('/api/sites/' + currentSiteId + '/leads/' + leadId, { method: 'PATCH', body: JSON.stringify({ status }) }); toast('تم التحديث'); };

    document.getElementById('btn-export-csv').onclick = () => {
      const site = sites.find(s => s.id === currentSiteId);
      if (site?.plan !== 'pro') { toast('تصدير CSV متاح في باقة Pro فقط'); return; }
      const rows = [['الاسم', 'الهاتف', 'الرسالة', 'الحالة', 'التاريخ'], ...(window.__leadsCache || []).map(l => [l.customer_name, l.customer_phone, l.message.replace(/\\n/g, ' '), l.status, l.created_at])];
      const csv = '\\uFEFF' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = site.subdomain + '-leads.csv'; a.click();
    };

    async function saveSitePayload() {
      try {
        const updated = await api('/api/sites/' + currentSiteId, {
          method: 'PUT',
          body: JSON.stringify({
                        category: document.getElementById('ed-category').value,
            telegram_chat_id: document.getElementById('ed-tg').value.trim(),
            video_url: document.getElementById('ed-video').value.trim(),
            links_json: JSON.stringify(creatorLinks.filter(l => l.label && l.url)),
            title: document.getElementById('ed-title').value.trim(),
            whatsapp: document.getElementById('ed-wa').value.trim(),
            logo_url: document.getElementById('ed-logo').value.trim(),
            announcement: document.getElementById('ed-announcement').value.trim(),
            hero_title: document.getElementById('ed-hero').value.trim(),
            hero_sub: document.getElementById('ed-sub').value.trim(),
            about_text: document.getElementById('ed-about').value.trim(),
            custom_domain: document.getElementById('ed-custom-domain').value.trim().toLowerCase(),
            theme_json: JSON.stringify({ color: selectedColor, mode: document.getElementById('ed-mode').value, dir: document.getElementById('ed-dir').value }),
            sections_json: JSON.stringify({ items: document.getElementById('sec-items').checked, about: document.getElementById('sec-about').checked, form: document.getElementById('sec-form').checked }),
            social_json: JSON.stringify({ tiktok: document.getElementById('soc-tt').value.trim(), youtube: document.getElementById('soc-yt').value.trim(), facebook: document.getElementById('soc-fb').value.trim(), instagram: document.getElementById('soc-ig').value.trim(), maps: document.getElementById('soc-map').value.trim() })
          })
        });
        sites = sites.map(s => s.id === currentSiteId ? updated.site : s);
        renderSites(); toast('تم الحفظ بنجاح');
      } catch (err) { toast(err.message); }
    }
    document.getElementById('btn-save-content').onclick = saveSitePayload;
    document.getElementById('btn-save-design').onclick = saveSitePayload;
    document.getElementById('btn-save-domain').onclick = saveSitePayload;

    document.getElementById('btn-ai-fill').onclick = async () => {
      const btn = document.getElementById('btn-ai-fill'); btn.disabled = true; btn.textContent = 'جارٍ التوليد...';
      try {
        const res = await api('/api/ai/generate-site', { method: 'POST', body: JSON.stringify({ siteId: currentSiteId }) });
        sites = sites.map(s => s.id === currentSiteId ? res.site : s); toast('تم توليد المحتوى بنجاح ✨'); loadSiteDetails();
      } catch (err) { toast(err.message); } finally { btn.disabled = false; btn.textContent = 'توليد ذكي ✨'; }
    };

    document.getElementById('btn-ai-translate').onclick = async () => {
      const btn = document.getElementById('btn-ai-translate');
      const targetLang = document.getElementById('ed-dir').value === 'rtl' ? 'fr' : 'ar';
      btn.disabled = true; btn.textContent = 'جارٍ الترجمة...';
      try {
        const res = await api('/api/ai/translate-site', { method: 'POST', body: JSON.stringify({ siteId: currentSiteId, targetLang }) });
        sites = sites.map(s => s.id === currentSiteId ? res.site : s); toast('تمت الترجمة بنجاح 🌐'); loadSiteDetails();
      } catch (err) { toast(err.message); } finally { btn.disabled = false; btn.textContent = 'ترجمة عربي ⇄ فرنسي 🌐'; }
    };

    document.getElementById('item-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('it-id').value;
        const payload = { name: document.getElementById('it-name').value.trim(), price: document.getElementById('it-price').value.trim(), badge: document.getElementById('it-badge').value.trim(), image_url: document.getElementById('it-img').value.trim(), description: document.getElementById('it-desc').value.trim() };
        if (id) await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'PUT', body: JSON.stringify(payload) });
        else await api('/api/sites/' + currentSiteId + '/items', { method: 'POST', body: JSON.stringify(payload) });
        toast(id ? 'تم التعديل' : 'تمت الإضافة'); document.getElementById('it-cancel').click(); loadSiteDetails();
      } catch (err) { toast(err.message); }
    };

    document.getElementById('btn-open-create').onclick = () => { document.getElementById('create-modal').classList.remove('hidden'); document.getElementById('create-modal').classList.add('flex'); };
    document.getElementById('btn-close-create').onclick = () => { document.getElementById('create-modal').classList.add('hidden'); document.getElementById('create-modal').classList.remove('flex'); };
    document.getElementById('new-site-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await api('/api/sites', { method: 'POST', body: JSON.stringify({ subdomain: document.getElementById('ns-sub').value.trim().toLowerCase(), title: document.getElementById('ns-title').value.trim(), category: document.getElementById('ns-cat').value }) });
        sites.unshift(res.site); currentSiteId = res.site.id; e.target.reset();
        document.getElementById('btn-close-create').click(); renderSites(); toast('تم إنشاء الموقع بنجاح!');
      } catch (err) { toast(err.message); }
    };

    document.getElementById('btn-open-upgrade').onclick = () => { document.getElementById('upgrade-modal').classList.remove('hidden'); document.getElementById('upgrade-modal').classList.add('flex'); };
    document.getElementById('btn-close-upgrade').onclick = () => { document.getElementById('upgrade-modal').classList.add('hidden'); document.getElementById('upgrade-modal').classList.remove('flex'); };
    document.getElementById('btn-close-qr').onclick = () => { document.getElementById('qr-modal').classList.add('hidden'); document.getElementById('qr-modal').classList.remove('flex'); };

    document.getElementById('upgrade-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/upgrades', { method: 'POST', body: JSON.stringify({ site_id: currentSiteId, phone: document.getElementById('up-phone').value.trim(), payment_method: document.getElementById('up-method').value, transaction_ref: document.getElementById('up-ref').value.trim() }) });
        e.target.reset(); document.getElementById('btn-close-upgrade').click(); toast('تم إرسال طلب الترقية بنجاح، سيتم التفعيل قريباً');
      } catch (err) { toast(err.message); }
    };

    function renderCreatorLinks() {
      const wrap = document.getElementById('creator-links-wrap');
      if (!wrap) return;
      wrap.innerHTML = creatorLinks.map((l, idx) =>
        '<div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">' +
          '<input type="text" value="' + (l.label || '').replace(/"/g, '&quot;') + '" oninput="creatorLinks[' + idx + '].label=this.value" placeholder="عنوان الزر (مثلاً: حسابي في تيك توك)" class="inp sm:col-span-5 px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />' +
          '<input type="text" dir="ltr" value="' + (l.url || '').replace(/"/g, '&quot;') + '" oninput="creatorLinks[' + idx + '].url=this.value" placeholder="https://..." class="inp sm:col-span-6 px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg" />' +
          '<button type="button" onclick="creatorLinks.splice(' + idx + ',1);renderCreatorLinks()" class="text-rose-600 text-xs font-bold">حذف</button>' +
        '</div>'
      ).join('') || '<div class="text-[11px] muted text-slate-400">لا توجد روابط مضافة بعد</div>';
    }
    document.getElementById('btn-add-link').onclick = () => { creatorLinks.push({ label: '', url: '' }); renderCreatorLinks(); };
    document.getElementById('btn-test-tg').onclick = async () => {
      try {
        await saveSitePayload();
        await api('/api/sites/' + currentSiteId + '/test-telegram', { method: 'POST' });
        toast('تم إرسال رسالة الاختبار إلى تيليجرام ✓');
      } catch (err) { toast(err.message); }
    };

    loadDashboard();
  </script>
</body>
</html>`;
}
