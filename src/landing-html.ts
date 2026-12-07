import { renderPlatformFooter } from './brand-ui';

export function renderLandingAndDashboardHtml(rootDomain: string, googleVerify = '', socialsRaw = ''): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الكافي — أنشئ موقعك ومتجرك</title>
  <meta name="description" content="أنشئ موقعك أو متجرك في موريتانيا خلال دقائق عبر الكافي." />
  <link rel="canonical" href="https://${rootDomain}/" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  ${googleVerify ? `<meta name="google-site-verification" content="${googleVerify.replace(/"/g, '&quot;')}" />` : ''}
  <meta property="og:site_name" content="الكافي | Elkafi" />
  <meta property="og:title" content="الكافي — أنشئ موقعك ومتجرك" />
  <meta property="og:description" content="أنشئ موقعك أو متجرك في موريتانيا خلال دقائق على *.${rootDomain}" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://${rootDomain}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://${rootDomain}/og-image.png" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root{--bg:#f8fafc;--surface:#ffffff;--soft:#f1f5f9;--border:#e2e8f0;--text:#09090b;--muted:#64748b;}
    body{font-family:'Cairo',system-ui,sans-serif;background:var(--bg);color:var(--text);}
    .glass{background:rgba(255,255,255,0.84);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);}
    .dark-ui{--bg:#09090b;--surface:#18181b;--soft:#27272a;--border:#27272a;--text:#fafafa;--muted:#a1a1aa;background:#09090b!important;color:#fafafa!important;}
    .dark-ui .glass{background:rgba(24,24,27,0.88)!important;border-color:#27272a!important;color:#fafafa!important;}
    .dark-ui .card,.dark-ui .soft-box{background:#18181b!important;border-color:#27272a!important;color:#fafafa!important;}
    .dark-ui .inp,.dark-ui select,.dark-ui input,.dark-ui textarea{background:#09090b!important;border-color:#3f3f46!important;color:#fafafa!important;}
    .dark-ui .inp::placeholder,.dark-ui input::placeholder,.dark-ui textarea::placeholder{color:#71717a!important;}
    .dark-ui .muted,.dark-ui .text-neutral-500,.dark-ui .text-neutral-600{color:#a1a1aa!important;}
    .dark-ui .bg-white,.dark-ui .bg-neutral-100,.dark-ui #site-live-link,.dark-ui #chat-messages{background:#27272a!important;color:#fafafa!important;border-color:#3f3f46!important;}
    .dark-ui .border-neutral-200,.dark-ui .border-neutral-300,.dark-ui .glass,.dark-ui .card,.dark-ui .soft-box{border-color:#27272a!important;}
    .dark-ui .soft-box > label{border-color:#27272a!important;}
    .dark-ui .dtab:not(.dtab-on){color:#d4d4d8!important;}
    .dark-ui .dtab:not(.dtab-on):hover{background:#27272a!important;color:#ffffff!important;}
    .dark-ui .dtab-on{background:#fafafa!important;color:#09090b!important;}
    .dark-ui .dtab-mob:not(.dtab-mob-on){color:#a1a1aa!important;}
    .dark-ui .dtab-mob-on{color:#fafafa!important;}
    .dark-ui .dtab-mob-on .mob-ind{background:#fafafa!important;}
    .dark-ui .btn-primary{background:#fafafa!important;color:#09090b!important;}
    .dark-ui .btn-primary:hover{background:#e4e4e7!important;}
    .dark-ui .brand-logo-wrap{background:rgba(255,255,255,0.95);border-radius:0.75rem;padding:2px 8px;}
  </style>
</head>
<body class="bg-neutral-50 text-neutral-950 min-h-screen flex flex-col overflow-x-hidden transition-colors">
  <div id="global-banner" class="hidden bg-neutral-950 text-white text-center text-xs font-bold py-2 px-4"></div>

  <header class="glass border-b border-neutral-200/80 sticky top-0 z-30">
    <div class="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
      <a href="/" class="brand-logo-wrap flex items-center shrink-0">
        <img src="/logo.png" alt="الكافي" class="h-9 sm:h-10 w-auto object-contain" />
      </a>
      <div class="flex items-center gap-1.5 sm:gap-2">
        <a href="/pricing" class="px-2.5 py-1.5 rounded-xl border border-neutral-200 text-xs font-bold hover:bg-neutral-100">الأسعار</a>
        <a href="/blog" class="px-2.5 py-1.5 rounded-xl border border-neutral-200 text-xs font-bold hover:bg-neutral-100">المدونة</a>
        <button id="btn-ui-mode" class="p-2 rounded-xl border border-neutral-200 hover:bg-neutral-100" aria-label="تبديل المظهر"></button>
        <div id="notif-wrap" class="relative hidden">
          <button id="btn-notif" class="p-2 rounded-xl border border-neutral-200 hover:bg-neutral-100 relative" aria-label="الإشعارات">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span id="notif-badge" class="hidden absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">0</span>
          </button>
          <div id="notif-drop" class="hidden absolute left-0 mt-2 w-72 sm:w-80 card bg-white border border-neutral-200 rounded-2xl shadow-xl p-3 space-y-2 z-40">
            <div class="flex items-center justify-between text-xs font-bold pb-2 border-b border-neutral-200">
              <span>الإشعارات</span>
              <button id="btn-read-notifs" class="text-neutral-500 hover:text-neutral-950">تحديد كمقروء</button>
            </div>
            <div id="notif-list" class="max-h-64 overflow-y-auto space-y-2 text-xs"></div>
          </div>
        </div>
        <div id="auth-nav" class="flex items-center gap-1.5"></div>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-6 pb-24 md:pb-8">
    <!-- PUBLIC LANDING + AUTH -->
    <section id="view-public" class="space-y-8">
      <div class="glass border border-neutral-200/80 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug">أنشئ موقعك أو متجرك في دقائق</h1>
          <div class="flex flex-wrap gap-2 text-xs font-bold">
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200">
              <svg class="w-3.5 h-3.5 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>رابط مجاني باسمك</span>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200">
              <svg class="w-3.5 h-3.5 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>طلبات واتساب وبنكيلي</span>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-neutral-200">
              <svg class="w-3.5 h-3.5 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>إدارة كاملة من الهاتف</span>
            </span>
          </div>
        </div>

        <div class="lg:col-span-5 soft-box bg-white/90 border border-neutral-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
          <div class="flex bg-neutral-100 p-1 rounded-xl text-xs font-bold">
            <button id="mode-login" class="flex-1 py-2 rounded-lg bg-neutral-950 text-white">تسجيل الدخول</button>
            <button id="mode-register" class="flex-1 py-2 rounded-lg text-neutral-600">حساب جديد</button>
          </div>
          <form id="auth-form" class="space-y-3">
            <div id="name-wrap" class="hidden">
              <label class="block text-xs font-semibold mb-1">الاسم الكامل</label>
              <input id="auth-name" type="text" placeholder="محمد سالم" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">البريد الإلكتروني</label>
              <input id="auth-email" type="email" required dir="ltr" placeholder="name@example.com" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">كلمة المرور</label>
              <input id="auth-pass" type="password" required minlength="6" dir="ltr" placeholder="••••••" class="inp w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-xl" />
            </div>
            <button type="submit" id="auth-submit" class="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-bold py-2.5 rounded-xl text-sm transition">دخول</button>
            <p id="auth-err" class="text-xs text-rose-600 font-semibold hidden"></p>
          </form>
        </div>
      </div>
    </section>

    <!-- TENANT DASHBOARD -->
    <section id="view-dash" class="hidden space-y-5">
      <div class="glass border border-neutral-200/80 rounded-2xl p-3.5 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 w-full sm:w-auto sm:flex-1 min-w-0">
          <select id="site-select" class="inp px-3 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xl bg-white font-bold flex-1 min-w-0 sm:max-w-xs"></select>
          <button id="btn-open-create" class="px-3.5 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold whitespace-nowrap">+ موقع</button>
        </div>
        <div id="site-actions-bar" class="hidden flex flex-wrap items-center gap-2">
          <a id="site-live-link" href="#" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-neutral-100 border border-neutral-300 text-xs font-bold" dir="ltr"></a>
          <button id="btn-copy-link" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs font-bold">نسخ</button>
          <button id="btn-qr" class="px-3 py-2 rounded-xl border border-neutral-300 text-xs font-bold">QR</button>
          <button id="btn-open-upgrade" class="px-3 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold">ترقية Pro</button>
        </div>
      </div>

      <div id="sites-empty" class="hidden glass text-center py-12 border border-dashed border-neutral-300 rounded-2xl">
        <p class="text-sm muted text-neutral-600">لا توجد مواقع لديك بعد. اضغط «+ موقع» للبدء.</p>
      </div>

      <div id="site-editor" class="hidden grid grid-cols-1 md:grid-cols-12 gap-5">
        <!-- Desktop Sidebar -->
        <aside class="hidden md:flex md:col-span-3 flex-col gap-1.5 glass border border-neutral-200/80 rounded-2xl p-3 h-fit sticky top-20">
          <button data-dtab="content" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span>المحتوى والذكاء</span>
          </button>
          <button data-dtab="design" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
            <span>التصميم والألوان</span>
          </button>
          <button data-dtab="items" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            <span>المنتجات / الخدمات</span>
          </button>
          <button data-dtab="domain" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>الدومين الخارجي</span>
          </button>
          <button data-dtab="leads" class="dtab flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <span class="flex items-center gap-2.5"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg><span>الطلبات</span></span>
            <span id="leads-count" class="bg-neutral-950 text-white text-[10px] px-1.5 py-0.5 rounded-full">0</span>
          </button>
          <button data-dtab="support" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>الدعم المباشر</span>
          </button>
          <button data-dtab="affiliate" class="dtab flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-right">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            <span>الأرباح والعمولات</span>
          </button>
        </aside>

        <!-- Main Workspace -->
        <div class="md:col-span-9 space-y-5">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="glass border border-neutral-200/80 rounded-2xl p-3.5"><div class="text-[11px] muted text-neutral-500">الزيارات</div><div id="stat-views" class="text-xl font-extrabold mt-0.5">0</div></div>
            <div class="glass border border-neutral-200/80 rounded-2xl p-3.5"><div class="text-[11px] muted text-neutral-500">العناصر</div><div id="stat-items" class="text-xl font-extrabold mt-0.5">0</div></div>
            <div class="glass border border-neutral-200/80 rounded-2xl p-3.5"><div class="text-[11px] muted text-neutral-500">الذكاء الاصطناعي</div><div id="stat-ai" class="text-xl font-extrabold mt-0.5">0</div></div>
            <div class="glass border border-neutral-200/80 rounded-2xl p-3.5"><div class="text-[11px] muted text-neutral-500">الباقة</div><div id="stat-plan" class="text-xl font-extrabold mt-0.5">Free</div></div>
          </div>

          <!-- Content + AI -->
          <div id="dpanel-content" class="dpanel glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-200/60">
              <div><h3 class="font-bold text-base">محتوى الموقع</h3><p id="ai-quota-hint" class="text-xs muted text-neutral-500"></p></div>
              <div class="flex flex-wrap gap-2 w-full sm:w-auto">
                <input id="ai-custom-prompt" type="text" placeholder="اطلب من AI (مثال: حوله لمطعم مشويات)" class="inp flex-1 sm:w-56 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
                <button id="btn-ai-fill" class="px-3.5 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.4L22 12l-7.6 2.6L12 22l-2.4-7.4L2 12l7.6-2.6z"/></svg>
                  <span>توليد ذكي</span>
                </button>
                <button id="btn-ai-translate" class="px-3.5 py-2 rounded-xl border border-neutral-300 text-xs font-bold inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                  <span>ترجمة عربي / فرنسي</span>
                </button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold mb-1">اسم الموقع</label><input id="ed-title" type="text" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" /></div>
              <div><label class="block text-xs font-semibold mb-1">رقم واتساب</label><input id="ed-wa" type="text" dir="ltr" placeholder="+222..." class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" /></div>
              <div class="sm:col-span-2">
                <label class="block text-xs font-semibold mb-1">شعار الموقع</label>
                <div class="flex gap-2">
                  <input id="ed-logo" type="text" dir="ltr" placeholder="https://..." class="inp flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-xl" />
                  <label class="px-3 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold cursor-pointer whitespace-nowrap">رفع صورة<input id="logo-file" type="file" accept="image/*" class="hidden" /></label>
                </div>
              </div>
              <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">شريط إعلان أعلى الموقع (Pro)</label><input id="ed-announcement" type="text" placeholder="توصيل مجاني اليوم!" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" /></div>
              <div><label class="block text-xs font-semibold mb-1">القالب / المجال</label><select id="ed-category" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"><option value="store">متجر إلكتروني</option><option value="creator">صانع محتوى</option><option value="restaurant">مطعم</option><option value="portfolio">معرض أعمال</option><option value="clinic">عيادة طبية</option><option value="agency">شركة / أكاديمية</option></select></div>
              <div>
                <label class="block text-xs font-semibold mb-1">معرّف تيليجرام (Chat ID)</label>
                <div class="flex gap-1.5">
                  <input id="ed-tg" type="text" dir="ltr" placeholder="123456789" class="inp flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-xl min-w-0" />
                  <button type="button" id="btn-test-tg" class="px-3 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold">اختبار</button>
                </div>
              </div>
              <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">رابط فيديو / قناة يوتيوب</label><input id="ed-video" type="text" dir="ltr" placeholder="https://youtube.com/..." class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" /></div>
              <div class="sm:col-span-2 p-3.5 rounded-xl border border-neutral-200 space-y-2.5">
                <div class="flex items-center justify-between"><span class="text-xs font-bold">روابط صانع المحتوى</span><button type="button" id="btn-add-link" class="text-xs font-bold">+ إضافة رابط</button></div>
                <div id="creator-links-wrap" class="space-y-2"></div>
              </div>
              <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">العنوان الترحيبي</label><input id="ed-hero" type="text" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" /></div>
              <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">الوصف المختصر</label><textarea id="ed-sub" rows="2" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl"></textarea></div>
              <div class="sm:col-span-2"><label class="block text-xs font-semibold mb-1">نبذة عن المشروع</label><textarea id="ed-about" rows="2" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl"></textarea></div>
            </div>
            <button id="btn-save-content" class="btn-primary w-full sm:w-auto sm:px-8 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-bold rounded-xl text-sm transition">حفظ المحتوى</button>
          </div>

          <!-- Design & Pro Colors -->
          <div id="dpanel-design" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-5">
            <h3 class="font-bold text-base">التصميم والألوان</h3>
            <div id="color-swatches" class="flex flex-wrap gap-2.5"></div>
            <div class="p-4 rounded-2xl border border-neutral-200 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold">تخصيص ألوان الأجزاء (ميزة Pro)</span>
                <button type="button" id="btn-reset-colors" class="text-[11px] font-bold text-neutral-500 hover:text-neutral-950">إعادة للافتراضي</button>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <label class="flex items-center justify-between p-2 rounded-xl border border-neutral-200"><span>البانر العلوي</span><input id="col-header" type="color" value="#ffffff" class="w-7 h-7 rounded cursor-pointer" /></label>
                <label class="flex items-center justify-between p-2 rounded-xl border border-neutral-200"><span>البانر السفلي</span><input id="col-footer" type="color" value="#ffffff" class="w-7 h-7 rounded cursor-pointer" /></label>
                <label class="flex items-center justify-between p-2 rounded-xl border border-neutral-200"><span>لون الأزرار</span><input id="col-accent" type="color" value="#0a0a0a" class="w-7 h-7 rounded cursor-pointer" /></label>
                <label class="flex items-center justify-between p-2 rounded-xl border border-neutral-200"><span>الخلفية</span><input id="col-bg" type="color" value="#f8fafc" class="w-7 h-7 rounded cursor-pointer" /></label>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="block text-xs font-semibold mb-1">نمط الموقع</label><select id="ed-mode" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"><option value="light">نهاري فاتح</option><option value="dark">ليلي داكن</option></select></div>
              <div><label class="block text-xs font-semibold mb-1">اللغة والاتجاه</label><select id="ed-dir" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"><option value="rtl">العربية (RTL)</option><option value="ltr">الفرنسية (LTR)</option></select></div>
            </div>
            <div class="pt-2 space-y-2">
              <span class="block text-xs font-bold muted text-neutral-500">أقسام الصفحة</span>
              <div class="soft-box rounded-2xl border border-neutral-200 divide-y divide-neutral-200/70 overflow-hidden bg-white">
                <label class="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                  <span class="text-sm font-semibold">قسم المنتجات / الخدمات</span>
                  <span class="relative inline-flex items-center"><input id="sec-items" type="checkbox" class="sr-only peer" /><span class="w-11 h-6 bg-neutral-300 rounded-full peer-checked:bg-emerald-600 transition after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5"></span></span>
                </label>
                <label class="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                  <span class="text-sm font-semibold">قسم نبذة عنّا</span>
                  <span class="relative inline-flex items-center"><input id="sec-about" type="checkbox" class="sr-only peer" /><span class="w-11 h-6 bg-neutral-300 rounded-full peer-checked:bg-emerald-600 transition after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5"></span></span>
                </label>
                <label class="flex items-center justify-between px-4 py-3.5 cursor-pointer">
                  <span class="text-sm font-semibold">نموذج الطلب والحجز</span>
                  <span class="relative inline-flex items-center"><input id="sec-form" type="checkbox" class="sr-only peer" /><span class="w-11 h-6 bg-neutral-300 rounded-full peer-checked:bg-emerald-600 transition after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5"></span></span>
                </label>
              </div>
            </div>
            <div class="pt-2 space-y-2.5">
              <span class="block text-xs font-bold muted text-neutral-500">روابط التواصل والخريطة</span>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-300 inp bg-white"><svg class="w-4 h-4 shrink-0 muted text-neutral-500" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg><input id="soc-tt" type="text" dir="ltr" placeholder="TikTok URL" class="flex-1 text-xs bg-transparent focus:outline-none min-w-0" /></div>
                <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-300 inp bg-white"><svg class="w-4 h-4 shrink-0 muted text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg><input id="soc-ig" type="text" dir="ltr" placeholder="Instagram URL" class="flex-1 text-xs bg-transparent focus:outline-none min-w-0" /></div>
                <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-300 inp bg-white"><svg class="w-4 h-4 shrink-0 muted text-neutral-500" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg><input id="soc-fb" type="text" dir="ltr" placeholder="Facebook URL" class="flex-1 text-xs bg-transparent focus:outline-none min-w-0" /></div>
                <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-300 inp bg-white"><svg class="w-4 h-4 shrink-0 muted text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg><input id="soc-yt" type="text" dir="ltr" placeholder="YouTube URL" class="flex-1 text-xs bg-transparent focus:outline-none min-w-0" /></div>
                <div class="sm:col-span-2 flex items-center gap-2 px-3 py-2 rounded-xl border border-neutral-300 inp bg-white"><svg class="w-4 h-4 shrink-0 muted text-neutral-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><input id="soc-map" type="text" dir="ltr" placeholder="رابط خرائط جوجل (Google Maps)" class="flex-1 text-xs bg-transparent focus:outline-none min-w-0" /></div>
              </div>
            </div>
            <button id="btn-save-design" class="btn-primary w-full sm:w-auto sm:px-8 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-bold rounded-xl text-sm transition">حفظ التصميم</button>
          </div>

          <!-- Items -->
          <div id="dpanel-items" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between"><h3 class="font-bold text-base">المنتجات / الخدمات</h3><span id="items-limit-hint" class="text-xs muted text-neutral-500"></span></div>
            <form id="item-form" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl border border-neutral-200">
              <input id="it-id" type="hidden" />
              <input id="it-name" type="text" required placeholder="اسم المنتج أو الخدمة" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
              <input id="it-price" type="text" required placeholder="السعر (1,500 MRU)" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
              <input id="it-badge" type="text" placeholder="وسم اختياري" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
              <div class="flex gap-1.5">
                <input id="it-img" type="text" dir="ltr" placeholder="رابط صورة أو رفع" class="inp flex-1 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white min-w-0" />
                <label class="px-2.5 py-2 rounded-xl bg-neutral-950 text-white text-[11px] font-bold cursor-pointer whitespace-nowrap">رفع<input id="it-file" type="file" accept="image/*" class="hidden" /></label>
              </div>
              <input id="it-desc" type="text" required placeholder="وصف مختصر" class="inp sm:col-span-2 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
              <div class="sm:col-span-2 flex gap-2">
                <button type="submit" id="it-submit" class="bg-neutral-950 text-white font-bold px-5 py-2 rounded-xl text-xs">إضافة عنصر</button>
                <button type="button" id="it-cancel" class="hidden border border-neutral-300 px-4 py-2 rounded-xl text-xs font-bold">إلغاء</button>
              </div>
            </form>
            <div id="items-wrap" class="space-y-2.5"></div>
          </div>

          <!-- Custom Domain -->
          <div id="dpanel-domain" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 class="font-bold text-base">ربط دومين خارجي (Pro)</h3>
            <div class="p-3 rounded-xl bg-neutral-100 border border-neutral-200 text-xs">أضف سجل <code>CNAME</code> في DNS دومينك يشير إلى <strong dir="ltr">customers.${rootDomain}</strong></div>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="ed-custom-domain" type="text" dir="ltr" placeholder="shop.mybrand.com" class="inp flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-xl" />
              <button id="btn-save-domain" class="btn-primary w-full sm:w-auto sm:px-6 py-3 bg-neutral-950 text-white font-bold rounded-xl text-xs transition">تحقق وحفظ</button>
            </div>
          </div>

          <!-- Leads -->
          <div id="dpanel-leads" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-3">
            <div class="flex items-center justify-between"><h3 class="font-bold text-base">الطلبات</h3><button id="btn-export-csv" class="px-3 py-1.5 rounded-xl bg-neutral-950 text-white text-xs font-bold">تصدير CSV (Pro)</button></div>
            <div id="leads-wrap" class="space-y-2.5"></div>
          </div>

          <!-- Live Support Chat (WhatsApp-style) -->
          <div id="dpanel-support" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-neutral-200/60 pb-3">
              <div><h3 class="font-bold text-base">الدعم المباشر</h3><p class="text-xs muted text-neutral-500">تواصل مباشرة مع فريق التطوير</p></div>
              <button type="button" id="btn-refresh-chat" class="text-xs font-bold border border-neutral-300 px-3 py-1.5 rounded-xl">تحديث</button>
            </div>
            <div id="chat-messages" class="h-72 overflow-y-auto space-y-2.5 p-3 rounded-2xl bg-neutral-100/70 border border-neutral-200"></div>
            <form id="chat-form" class="flex gap-2">
              <input id="chat-input" type="text" required placeholder="اكتب رسالتك هنا..." class="inp flex-1 px-3.5 py-2.5 text-sm border border-neutral-300 rounded-xl bg-white" />
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-bold">إرسال</button>
            </form>
          </div>

          <!-- Affiliate Panel -->
          <div id="dpanel-affiliate" class="dpanel hidden glass border border-neutral-200/80 rounded-2xl p-5 shadow-sm space-y-5">
            <div>
              <h3 class="font-bold text-base">برنامج العمل بالعمولة</h3>
              <p id="aff-rate-hint" class="text-xs muted text-neutral-500 mt-0.5">شارك رابطك واربح عمولة عن كل مشترك Pro يسجل عبرك.</p>
            </div>
            <div class="p-3.5 rounded-2xl border border-neutral-200 soft-box bg-white flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input id="aff-link" type="text" readonly dir="ltr" class="inp flex-1 px-3 py-2 text-xs font-bold border border-neutral-300 rounded-xl bg-neutral-100" />
              <button type="button" id="btn-copy-aff" class="btn-primary px-4 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold shrink-0">نسخ الرابط</button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div class="glass border border-neutral-200 rounded-2xl p-3"><div class="text-[11px] muted text-neutral-500">المسجلون</div><div id="aff-refs" class="text-lg font-extrabold mt-0.5">0</div></div>
              <div class="glass border border-neutral-200 rounded-2xl p-3"><div class="text-[11px] muted text-neutral-500">ترقيات Pro</div><div id="aff-pros" class="text-lg font-extrabold mt-0.5">0</div></div>
              <div class="glass border border-neutral-200 rounded-2xl p-3"><div class="text-[11px] muted text-neutral-500">الرصيد المتاح</div><div id="aff-bal" class="text-lg font-extrabold text-emerald-600 mt-0.5">0 MRU</div></div>
              <div class="glass border border-neutral-200 rounded-2xl p-3"><div class="text-[11px] muted text-neutral-500">إجمالي الأرباح</div><div id="aff-tot" class="text-lg font-extrabold mt-0.5">0 MRU</div></div>
            </div>
            <form id="aff-payout-form" class="p-4 rounded-2xl border border-neutral-200 space-y-3">
              <div class="flex items-center justify-between"><span class="text-xs font-bold">طلب سحب الأرباح</span><span id="aff-min-lbl" class="text-[11px] muted text-neutral-500">الحد الأدنى: 200 MRU</span></div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input id="aff-amount" type="number" min="200" required placeholder="المبلغ (MRU)" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
                <input id="aff-phone" type="text" dir="ltr" required placeholder="رقم الهاتف (+222...)" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
                <select id="aff-method" class="inp px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white"><option value="بنكيلي (Bankily)">بنكيلي (Bankily)</option><option value="سداد (Sedad)">سداد (Sedad)</option><option value="مصرفي (Masrvi)">مصرفي (Masrvi)</option></select>
              </div>
              <button type="submit" class="btn-primary w-full sm:w-auto sm:px-6 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-bold">إرسال طلب السحب</button>
            </form>
            <div id="aff-payouts-list" class="space-y-2"></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Mobile Bottom Navigation (4 Core + More Sheet) -->
  <nav id="mobile-bottom-nav" class="hidden md:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-neutral-200/80 px-2 pb-1.5 pt-1">
    <div class="grid grid-cols-5 gap-1 text-[11px] font-bold text-center">
      <button data-dtab="content" class="dtab-mob relative py-1.5 flex flex-col items-center gap-1"><span class="mob-ind hidden absolute -top-1 w-6 h-0.5 rounded-full bg-neutral-950"></span><svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span>المحتوى</span></button>
      <button data-dtab="items" class="dtab-mob relative py-1.5 flex flex-col items-center gap-1"><span class="mob-ind hidden absolute -top-1 w-6 h-0.5 rounded-full bg-neutral-950"></span><svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg><span>المنتجات</span></button>
      <button data-dtab="leads" class="dtab-mob relative py-1.5 flex flex-col items-center gap-1"><span class="mob-ind hidden absolute -top-1 w-6 h-0.5 rounded-full bg-neutral-950"></span><svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span>الطلبات</span></button>
      <button data-dtab="design" class="dtab-mob relative py-1.5 flex flex-col items-center gap-1"><span class="mob-ind hidden absolute -top-1 w-6 h-0.5 rounded-full bg-neutral-950"></span><svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span>التصميم</span></button>
      <button id="btn-mob-more" type="button" class="dtab-mob relative py-1.5 flex flex-col items-center gap-1"><span class="mob-ind hidden absolute -top-1 w-6 h-0.5 rounded-full bg-neutral-950"></span><svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg><span>المزيد</span></button>
    </div>
  </nav>

  <!-- Mobile More Bottom Sheet -->
  <div id="more-sheet" class="hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs items-end justify-center md:hidden">
    <div id="more-sheet-card" class="card bg-white w-full rounded-t-3xl p-5 pb-7 space-y-3 shadow-2xl border-t border-neutral-200">
      <div class="w-10 h-1 bg-neutral-300 rounded-full mx-auto mb-2"></div>
      <div class="flex items-center justify-between pb-2 border-b border-neutral-200">
        <span class="font-bold text-sm">خيارات إضافية</span>
        <button id="btn-close-more" type="button" class="text-xs font-bold muted text-neutral-500 px-2 py-1">إغلاق</button>
      </div>
      <div class="grid grid-cols-2 gap-2.5 text-xs font-bold">
        <button data-dtab="domain" class="more-dtab flex items-center gap-2.5 p-3.5 rounded-2xl border border-neutral-200 text-right"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/></svg><span>الدومين الخارجي</span></button>
        <button data-dtab="support" class="more-dtab flex items-center gap-2.5 p-3.5 rounded-2xl border border-neutral-200 text-right"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>الدعم المباشر</span></button>
        <button data-dtab="affiliate" class="more-dtab col-span-2 flex items-center gap-2.5 p-3.5 rounded-2xl border border-neutral-200 text-right"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg><span>الأرباح والعمولات (10%)</span></button>
        <a href="/pricing" class="flex items-center gap-2.5 p-3.5 rounded-2xl border border-neutral-200 text-right"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg><span>الأسعار والباقات</span></a>
        <a href="/blog" class="flex items-center gap-2.5 p-3.5 rounded-2xl border border-neutral-200 text-right"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span>المدونة</span></a>
      </div>
    </div>
  </div>

  <!-- Create Site Modal -->
  <div id="create-modal" class="fixed inset-0 z-50 bg-black/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between"><h3 class="font-bold text-base">إنشاء موقع جديد</h3><button id="btn-close-create" class="font-bold text-sm">✕</button></div>
      <form id="new-site-form" class="space-y-3">
        <div class="flex items-stretch rounded-xl border border-neutral-300 overflow-hidden" dir="ltr">
          <input id="ns-sub" type="text" required pattern="[a-z0-9-]{3,32}" placeholder="myshop" class="inp flex-1 px-3 py-2.5 text-sm focus:outline-none min-w-0" />
          <span class="bg-neutral-100 text-neutral-600 px-3 py-2.5 text-xs font-semibold border-l border-neutral-300 flex items-center">.${rootDomain}</span>
        </div>
        <textarea id="ns-prompt" rows="3" required placeholder="اوصف مشروعك للذكاء الاصطناعي (مثال: متجر عطور نسائية في نواكشوط بتوصيل سريع)..." class="inp w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-xl"></textarea>
        <input id="ns-title" type="text" placeholder="اسم المشروع (اختياري — يقترحه AI)" class="inp w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-xl" />
        <button type="submit" id="ns-submit" class="btn-primary w-full bg-neutral-950 text-white font-bold py-3 rounded-xl text-sm">إنشاء الموقع بالذكاء الاصطناعي</button>
      </form>
    </div>
  </div>

  <!-- Upgrade Pro Modal -->
  <div id="upgrade-modal" class="fixed inset-0 z-50 bg-black/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between"><h3 class="font-bold text-base">الترقية إلى باقة Pro</h3><button id="btn-close-upgrade" class="font-bold text-sm">✕</button></div>
      <div class="p-3.5 rounded-xl bg-neutral-100 border border-neutral-200 text-xs space-y-1">
        <div>السعر: <strong id="up-price-lbl">500 MRU / شهر</strong></div>
        <div>حوّل عبر بنكيلي / سداد / مصرفي إلى: <strong dir="ltr" id="up-phone-lbl">+22237239866</strong></div>
      </div>
      <form id="upgrade-form" class="space-y-3">
        <input id="up-phone" type="text" required dir="ltr" placeholder="رقم هاتفك (+222...)" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" />
        <select id="up-method" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"><option value="بنكيلي (Bankily)">بنكيلي (Bankily)</option><option value="سداد (Sedad)">سداد (Sedad)</option><option value="مصرفي (Masrvi)">مصرفي (Masrvi)</option></select>
        <input id="up-ref" type="text" required placeholder="رقم العملية / الإيصال" class="inp w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl" />
        <button type="submit" class="w-full bg-neutral-950 text-white font-bold py-2.5 rounded-xl text-sm">إرسال طلب الترقية</button>
      </form>
    </div>
  </div>

  <!-- QR Modal -->
  <div id="qr-modal" class="fixed inset-0 z-50 bg-black/50 hidden items-center justify-center p-4">
    <div class="card bg-white rounded-2xl max-w-xs w-full p-6 shadow-xl text-center space-y-3">
      <div class="flex items-center justify-between"><h3 class="font-bold text-sm">رمز QR</h3><button id="btn-close-qr" class="font-bold text-sm">✕</button></div>
      <img id="qr-img" src="" alt="QR Code" class="mx-auto w-48 h-48 rounded-xl border border-neutral-200" />
      <p id="qr-url-lbl" class="text-xs font-bold" dir="ltr"></p>
    </div>
  </div>

  <!-- Cookies Banner -->
  <div id="cookie-banner" class="hidden fixed bottom-16 md:bottom-4 left-4 right-4 max-w-lg mx-auto z-40 glass border border-neutral-300 rounded-2xl p-4 shadow-lg flex items-center justify-between gap-3 text-xs">
    <span>نستخدم ملفات الارتباط (Cookies) لحفظ جلسة دخولك بأمان. <a href="/privacy" class="underline font-bold">التفاصيل</a></span>
    <button id="btn-accept-cookies" class="px-4 py-2 rounded-xl bg-neutral-950 text-white font-bold shrink-0">موافق</button>
  </div>

  <div id="toast" class="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-neutral-950 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xl hidden whitespace-nowrap"></div>

  ${renderPlatformFooter(socialsRaw, rootDomain)}

  <script>
    const ROOT = '${rootDomain}';
    const SVG_MOON = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    const SVG_SUN = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>';
    const COLORS = [
      { id: 'emerald', name: 'زمردي', hex: '#047857', pro: false },
      { id: 'slate', name: 'أسود', hex: '#0f172a', pro: false },
      { id: 'indigo', name: 'نيلي (Pro)', hex: '#4338ca', pro: true },
      { id: 'amber', name: 'ذهبي (Pro)', hex: '#b45309', pro: true },
      { id: 'rose', name: 'ياقوتي (Pro)', hex: '#be123c', pro: true },
      { id: 'cyan', name: 'سماوي (Pro)', hex: '#0e7490', pro: true }
    ];
    try {
      const refParam = new URLSearchParams(location.search).get('ref');
      if (refParam) localStorage.setItem('elkafi_ref', refParam.trim().toUpperCase());
    } catch {}
    let token = '', sites = [], currentSiteId = '', activeDtab = 'content', authMode = 'login', isAdmin = false, selectedColor = 'emerald', creatorLinks = [], customColorsUsed = false;
    let limits = { free_max_sites: 2, free_max_items: 6, free_max_ai: 3, pro_price_mru: '500 MRU / شهر', payment_phone: '+22237239866', global_banner: '' };
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}
    try { if (!localStorage.getItem('elkafi_cookies_ok')) document.getElementById('cookie-banner').classList.remove('hidden'); } catch {}
    document.getElementById('btn-accept-cookies').onclick = () => {
      document.getElementById('cookie-banner').classList.add('hidden');
      try { localStorage.setItem('elkafi_cookies_ok', '1'); } catch {}
    };

    function applyUiMode(dark) {
      document.body.classList.toggle('dark-ui', dark);
      document.getElementById('btn-ui-mode').innerHTML = dark ? SVG_SUN : SVG_MOON;
    }
    try { applyUiMode(localStorage.getItem('elkafi_ui') === 'dark'); } catch { applyUiMode(false); }
    document.getElementById('btn-ui-mode').onclick = () => {
      const dark = !document.body.classList.contains('dark-ui');
      applyUiMode(dark);
      try { localStorage.setItem('elkafi_ui', dark ? 'dark' : 'light'); } catch {}
    };

    function toast(msg, type = 'ok') {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.className = 'fixed top-16 left-1/2 -translate-x-1/2 z-50 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xl whitespace-nowrap ' + (type === 'err' ? 'bg-rose-700' : 'bg-emerald-700');
      el.classList.remove('hidden');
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
      } catch { return dataUrl; }
    }
    document.getElementById('logo-file').onchange = async (e) => { if (e.target.files?.[0]) { toast('جارٍ رفع الشعار...'); document.getElementById('ed-logo').value = await uploadImageToR2(e.target.files[0]); toast('تم رفع الشعار'); } };
    document.getElementById('it-file').onchange = async (e) => { if (e.target.files?.[0]) { toast('جارٍ رفع الصورة...'); document.getElementById('it-img').value = await uploadImageToR2(e.target.files[0]); toast('تم رفع الصورة'); } };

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
      document.getElementById('mode-login').className = mode === 'login' ? 'flex-1 py-2 rounded-lg bg-neutral-950 text-white' : 'flex-1 py-2 rounded-lg text-neutral-600';
      document.getElementById('mode-register').className = mode === 'register' ? 'flex-1 py-2 rounded-lg bg-neutral-950 text-white' : 'flex-1 py-2 rounded-lg text-neutral-600';
    }
    document.getElementById('mode-login').onclick = () => setAuthMode('login');
    document.getElementById('mode-register').onclick = () => setAuthMode('register');

    function closeMoreSheet() {
      const sh = document.getElementById('more-sheet');
      if (sh) { sh.classList.add('hidden'); sh.classList.remove('flex'); }
    }
    function switchDtab(tab) {
      activeDtab = tab;
      closeMoreSheet();
      document.querySelectorAll('.dpanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('dpanel-' + tab).classList.remove('hidden');
      document.querySelectorAll('.dtab').forEach(b => {
        const on = b.dataset.dtab === tab;
        b.className = 'dtab flex items-center ' + (b.dataset.dtab === 'leads' ? 'justify-between ' : 'gap-2.5 ') + 'px-3.5 py-2.5 rounded-xl text-xs font-bold text-right transition ' + (on ? 'dtab-on bg-neutral-950 text-white' : 'text-neutral-600 hover:bg-neutral-100');
      });
      const isMoreTab = (tab === 'domain' || tab === 'support' || tab === 'affiliate');
      document.querySelectorAll('.dtab-mob').forEach(b => {
        const on = b.id === 'btn-mob-more' ? isMoreTab : (b.dataset.dtab === tab);
        b.className = 'dtab-mob relative py-1.5 flex flex-col items-center gap-1 transition ' + (on ? 'dtab-mob-on text-neutral-950' : 'text-neutral-500');
        const ind = b.querySelector('.mob-ind');
        if (ind) ind.classList.toggle('hidden', !on);
      });
      if (tab === 'support') loadChat();
      if (tab === 'affiliate') loadAffiliate();
    }
    document.querySelectorAll('.dtab, .dtab-mob[data-dtab], .more-dtab').forEach(b => b.onclick = () => switchDtab(b.dataset.dtab));
    document.getElementById('btn-mob-more').onclick = () => {
      const sh = document.getElementById('more-sheet');
      sh.classList.remove('hidden'); sh.classList.add('flex');
    };
    document.getElementById('btn-close-more').onclick = closeMoreSheet;
    document.getElementById('more-sheet').onclick = (e) => { if (e.target.id === 'more-sheet') closeMoreSheet(); };

    document.getElementById('auth-form').onsubmit = async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('auth-err'); errEl.classList.add('hidden');
      try {
        const path = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        let refCode = ''; try { refCode = localStorage.getItem('elkafi_ref') || ''; } catch {}
        const res = await api(path, { method: 'POST', body: JSON.stringify({ email: document.getElementById('auth-email').value.trim(), password: document.getElementById('auth-pass').value, name: document.getElementById('auth-name').value.trim(), ref: refCode }) });
        token = res.token;
        try { localStorage.setItem('elkafi_token', token); } catch {}
        await loadDashboard();
      } catch (err) { errEl.textContent = err.message; errEl.classList.remove('hidden'); }
    };

    async function loadNotifications() {
      if (!token) return;
      try {
        const data = await api('/api/notifications');
        const list = data.notifications || [];
        const unread = list.filter(n => !n.is_read).length;
        const badge = document.getElementById('notif-badge');
        badge.textContent = unread;
        badge.classList.toggle('hidden', unread === 0);
        document.getElementById('notif-list').innerHTML = list.map(n =>
          '<div class="p-2.5 rounded-xl border border-neutral-200 ' + (n.is_read ? 'opacity-70' : 'bg-neutral-50') + '"><div class="font-bold">' + n.title + '</div><div class="text-neutral-600 mt-0.5">' + n.body + '</div></div>'
        ).join('') || '<div class="text-neutral-400 text-center py-4">لا توجد إشعارات</div>';
      } catch {}
    }
    document.getElementById('btn-notif').onclick = () => {
      document.getElementById('notif-drop').classList.toggle('hidden');
    };
    document.getElementById('btn-read-notifs').onclick = async () => {
      await api('/api/notifications/read', { method: 'POST' });
      loadNotifications();
    };

    async function loadChat() {
      if (!token) return;
      try {
        const data = await api('/api/support');
        const box = document.getElementById('chat-messages');
        box.innerHTML = (data.messages || []).map(m => {
          const isUser = m.sender === 'user';
          return '<div class="flex ' + (isUser ? 'justify-start' : 'justify-end') + '"><div class="max-w-[80%] px-3.5 py-2 rounded-2xl text-xs ' + (isUser ? 'bg-neutral-950 text-white' : 'bg-white border border-neutral-200 text-neutral-900') + '"><div>' + m.message + '</div><div class="text-[9px] opacity-60 mt-1">' + m.created_at.slice(11, 16) + '</div></div></div>';
        }).join('') || '<div class="text-xs text-neutral-400 text-center py-10">ابدأ محادثة مع فريق الدعم الآن</div>';
        box.scrollTop = box.scrollHeight;
      } catch {}
    }
    document.getElementById('btn-refresh-chat').onclick = loadChat;
    document.getElementById('chat-form').onsubmit = async (e) => {
      e.preventDefault();
      const inp = document.getElementById('chat-input');
      const msg = inp.value.trim();
      if (!msg) return;
      await api('/api/support', { method: 'POST', body: JSON.stringify({ message: msg }) });
      inp.value = '';
      loadChat();
    };

    async function loadDashboard() {
      if (!token) {
        document.getElementById('view-public').classList.remove('hidden');
        document.getElementById('view-dash').classList.add('hidden');
        document.getElementById('notif-wrap').classList.add('hidden');
        document.getElementById('mobile-bottom-nav').classList.add('hidden');
        document.getElementById('platform-footer')?.classList.remove('hidden');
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
        document.getElementById('notif-wrap').classList.remove('hidden');
        document.getElementById('mobile-bottom-nav').classList.remove('hidden');
        document.getElementById('platform-footer')?.classList.add('hidden');
        document.getElementById('auth-nav').innerHTML =
          (isAdmin ? '<a href="/admin" class="text-xs font-bold bg-neutral-950 text-white px-3 py-1.5 rounded-xl">الإدارة</a>' : '') +
          '<button id="btn-logout" class="text-xs font-bold text-rose-600 px-2.5 py-1.5 rounded-xl">خروج</button>';
        document.getElementById('btn-logout').onclick = () => { token = ''; try { localStorage.removeItem('elkafi_token'); } catch {} loadDashboard(); };
        loadNotifications();
        renderSites();
      } catch {
        token = ''; try { localStorage.removeItem('elkafi_token'); } catch {} loadDashboard();
      }
    }

    function renderSwatches(isPro) {
      document.getElementById('color-swatches').innerHTML = COLORS.map(c => {
        const locked = c.pro && !isPro;
        return '<button type="button" onclick="pickColor(\\'' + c.id + '\\',' + locked + ')" class="flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold ' + (selectedColor === c.id ? 'border-neutral-950 ring-2 ring-neutral-300' : 'border-neutral-300') + (locked ? ' opacity-60' : '') + '">' +
        '<span class="w-4 h-4 rounded-full border border-neutral-400/60" style="background:' + c.hex + '"></span><span>' + c.name + '</span></button>';
      }).join('');
    }
    window.pickColor = (id, locked) => {
      if (locked) { toast('هذا اللون متاح في باقة Pro فقط', 'err'); return; }
      selectedColor = id;
      const s = sites.find(x => x.id === currentSiteId);
      renderSwatches(s?.plan === 'pro');
    };

    ['col-header', 'col-footer', 'col-accent', 'col-bg'].forEach(id => {
      document.getElementById(id).oninput = () => { customColorsUsed = true; };
    });
    document.getElementById('btn-reset-colors').onclick = () => {
      customColorsUsed = false;
      document.getElementById('col-header').value = '#ffffff';
      document.getElementById('col-footer').value = '#ffffff';
      document.getElementById('col-accent').value = '#0a0a0a';
      document.getElementById('col-bg').value = '#f8fafc';
      toast('تمت إعادة الألوان للافتراضي');
    };

    function renderSites() {
      document.getElementById('btn-open-create').classList.toggle('hidden', !isAdmin && sites.length >= 1);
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
      link.href = liveUrl; link.textContent = site.subdomain + '.' + ROOT;
      document.getElementById('btn-copy-link').onclick = () => { navigator.clipboard?.writeText(liveUrl); toast('تم نسخ الرابط'); };
      document.getElementById('btn-qr').onclick = () => {
        document.getElementById('qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(liveUrl);
        document.getElementById('qr-url-lbl').textContent = liveUrl;
        document.getElementById('qr-modal').classList.remove('hidden'); document.getElementById('qr-modal').classList.add('flex');
      };
      document.getElementById('btn-open-upgrade').classList.toggle('hidden', isPro);

      document.getElementById('stat-views').textContent = site.views_count || 0;
      document.getElementById('stat-plan').textContent = isPro ? 'Pro' : 'Free';
      document.getElementById('stat-ai').textContent = isPro ? 'غير محدود' : ((site.ai_uses || 0) + ' / ' + limits.free_max_ai);
      document.getElementById('ai-quota-hint').textContent = isPro ? 'مفتوح لباقة Pro' : ('المتبقي: ' + Math.max(0, Number(limits.free_max_ai) - (site.ai_uses || 0)));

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
      customColorsUsed = !!(th.headerColor || th.footerColor || th.accentColor || th.bgColor);
      document.getElementById('col-header').value = th.headerColor || '#ffffff';
      document.getElementById('col-footer').value = th.footerColor || '#ffffff';
      document.getElementById('col-accent').value = th.accentColor || '#0a0a0a';
      document.getElementById('col-bg').value = th.bgColor || '#f8fafc';
      ['col-header', 'col-footer', 'col-accent', 'col-bg'].forEach(id => { document.getElementById(id).disabled = !isPro; });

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
      document.getElementById('items-limit-hint').textContent = isPro ? 'غير محدود' : ('الحد: ' + limits.free_max_items);

      document.getElementById('items-wrap').innerHTML = window.__itemsCache.map(it =>
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-neutral-200 text-xs">' +
          '<div><strong>' + it.name + '</strong> <span class="font-bold">(' + it.price + ')</span><div class="muted text-neutral-500 mt-0.5">' + it.description + '</div></div>' +
          '<div class="flex gap-2"><button onclick="editItem(\\'' + it.id + '\\')" class="font-bold">تعديل</button><button onclick="delItem(\\'' + it.id + '\\')" class="text-rose-600 font-bold">حذف</button></div>' +
        '</div>'
      ).join('') || '<div class="text-xs muted text-neutral-400">لا توجد عناصر بعد</div>';

      document.getElementById('leads-count').textContent = window.__leadsCache.length;
      document.getElementById('leads-wrap').innerHTML = window.__leadsCache.map(ld =>
        '<div class="p-3 rounded-xl border border-neutral-200 text-xs flex flex-wrap items-center justify-between gap-2">' +
          '<div><strong>' + ld.customer_name + '</strong> — <span dir="ltr">' + ld.customer_phone + '</span><p class="muted text-neutral-600 mt-1 whitespace-pre-line">' + ld.message + '</p></div>' +
          '<select onchange="setLeadStatus(\\'' + ld.id + '\\', this.value)" class="inp px-2 py-1 rounded-lg border border-neutral-300 bg-white font-bold">' +
            '<option ' + (ld.status === 'جديد' ? 'selected' : '') + '>جديد</option>' +
            '<option ' + (ld.status === 'تم التواصل' ? 'selected' : '') + '>تم التواصل</option>' +
            '<option ' + (ld.status === 'مكتمل' ? 'selected' : '') + '>مكتمل</option>' +
          '</select>' +
        '</div>'
      ).join('') || '<div class="text-xs muted text-neutral-400">لا توجد طلبات واردة بعد</div>';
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
      if (site?.plan !== 'pro') { toast('تصدير CSV متاح في باقة Pro فقط', 'err'); return; }
      const rows = [['الاسم', 'الهاتف', 'الرسالة', 'الحالة', 'التاريخ'], ...(window.__leadsCache || []).map(l => [l.customer_name, l.customer_phone, l.message.replace(/\\n/g, ' '), l.status, l.created_at])];
      const csv = '\\uFEFF' + rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      a.download = site.subdomain + '-leads.csv'; a.click();
    };

    async function saveSitePayload(includeDomain = false) {
      try {
        const themeObj = { color: selectedColor, mode: document.getElementById('ed-mode').value, dir: document.getElementById('ed-dir').value };
        if (customColorsUsed) {
          themeObj.headerColor = document.getElementById('col-header').value;
          themeObj.footerColor = document.getElementById('col-footer').value;
          themeObj.accentColor = document.getElementById('col-accent').value;
          themeObj.bgColor = document.getElementById('col-bg').value;
        }
        const payload = {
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
          theme_json: JSON.stringify(themeObj),
          sections_json: JSON.stringify({ items: document.getElementById('sec-items').checked, about: document.getElementById('sec-about').checked, form: document.getElementById('sec-form').checked }),
          social_json: JSON.stringify({ tiktok: document.getElementById('soc-tt').value.trim(), youtube: document.getElementById('soc-yt').value.trim(), facebook: document.getElementById('soc-fb').value.trim(), instagram: document.getElementById('soc-ig').value.trim(), maps: document.getElementById('soc-map').value.trim() })
        };
        if (includeDomain) payload.custom_domain = document.getElementById('ed-custom-domain').value.trim().toLowerCase();
        const updated = await api('/api/sites/' + currentSiteId, { method: 'PUT', body: JSON.stringify(payload) });
        sites = sites.map(s => s.id === currentSiteId ? updated.site : s);
        renderSites(); toast('تم الحفظ بنجاح');
      } catch (err) { toast(err.message, 'err'); }
    }
    document.getElementById('btn-save-content').onclick = () => saveSitePayload(false);
    document.getElementById('btn-save-design').onclick = () => saveSitePayload(false);
    document.getElementById('btn-save-domain').onclick = () => saveSitePayload(true);

    document.getElementById('btn-ai-fill').onclick = async () => {
      const btn = document.getElementById('btn-ai-fill'); btn.disabled = true;
      try {
        const userPrompt = (document.getElementById('ai-custom-prompt')?.value || '').trim();
        const res = await api('/api/ai/generate-site', { method: 'POST', body: JSON.stringify({ siteId: currentSiteId, userPrompt }) });
        sites = sites.map(s => s.id === currentSiteId ? res.site : s); toast('تم التوليد بنجاح'); loadSiteDetails();
      } catch (err) { toast(err.message, 'err'); } finally { btn.disabled = false; }
    };

    document.getElementById('btn-ai-translate').onclick = async () => {
      const btn = document.getElementById('btn-ai-translate');
      const targetLang = document.getElementById('ed-dir').value === 'rtl' ? 'fr' : 'ar';
      btn.disabled = true;
      try {
        const res = await api('/api/ai/translate-site', { method: 'POST', body: JSON.stringify({ siteId: currentSiteId, targetLang }) });
        sites = sites.map(s => s.id === currentSiteId ? res.site : s); toast('تمت الترجمة بنجاح'); loadSiteDetails();
      } catch (err) { toast(err.message, 'err'); } finally { btn.disabled = false; }
    };

    document.getElementById('item-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('it-id').value;
        const payload = { name: document.getElementById('it-name').value.trim(), price: document.getElementById('it-price').value.trim(), badge: document.getElementById('it-badge').value.trim(), image_url: document.getElementById('it-img').value.trim(), description: document.getElementById('it-desc').value.trim() };
        if (id) await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'PUT', body: JSON.stringify(payload) });
        else await api('/api/sites/' + currentSiteId + '/items', { method: 'POST', body: JSON.stringify(payload) });
        toast(id ? 'تم التعديل' : 'تمت الإضافة'); document.getElementById('it-cancel').click(); loadSiteDetails();
      } catch (err) { toast(err.message, 'err'); }
    };

    document.getElementById('btn-open-create').onclick = () => { document.getElementById('create-modal').classList.remove('hidden'); document.getElementById('create-modal').classList.add('flex'); };
    document.getElementById('btn-close-create').onclick = () => { document.getElementById('create-modal').classList.add('hidden'); document.getElementById('create-modal').classList.remove('flex'); };
    document.getElementById('new-site-form').onsubmit = async (e) => {
      e.preventDefault();
      const btn = document.getElementById('ns-submit');
      btn.disabled = true; btn.textContent = 'جارٍ الإنشاء بالذكاء الاصطناعي...';
      try {
        const res = await api('/api/sites', { method: 'POST', body: JSON.stringify({ subdomain: document.getElementById('ns-sub').value.trim().toLowerCase(), title: document.getElementById('ns-title').value.trim(), description: document.getElementById('ns-prompt').value.trim() }) });
        sites.unshift(res.site); currentSiteId = res.site.id; e.target.reset();
        document.getElementById('btn-close-create').click(); renderSites(); toast('تم إنشاء الموقع بنجاح');
      } catch (err) { toast(err.message, 'err'); } finally { btn.disabled = false; btn.textContent = 'إنشاء الموقع بالذكاء الاصطناعي'; }
    };

    async function loadAffiliate() {
      try {
        const d = await api('/api/affiliate');
        document.getElementById('aff-link').value = d.referral_link || '';
        document.getElementById('aff-refs').textContent = d.total_referrals || 0;
        document.getElementById('aff-pros').textContent = d.pro_referrals || 0;
        document.getElementById('aff-bal').textContent = (d.balance_mru || 0) + ' MRU';
        document.getElementById('aff-tot').textContent = (d.total_earned || 0) + ' MRU';
        document.getElementById('aff-rate-hint').textContent = 'شارك رابطك واربح عمولة ' + (d.rate_pct || 10) + '% عن كل مشترك Pro يسجل عبرك.';
        document.getElementById('aff-min-lbl').textContent = 'الحد الأدنى: ' + (d.min_payout || 200) + ' MRU';
        document.getElementById('aff-amount').min = d.min_payout || 200;
        document.getElementById('aff-payouts-list').innerHTML = (d.payouts || []).map(p =>
          '<div class="p-3 rounded-xl border border-neutral-200 flex items-center justify-between text-xs"><div><strong>' + p.amount_mru + ' MRU</strong> • ' + p.payment_method + ' (<span dir="ltr">' + p.phone + '</span>)</div><span class="px-2 py-0.5 rounded-lg font-bold ' + (p.status === 'paid' ? 'bg-emerald-100 text-emerald-800' : p.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-neutral-100') + '">' + p.status + '</span></div>'
        ).join('') || '<div class="text-xs muted text-neutral-500">لا توجد طلبات سحب بعد.</div>';
      } catch {}
    }
    document.getElementById('btn-copy-aff').onclick = () => {
      const v = document.getElementById('aff-link').value;
      if (v) { navigator.clipboard?.writeText(v); toast('تم نسخ رابط العمولة'); }
    };
    document.getElementById('aff-payout-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/affiliate/payout', { method: 'POST', body: JSON.stringify({ amount_mru: Number(document.getElementById('aff-amount').value), phone: document.getElementById('aff-phone').value.trim(), payment_method: document.getElementById('aff-method').value }) });
        e.target.reset(); toast('تم إرسال طلب السحب بنجاح'); loadAffiliate();
      } catch (err) { toast(err.message, 'err'); }
    };

    document.getElementById('btn-open-upgrade').onclick = () => { document.getElementById('upgrade-modal').classList.remove('hidden'); document.getElementById('upgrade-modal').classList.add('flex'); };
    document.getElementById('btn-close-upgrade').onclick = () => { document.getElementById('upgrade-modal').classList.add('hidden'); document.getElementById('upgrade-modal').classList.remove('flex'); };
    document.getElementById('btn-close-qr').onclick = () => { document.getElementById('qr-modal').classList.add('hidden'); document.getElementById('qr-modal').classList.remove('flex'); };

    document.getElementById('upgrade-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/upgrades', { method: 'POST', body: JSON.stringify({ site_id: currentSiteId, phone: document.getElementById('up-phone').value.trim(), payment_method: document.getElementById('up-method').value, transaction_ref: document.getElementById('up-ref').value.trim() }) });
        e.target.reset(); document.getElementById('btn-close-upgrade').click(); toast('تم إرسال طلب الترقية');
      } catch (err) { toast(err.message, 'err'); }
    };

    function renderCreatorLinks() {
      const wrap = document.getElementById('creator-links-wrap');
      if (!wrap) return;
      wrap.innerHTML = creatorLinks.map((l, idx) =>
        '<div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">' +
          '<input type="text" value="' + (l.label || '').replace(/"/g, '&quot;') + '" oninput="creatorLinks[' + idx + '].label=this.value" placeholder="عنوان الزر" class="inp sm:col-span-5 px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg" />' +
          '<input type="text" dir="ltr" value="' + (l.url || '').replace(/"/g, '&quot;') + '" oninput="creatorLinks[' + idx + '].url=this.value" placeholder="https://..." class="inp sm:col-span-6 px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg" />' +
          '<button type="button" onclick="creatorLinks.splice(' + idx + ',1);renderCreatorLinks()" class="text-rose-600 text-xs font-bold">حذف</button>' +
        '</div>'
      ).join('') || '<div class="text-[11px] muted text-neutral-400">لا توجد روابط مضافة بعد</div>';
    }
    document.getElementById('btn-add-link').onclick = () => { creatorLinks.push({ label: '', url: '' }); renderCreatorLinks(); };
    document.getElementById('btn-test-tg').onclick = async () => {
      try {
        await saveSitePayload();
        await api('/api/sites/' + currentSiteId + '/test-telegram', { method: 'POST' });
        toast('تم إرسال رسالة الاختبار إلى تيليجرام');
      } catch (err) { toast(err.message, 'err'); }
    };

    loadDashboard();
  </script>
</body>
</html>`;
}
