export function renderAdminHtml(rootDomain: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الإدارة — الكافي (${rootDomain})</title>
  <link rel="icon" type="image/png" href="/favicon.png" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    body{font-family:'Cairo',system-ui,sans-serif;}
    .glass{background:rgba(255,255,255,0.84);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);}
    .dark-ui{background:#09090b!important;color:#fafafa!important;}
    .dark-ui .glass{background:rgba(24,24,27,0.88)!important;border-color:#27272a!important;color:#fafafa!important;}
    .dark-ui .bg-white,.dark-ui .bg-neutral-100,.dark-ui #admin-chat-box{background:#18181b!important;color:#fafafa!important;}
    .dark-ui input,.dark-ui select,.dark-ui textarea{background:#09090b!important;border-color:#3f3f46!important;color:#fafafa!important;}
    .dark-ui .border-neutral-200,.dark-ui .border-neutral-300{border-color:#27272a!important;}
    .dark-ui .text-neutral-500,.dark-ui .text-neutral-600{color:#a1a1aa!important;}
    .dark-ui .brand-logo-wrap{background:rgba(255,255,255,0.95);border-radius:0.75rem;padding:2px 8px;}
  </style>
</head>
<body class="bg-neutral-50 text-neutral-950 min-h-screen overflow-x-hidden">
  <header class="glass border-b border-neutral-200 sticky top-0 z-20">
    <div class="px-4 py-3 flex items-center justify-between max-w-6xl mx-auto">
      <a href="/" class="brand-logo-wrap inline-flex items-center"><img src="/logo.png" alt="الكافي" class="h-9 w-auto object-contain" /></a>
      <a href="/" class="text-xs font-bold bg-neutral-950 text-white px-4 py-2 rounded-xl">العودة للمنصة</a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <div id="admin-err" class="hidden bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-sm font-semibold flex flex-wrap items-center justify-between gap-2"><span id="admin-err-txt"></span><a href="/login" class="px-3.5 py-1.5 rounded-xl bg-neutral-950 text-white text-xs font-bold">تسجيل الدخول</a></div>
    <div id="admin-stats" class="grid grid-cols-2 sm:grid-cols-6 gap-3"></div>

    <div class="flex gap-1.5 overflow-x-auto glass p-1.5 rounded-2xl border border-neutral-200 shadow-sm">
      <button data-atab="upgrades" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap bg-neutral-950 text-white">طلبات الترقية</button>
      <button data-atab="payouts" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">العمولات والسحوبات</button>
      <button data-atab="support" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">الدعم والمحادثات</button>
      <button data-atab="notifs" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">الإشعارات</button>
      <button data-atab="sites" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">المواقع</button>
      <button data-atab="users" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">المستخدمون</button>
      <button data-atab="lessons" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">الدروس الإسلامية</button>
      <button data-atab="blog" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">المدونة وSEO</button>
      <button data-atab="settings" class="atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap text-neutral-600">الإعدادات</button>
    </div>

    <section id="apanel-upgrades" class="apanel glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">طلبات الترقية إلى باقة Pro</h2>
      <div id="admin-upgrades" class="space-y-3"></div>
    </section>

    <section id="apanel-payouts" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">طلبات سحب أرباح العمولة</h2>
      <div id="admin-payouts" class="space-y-3"></div>
    </section>

    <section id="apanel-support" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4">
      <div class="md:col-span-4 space-y-2 border-b md:border-b-0 md:border-l border-neutral-200 pb-4 md:pb-0 md:pl-4">
        <h2 class="font-bold text-sm">المحادثات</h2>
        <div id="admin-threads" class="space-y-1.5 max-h-80 overflow-y-auto"></div>
      </div>
      <div class="md:col-span-8 flex flex-col justify-between space-y-3">
        <div id="admin-chat-header" class="text-xs font-bold text-neutral-500">اختر محادثة للرد</div>
        <div id="admin-chat-box" class="h-64 overflow-y-auto space-y-2 p-3 rounded-2xl bg-neutral-100/80 border border-neutral-200"></div>
        <form id="admin-chat-form" class="flex gap-2">
          <input id="admin-chat-in" type="text" required placeholder="اكتب ردك للمستخدم..." class="flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" />
          <button type="submit" class="px-5 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold">إرسال</button>
        </form>
      </div>
    </section>

    <section id="apanel-notifs" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">إرسال إشعار للمستخدمين</h2>
      <form id="notif-form" class="space-y-3 max-w-lg">
        <select id="nf-target" class="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white font-bold">
          <option value="all">إرسال لجميع المستخدمين</option>
        </select>
        <input id="nf-title" type="text" required placeholder="عنوان الإشعار" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" />
        <textarea id="nf-body" rows="3" required placeholder="نص الإشعار..." class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white"></textarea>
        <button type="submit" class="bg-neutral-950 text-white font-bold px-6 py-2.5 rounded-xl text-xs">إرسال الإشعار</button>
      </form>
    </section>

    <section id="apanel-sites" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-bold text-base">المواقع المسجلة</h2>
        <div class="flex gap-2 flex-1 max-w-md">
          <input id="site-search" type="text" placeholder="بحث..." class="flex-1 px-3 py-1.5 text-xs border border-neutral-300 rounded-xl bg-white" />
          <select id="site-filter" class="px-2.5 py-1.5 text-xs border border-neutral-300 rounded-xl bg-white font-bold"><option value="all">الكل</option><option value="pro">Pro</option><option value="free">Free</option><option value="inactive">موقوف</option></select>
        </div>
      </div>
      <div id="admin-sites" class="space-y-3"></div>
    </section>

    <section id="apanel-users" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">المستخدمون المسجلون</h2>
      <div id="admin-users" class="space-y-3"></div>
    </section>

    <section id="apanel-lessons" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">إدارة الدروس الإسلامية (للموقع وتطبيق الأندرويد)</h2>
      <form id="lesson-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl border border-neutral-200 bg-white">
        <input id="ls-title" type="text" required placeholder="عنوان الدرس" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl" />
        <input id="ls-scholar" type="text" required placeholder="اسم الشيخ / المحاضر" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl" />
        <select id="ls-cat" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white">
          <option value="قرآن وتفسير">قرآن وتفسير</option>
          <option value="فقه وعبادات">فقه وعبادات</option>
          <option value="حديث شريف">حديث شريف</option>
          <option value="سيرة وتزكية">سيرة وتزكية</option>
        </select>
        <input id="ls-media" type="text" dir="ltr" placeholder="رابط صوتي / فيديو (اختياري)" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl" />
        <textarea id="ls-summary" rows="3" required placeholder="ملخص الدرس..." class="sm:col-span-2 px-3 py-2 text-xs border border-neutral-300 rounded-xl"></textarea>
        <button type="submit" class="sm:col-span-2 bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-xs">إضافة الدرس</button>
      </form>
      <div id="admin-lessons" class="space-y-2.5"></div>
    </section>

    <section id="apanel-blog" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-200">
        <h2 class="font-bold text-base">المدونة وSEO</h2>
        <div class="flex flex-wrap gap-2 text-xs font-bold">
          <a href="/blog" target="_blank" class="px-3 py-1.5 rounded-lg bg-neutral-100">المدونة</a>
          <a href="/sitemap.xml" target="_blank" class="px-3 py-1.5 rounded-lg bg-neutral-100">sitemap.xml</a>
          <a href="/llms.txt" target="_blank" class="px-3 py-1.5 rounded-lg bg-neutral-100">llms.txt</a>
        </div>
      </div>
      <div class="flex flex-col sm:flex-row gap-2 bg-neutral-100 p-3.5 rounded-2xl border border-neutral-200">
        <input id="ai-blog-topic" type="text" placeholder="اكتب موضوع مقال..." class="flex-1 px-3 py-2 text-xs bg-white border border-neutral-300 rounded-xl" />
        <button id="btn-ai-blog" class="bg-neutral-950 text-white font-bold px-4 py-2 rounded-xl text-xs whitespace-nowrap">كتابة بالذكاء الاصطناعي</button>
      </div>
      <form id="blog-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl border border-neutral-200">
        <input id="bl-title" type="text" required placeholder="عنوان المقال" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
        <input id="bl-slug" type="text" required dir="ltr" placeholder="article-slug-en" class="px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
        <input id="bl-keywords" type="text" placeholder="كلمات مفتاحية" class="sm:col-span-2 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
        <input id="bl-excerpt" type="text" required placeholder="ملخص قصير" class="sm:col-span-2 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />
        <textarea id="bl-content" rows="4" required placeholder="نص المقال..." class="sm:col-span-2 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white"></textarea>
        <button type="submit" class="sm:col-span-2 bg-neutral-950 text-white font-bold py-2.5 rounded-xl text-xs">نشر المقال</button>
      </form>
      <div id="admin-posts" class="space-y-2.5"></div>
    </section>

    <section id="apanel-settings" class="apanel hidden glass border border-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">إعدادات المنصة</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2"><label class="block text-xs font-semibold text-neutral-600 mb-1">إعلان عام</label><input id="set-banner" type="text" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div class="sm:col-span-2"><label class="block text-xs font-semibold text-neutral-600 mb-1">رمز تحقق Google Search Console</label><input id="set-gsc" type="text" dir="ltr" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">سعر Pro</label><input id="set-price" type="text" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">رقم الدفع</label><input id="set-payphone" type="text" dir="ltr" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">أقصى مواقع للمجاني</label><input id="set-max-sites" type="number" min="1" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">أقصى عناصر للمجاني</label><input id="set-max-items" type="number" min="1" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">أقصى مرات AI للمجاني</label><input id="set-max-ai" type="number" min="0" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">نسبة العمولة (%)</label><input id="set-aff-rate" type="number" min="1" max="50" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
        <div><label class="block text-xs font-semibold text-neutral-600 mb-1">الحد الأدنى للسحب (MRU)</label><input id="set-aff-min" type="number" min="50" class="w-full px-3 py-2 text-sm border border-neutral-300 rounded-xl bg-white" /></div>
      </div>
      <div class="pt-4 border-t border-neutral-200 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-sm">إعلانات المنصة (لجميع المواقع)</h3>
            <p class="text-[11px] text-neutral-500">تظهر داخل محتوى جميع المواقع المفعّلة لدعم استمرار المنصة مجاناً للجميع.</p>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input id="set-ads-enabled" type="checkbox" class="sr-only peer" />
            <span class="w-11 h-6 bg-neutral-300 rounded-full peer-checked:bg-emerald-600 transition after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5"></span>
          </label>
        </div>
        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="block text-xs font-semibold text-neutral-600">كود الإعلان الافتراضي (بين المنتجات والنبذة)</label>
            <button type="button" id="btn-ads-template" class="text-[11px] font-bold text-emerald-700 hover:underline">إدراج قالب إعلان جاهز</button>
          </div>
          <textarea id="set-ads-html" rows="2" dir="ltr" placeholder="<a href='https://elkafi.app'>...</a>" class="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white font-mono"></textarea>
        </div>

        <div class="p-3.5 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="font-bold text-xs">ملف Service Worker (/sw.js — Monetag وغيره)</h4>
              <p class="text-[11px] text-neutral-500">يُقدّم تلقائياً على الرابط <span dir="ltr">/sw.js</span> دون الحاجة لتعديل GitHub.</p>
            </div>
            <button type="button" id="btn-reset-sw" class="text-[11px] font-bold text-emerald-700 hover:underline">استعادة كود Monetag</button>
          </div>
          <textarea id="set-sw-js" rows="4" dir="ltr" class="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white font-mono"></textarea>
        </div>

        <div class="space-y-3 pt-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="font-bold text-xs sm:text-sm">مواضع الإعلانات المتعددة (10 مواضع لمزودين مختلفين)</h4>
              <p class="text-[11px] text-neutral-500">وزّع أكواد Monetag وAdsterra وAdSense والإعلانات المحلية في أماكن غير مزعجة.</p>
            </div>
            <button type="button" id="btn-ai-ads" class="px-3.5 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold">اقتراح ذكي بالـ AI</button>
          </div>
          <div id="ai-ads-box" class="hidden p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 whitespace-pre-line leading-relaxed"></div>
          <div id="admin-ad-slots" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
        </div>
      </div>
      <div class="pt-4 border-t border-neutral-200 space-y-3">
        <div class="flex items-center justify-between"><h3 class="font-bold text-sm">روابط حسابات المنصة الرسمية</h3><button type="button" id="btn-add-psocial" class="text-xs font-bold bg-neutral-950 text-white px-3 py-1.5 rounded-lg">+ إضافة منصة</button></div>
        <div id="admin-psocials" class="space-y-2"></div>
      </div>
      <button id="btn-save-settings" class="bg-neutral-950 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ الإعدادات</button>
    </section>
  </main>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    let token = '', allSites = [], platformSocials = [], activeChatUserId = '';
    const DEFAULT_AD_SLOTS = [
      { id: 'tenant_head_scripts', title: '1. سكربتات Head (In-Page Push / Auto Ads)', hint: 'Monetag / AdSense', provider: 'Monetag', enabled: false, html: '' },
      { id: 'tenant_top_banner', title: '2. بانر أعلى الصفحة (تحت الهيدر)', hint: '320x50 / 728x90', provider: 'Adsterra', enabled: false, html: '' },
      { id: 'tenant_hero_below', title: '3. أسفل القسم الترحيبي (Hero)', hint: 'Native / Banner', provider: 'AdSense', enabled: false, html: '' },
      { id: 'tenant_infeed_1', title: '4. داخل المنتجات (بعد المنتج 3)', hint: 'In-Feed Native', provider: 'Adsterra', enabled: false, html: '' },
      { id: 'tenant_infeed_2', title: '5. داخل المنتجات (بعد المنتج 6)', hint: 'In-Feed Native', provider: 'Monetag', enabled: false, html: '' },
      { id: 'tenant_pre_about', title: '6. بين المنتجات وقسم نبذة عنّا', hint: 'Native Banner', provider: 'Adsterra', enabled: true, html: '' },
      { id: 'tenant_pre_form', title: '7. قبل نموذج الطلب والحجز مباشرة', hint: 'إعلان محلي / AdSense', provider: 'إعلان محلي', enabled: false, html: '' },
      { id: 'tenant_footer_above', title: '8. فوق تذييل الموقع (Footer)', hint: 'Banner / Native', provider: 'HilltopAds', enabled: false, html: '' },
      { id: 'tenant_sticky_bottom', title: '9. شريط سفلي ثابت قابل للإغلاق (للهاتف)', hint: '320x50 Sticky', provider: 'Monetag', enabled: false, html: '' },
      { id: 'platform_pages_slot', title: '10. صفحات المنصة (المدونة والمميزات)', hint: 'AdSense / Direct', provider: 'AdSense', enabled: false, html: '' }
    ];
    let adSlotsState = JSON.parse(JSON.stringify(DEFAULT_AD_SLOTS));
    function renderAdSlots() {
      const wrap = document.getElementById('admin-ad-slots');
      if (!wrap) return;
      wrap.innerHTML = adSlotsState.map((sl, i) =>
        '<div class="p-3.5 rounded-2xl border border-neutral-200 bg-white space-y-2 text-xs">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<div><div class="font-bold text-neutral-900">' + sl.title + '</div><div class="text-[11px] text-neutral-500">' + sl.hint + '</div></div>' +
            '<label class="inline-flex items-center gap-1.5 cursor-pointer font-bold text-[11px]"><input type="checkbox" ' + (sl.enabled ? 'checked' : '') + ' onchange="adSlotsState[' + i + '].enabled=this.checked" class="w-4 h-4 accent-emerald-600" /><span>تفعيل</span></label>' +
          '</div>' +
          '<input type="text" value="' + (sl.provider || '').replace(/"/g, '&quot;') + '" oninput="adSlotsState[' + i + '].provider=this.value" placeholder="المزود (Monetag, Adsterra, AdSense, محلي)" class="w-full px-2.5 py-1.5 text-xs border border-neutral-300 rounded-lg bg-neutral-50" />' +
          '<textarea rows="2" dir="ltr" oninput="adSlotsState[' + i + '].html=this.value" placeholder="&lt;script&gt;...&lt;/script&gt; أو &lt;a&gt;...&lt;/a&gt;" class="w-full px-2.5 py-1.5 text-[11px] border border-neutral-300 rounded-lg bg-white font-mono">' + (sl.html || '').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '<' + '/textarea>' +
        '</div>'
      ).join('');
    }
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}
    function toast(msg, type = 'ok') {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg ' + (type === 'err' ? 'bg-rose-700' : 'bg-emerald-700');
      el.classList.remove('hidden'); setTimeout(() => el.classList.add('hidden'), 2600);
    }

    document.querySelectorAll('.atab').forEach(b => b.onclick = () => {
      document.querySelectorAll('.apanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('apanel-' + b.dataset.atab).classList.remove('hidden');
      document.querySelectorAll('.atab').forEach(x => { x.className = 'atab px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ' + (x === b ? 'bg-neutral-950 text-white' : 'text-neutral-600'); });
      if (b.dataset.atab === 'support') loadSupportThreads();
      if (b.dataset.atab === 'lessons') loadAdminLessons();
    });

    async function api(path, opts = {}) {
      const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (token) headers['Authorization'] = 'Bearer ' + token;
      const res = await fetch(path, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'غير مصرح');
      return data;
    }

    function renderPlatformSocials() {
      const wrap = document.getElementById('admin-psocials'); if (!wrap) return;
      wrap.innerHTML = platformSocials.map((item, idx) =>
        '<div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">' +
          '<input type="text" value="' + (item.name || '').replace(/"/g, '&quot;') + '" oninput="platformSocials[' + idx + '].name=this.value" placeholder="اسم المنصة" class="sm:col-span-4 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />' +
          '<input type="text" dir="ltr" value="' + (item.url || '').replace(/"/g, '&quot;') + '" oninput="platformSocials[' + idx + '].url=this.value" placeholder="https://..." class="sm:col-span-7 px-3 py-2 text-xs border border-neutral-300 rounded-xl bg-white" />' +
          '<button type="button" onclick="platformSocials.splice(' + idx + ',1);renderPlatformSocials()" class="text-rose-600 text-xs font-bold">حذف</button>' +
        '</div>'
      ).join('');
    }
    document.getElementById('btn-add-psocial').onclick = () => { platformSocials.push({ name: '', url: '' }); renderPlatformSocials(); };

    async function loadSupportThreads() {
      const data = await api('/api/admin/support');
      document.getElementById('admin-threads').innerHTML = (data.threads || []).map(t =>
        '<button onclick="openAdminChat(\\'' + t.user_id + '\\', \\'' + t.email + '\\')" class="w-full text-right p-2.5 rounded-xl border border-neutral-200 text-xs hover:bg-neutral-100 ' + (activeChatUserId === t.user_id ? 'bg-neutral-950 text-white' : 'bg-white') + '"><div class="font-bold truncate">' + t.name + '</div><div class="opacity-70 truncate">' + t.email + '</div></button>'
      ).join('') || '<div class="text-xs text-neutral-400">لا توجد محادثات</div>';
    }
    window.openAdminChat = async (uid, email) => {
      activeChatUserId = uid;
      document.getElementById('admin-chat-header').textContent = 'المحادثة مع: ' + email;
      loadSupportThreads();
      const data = await api('/api/admin/support/' + uid);
      const box = document.getElementById('admin-chat-box');
      box.innerHTML = (data.messages || []).map(m =>
        '<div class="flex ' + (m.sender === 'admin' ? 'justify-start' : 'justify-end') + '"><div class="max-w-[80%] px-3 py-2 rounded-2xl text-xs ' + (m.sender === 'admin' ? 'bg-neutral-950 text-white' : 'bg-white border border-neutral-200') + '">' + m.message + '</div></div>'
      ).join('');
      box.scrollTop = box.scrollHeight;
    };
    document.getElementById('admin-chat-form').onsubmit = async (e) => {
      e.preventDefault();
      if (!activeChatUserId) { toast('اختر محادثة أولاً', 'err'); return; }
      const inp = document.getElementById('admin-chat-in');
      await api('/api/admin/support/' + activeChatUserId, { method: 'POST', body: JSON.stringify({ message: inp.value.trim() }) });
      inp.value = '';
      openAdminChat(activeChatUserId, document.getElementById('admin-chat-header').textContent.replace('المحادثة مع: ', ''));
    };

    document.getElementById('notif-form').onsubmit = async (e) => {
      e.preventDefault();
      await api('/api/admin/notifications', { method: 'POST', body: JSON.stringify({ user_id: document.getElementById('nf-target').value, title: document.getElementById('nf-title').value.trim(), body: document.getElementById('nf-body').value.trim() }) });
      e.target.reset(); toast('تم إرسال الإشعار بنجاح');
    };

    function renderSitesList() {
      const q = (document.getElementById('site-search').value || '').toLowerCase(), f = document.getElementById('site-filter').value;
      const filtered = allSites.filter(s => (!q || s.title.toLowerCase().includes(q) || s.subdomain.toLowerCase().includes(q) || s.owner_email.toLowerCase().includes(q)) && (f === 'all' || (f === 'pro' && s.plan === 'pro') || (f === 'free' && s.plan !== 'pro') || (f === 'inactive' && !s.is_active)));
      document.getElementById('admin-sites').innerHTML = filtered.map(s =>
        '<div class="p-4 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-3">' +
          '<div><div class="font-bold text-sm">' + s.title + ' <span class="text-xs text-neutral-500" dir="ltr">(' + s.subdomain + '.' + ROOT + ')</span></div><div class="text-xs text-neutral-500 mt-0.5">' + s.owner_email + ' • الزيارات: <strong>' + (s.views_count || 0) + '</strong> • <strong>' + s.plan + '</strong></div></div>' +
          '<div class="flex flex-wrap gap-2"><button onclick="toggleSiteAds(\\'' + s.id + '\\', ' + (s.ads_enabled === 0 ? 1 : 0) + ')" class="text-xs font-bold px-3 py-1.5 rounded-lg ' + (s.ads_enabled === 0 ? 'bg-neutral-100 text-neutral-600' : 'bg-emerald-100 text-emerald-800') + '">' + (s.ads_enabled === 0 ? 'إعلانات: متوقفة' : 'إعلانات: مفعّلة') + '</button><button onclick="toggleActive(\\'' + s.id + '\\', ' + (s.is_active ? 0 : 1) + ')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-neutral-100">' + (s.is_active ? 'إيقاف' : 'تفعيل') + '</button><button onclick="deleteSite(\\'' + s.id + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">حذف</button></div>' +
        '</div>'
      ).join('') || '<div class="text-sm text-neutral-400">لا توجد نتائج.</div>';
    }
    document.getElementById('site-search').oninput = renderSitesList; document.getElementById('site-filter').onchange = renderSitesList;

    async function loadAdmin() {
      const err = document.getElementById('admin-err');
      try {
        const data = await api('/api/admin/overview');
        allSites = data.sites || [];
        document.getElementById('admin-stats').innerHTML = [
          { label: 'المستخدمون', val: data.stats.users }, { label: 'المواقع', val: data.stats.sites },
          { label: 'الزيارات', val: data.stats.totalViews }, { label: 'الطلبات', val: data.stats.leads },
          { label: 'Pro', val: data.stats.proSites }, { label: 'طلبات ترقية', val: data.stats.pendingUpgrades }
        ].map(s => '<div class="glass border border-neutral-200 rounded-2xl p-3.5"><div class="text-[11px] text-neutral-500">' + s.label + '</div><div class="text-xl font-extrabold mt-0.5">' + s.val + '</div></div>').join('');

        document.getElementById('admin-payouts').innerHTML = (data.payouts || []).map(p =>
          '<div class="p-4 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-3"><div class="text-xs space-y-1"><div class="font-bold text-sm">' + (p.user_name || '') + ' (' + (p.user_email || '') + ')</div><div>المبلغ: <strong>' + p.amount_mru + ' MRU</strong> • ' + p.payment_method + ' • <span dir="ltr">' + p.phone + '</span></div></div>' +
          (p.status === 'pending' ? '<div class="flex gap-2"><button onclick="handlePayout(\\'' + p.id + '\\', \\'paid\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-700 text-white">تم التحويل</button><button onclick="handlePayout(\\'' + p.id + '\\', \\'rejected\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">رفض وإرجاع</button></div>' : '<span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-neutral-100">' + p.status + '</span>') + '</div>'
        ).join('') || '<div class="text-sm text-neutral-400">لا توجد طلبات سحب.</div>';

        document.getElementById('admin-upgrades').innerHTML = (data.upgrades || []).map(u =>
          '<div class="p-4 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-3"><div class="text-xs space-y-1"><div class="font-bold text-sm">' + u.site_title + ' <span dir="ltr">(' + u.subdomain + '.' + ROOT + ')</span></div><div>' + u.user_email + ' • <span dir="ltr">' + u.phone + '</span></div><div>' + u.payment_method + ' • ' + u.transaction_ref + '</div></div>' +
          (u.status === 'pending' ? '<div class="flex gap-2"><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'approved\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-700 text-white">موافقة Pro</button><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'rejected\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">رفض</button></div>' : '<span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-neutral-100">' + u.status + '</span>') + '</div>'
        ).join('') || '<div class="text-sm text-neutral-400">لا توجد طلبات ترقية.</div>';

        renderSitesList();
        const nfSel = document.getElementById('nf-target');
        nfSel.innerHTML = '<option value="all">جميع المستخدمين</option>' + (data.users || []).map(u => '<option value="' + u.id + '">' + u.name + ' (' + u.email + ')</option>').join('');

        document.getElementById('admin-users').innerHTML = (data.users || []).map(u =>
          '<div class="p-4 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-3 text-xs"><div><div class="font-bold text-sm">' + u.name + ' <span class="text-[11px] px-2 py-0.5 rounded-full bg-neutral-100">' + (u.plan === 'pro' ? 'Pro' : 'Free') + '</span></div><div class="text-neutral-500">' + u.email + ' • المواقع: ' + u.site_count + '</div></div><div class="flex gap-2"><button onclick="upgradeUserSites(\\'' + u.id + '\\', \\'' + (u.plan === 'pro' ? 'free' : 'pro') + '\\')" class="px-3 py-1.5 rounded-lg bg-neutral-100 font-bold">' + (u.plan === 'pro' ? 'تحويل لمجاني' : 'ترقية Pro') + '</button><button onclick="banUser(\\'' + u.id + '\\', ' + (u.is_banned ? 0 : 1) + ')" class="px-3 py-1.5 rounded-lg font-bold ' + (u.is_banned ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700') + '">' + (u.is_banned ? 'فك الحظر' : 'حظر') + '</button></div></div>'
        ).join('');

        document.getElementById('admin-posts').innerHTML = (data.posts || []).map(p =>
          '<div class="p-3.5 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs"><div><a href="/blog/' + p.slug + '" target="_blank" class="font-bold text-sm hover:underline">' + p.title + '</a></div><button onclick="deletePost(\\'' + p.id + '\\')" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 font-bold">حذف</button></div>'
        ).join('') || '<div class="text-xs text-neutral-400">لا توجد مقالات.</div>';

        const s = data.settings || {};
        document.getElementById('set-banner').value = s.global_banner || '';
        document.getElementById('set-gsc').value = s.google_site_verification || '';
        document.getElementById('set-price').value = s.pro_price_mru || '500 MRU / شهر';
        document.getElementById('set-payphone').value = s.payment_phone || '+22237239866';
        document.getElementById('set-max-sites').value = s.free_max_sites || '2';
        document.getElementById('set-max-items').value = s.free_max_items || '6';
        document.getElementById('set-max-ai').value = s.free_max_ai || '3';
        document.getElementById('set-ads-enabled').checked = s.ads_global_enabled === '1';
        document.getElementById('set-ads-html').value = s.ads_slot_html || '';
        document.getElementById('set-sw-js').value = s.sw_js_code || '';
        try {
          const savedSlots = JSON.parse(s.ads_slots_json || '[]');
          const byId = Object.fromEntries((Array.isArray(savedSlots) ? savedSlots : []).map(x => [x.id, x]));
          adSlotsState = DEFAULT_AD_SLOTS.map(def => ({ ...def, ...(byId[def.id] || {}) }));
        } catch { adSlotsState = JSON.parse(JSON.stringify(DEFAULT_AD_SLOTS)); }
        renderAdSlots();
        document.getElementById('set-aff-rate').value = s.affiliate_rate_pct || '10';
        document.getElementById('set-aff-min').value = s.affiliate_min_payout || '200';
        try { platformSocials = JSON.parse(s.platform_socials || '[]'); } catch { platformSocials = []; }
        if (!Array.isArray(platformSocials) || !platformSocials.length) platformSocials = [{name:'تيك توك',url:'https://tiktok.com/@elkafi.app'},{name:'فيسبوك',url:'https://www.facebook.com/share/1DfHX5m6Pq/'},{name:'واتساب',url:'https://wa.me/message/QFMIRO5HVSGTN1'}];
        renderPlatformSocials();
      } catch (e) { document.getElementById('admin-err-txt').textContent = e.message; err.classList.remove('hidden'); }
    }

    window.togglePlan = async (id, plan) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ plan }) }); toast('تم التحديث'); loadAdmin(); };
    window.toggleActive = async (id, is_active) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ is_active }) }); toast('تم التحديث'); loadAdmin(); };
    window.toggleSiteAds = async (id, ads_enabled) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ ads_enabled }) }); toast('تم تحديث حالة الإعلان للموقع'); loadAdmin(); };
    window.deleteSite = async (id) => { await api('/api/admin/sites/' + id, { method: 'DELETE' }); toast('تم الحذف'); loadAdmin(); };
    window.handleUpgrade = async (id, status) => { await api('/api/admin/upgrades/' + id, { method: 'PATCH', body: JSON.stringify({ status }) }); toast('تمت المعالجة'); loadAdmin(); };
    window.handlePayout = async (id, status) => { await api('/api/admin/payouts/' + id, { method: 'PATCH', body: JSON.stringify({ status }) }); toast('تمت معالجة السحب'); loadAdmin(); };
    window.banUser = async (id, is_banned) => { await api('/api/admin/users/' + id, { method: 'PATCH', body: JSON.stringify({ is_banned }) }); toast('تم التحديث'); loadAdmin(); };
    window.upgradeUserSites = async (id, plan) => { await api('/api/admin/users/' + id + '/upgrade-all', { method: 'POST', body: JSON.stringify({ plan }) }); toast('تم التحديث'); loadAdmin(); };
    window.deletePost = async (id) => { await api('/api/admin/blog/' + id, { method: 'DELETE' }); toast('تم الحذف'); loadAdmin(); };

        async function loadAdminLessons() {
      try {
        const data = await api('/api/admin/lessons');
        document.getElementById('admin-lessons').innerHTML = (data.lessons || []).map(l =>
          '<div class="p-3.5 rounded-xl border border-neutral-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs"><div><div class="font-bold text-sm">' + l.title + '</div><div class="text-neutral-500">' + l.scholar + ' • ' + l.category + '</div></div><button onclick="deleteLesson(\\'' + l.id + '\\')" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 font-bold">حذف</button></div>'
        ).join('') || '<div class="text-xs text-neutral-400">لا توجد دروس مضافة بعد.</div>';
      } catch {}
    }
    window.deleteLesson = async (id) => { await api('/api/admin/lessons/' + id, { method: 'DELETE' }); toast('تم الحذف'); loadAdminLessons(); };
    document.getElementById('lesson-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/admin/lessons', { method: 'POST', body: JSON.stringify({ title: document.getElementById('ls-title').value.trim(), scholar: document.getElementById('ls-scholar').value.trim(), category: document.getElementById('ls-cat').value, media_url: document.getElementById('ls-media').value.trim(), summary: document.getElementById('ls-summary').value.trim() }) });
        e.target.reset(); toast('تمت إضافة الدرس'); loadAdminLessons();
      } catch (err) { toast(err.message, 'err'); }
    };

    document.getElementById('btn-ai-blog').onclick = async () => {
      const topic = document.getElementById('ai-blog-topic').value.trim(); if (!topic) return;
      const btn = document.getElementById('btn-ai-blog'); btn.disabled = true;
      try { await api('/api/admin/blog/ai', { method: 'POST', body: JSON.stringify({ topic }) }); document.getElementById('ai-blog-topic').value = ''; toast('تم نشر المقال'); loadAdmin(); }
      catch (e) { toast(e.message, 'err'); } finally { btn.disabled = false; }
    };
    document.getElementById('blog-form').onsubmit = async (e) => {
      e.preventDefault();
      try { await api('/api/admin/blog', { method: 'POST', body: JSON.stringify({ title: document.getElementById('bl-title').value.trim(), slug: document.getElementById('bl-slug').value.trim(), keywords: document.getElementById('bl-keywords').value.trim(), excerpt: document.getElementById('bl-excerpt').value.trim(), content: document.getElementById('bl-content').value.trim() }) }); e.target.reset(); toast('تم النشر'); loadAdmin(); }
      catch (err) { toast(err.message, 'err'); }
    };
    document.getElementById('btn-ads-template').onclick = () => {
      document.getElementById('set-ads-html').value = '<a href="https://' + ROOT + '" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;background:#0a0a0a;color:#ffffff;border-radius:12px;text-decoration:none;font-size:13px;font-weight:700;"><span>أنشئ موقعك أو متجرك الاحترافي مجاناً عبر الكافي</span><span style="background:#ffffff;color:#0a0a0a;padding:6px 12px;border-radius:8px;font-size:12px;white-space:nowrap;">ابدأ الآن</span></a>';
    };
    document.getElementById('btn-reset-sw').onclick = () => {
      document.getElementById('set-sw-js').value = 'self.options = {\\n    "domain": "5gvci.com",\\n    "zoneId": 12455761\\n}\\nself.lary = ""\\nimportScripts(\\'https://5gvci.com/act/files/service-worker.min.js?r=sw\\')';
      toast('تمت استعادة كود Monetag');
    };
    document.getElementById('btn-ai-ads').onclick = async () => {
      const btn = document.getElementById('btn-ai-ads');
      const box = document.getElementById('ai-ads-box');
      btn.disabled = true;
      try {
        const res = await api('/api/admin/ads/ai-suggest', { method: 'POST' });
        box.textContent = res.suggestion || '';
        box.classList.remove('hidden');
      } catch (e) { toast(e.message, 'err'); } finally { btn.disabled = false; }
    };
    document.getElementById('btn-save-settings').onclick = async () => {
      await api('/api/admin/settings', { method: 'PUT', body: JSON.stringify({ global_banner: document.getElementById('set-banner').value.trim(), google_site_verification: document.getElementById('set-gsc').value.trim(), pro_price_mru: document.getElementById('set-price').value.trim(), payment_phone: document.getElementById('set-payphone').value.trim(), free_max_sites: document.getElementById('set-max-sites').value.trim(), free_max_items: document.getElementById('set-max-items').value.trim(), free_max_ai: document.getElementById('set-max-ai').value.trim(), ads_global_enabled: document.getElementById('set-ads-enabled').checked ? '1' : '0', ads_slot_html: document.getElementById('set-ads-html').value.trim(), sw_js_code: document.getElementById('set-sw-js').value.trim(), ads_slots_json: JSON.stringify(adSlotsState), affiliate_rate_pct: document.getElementById('set-aff-rate').value.trim(), affiliate_min_payout: document.getElementById('set-aff-min').value.trim(), platform_socials: JSON.stringify(platformSocials.filter(x => x.name && x.url)) }) });
      toast('تم الحفظ');
    };
    loadAdmin();
  </script>
</body>
</html>`;
}
