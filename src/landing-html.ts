export function renderLandingAndDashboardHtml(rootDomain: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>الكافي SaaS — أنشئ موقعك الخاص على ${rootDomain}</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-extrabold text-lg">ك</div>
        <div>
          <div class="font-bold text-slate-900 text-sm sm:text-base">منصة الكافي SaaS</div>
          <div class="text-xs text-slate-500" dir="ltr">*.${rootDomain}</div>
        </div>
      </div>
      <div id="auth-nav" class="flex items-center gap-2"></div>
    </div>
  </header>

  <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
    <!-- PUBLIC LANDING + AUTH -->
    <section id="view-public" class="space-y-10">
      <div class="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">مدعوم بـ Cloudflare Workers AI</span>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-snug">أنشئ موقعك أو متجرك خلال ثوانٍ بنطاق فرعي مجاني</h1>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">منصة متكاملة لأصحاب المتاجر، العيادات، المطاعم، والمعاهد. تحكم كامل في المحتوى والتصميم، ربط مباشر مع واتساب، وتوليد المحتوى بالذكاء الاصطناعي.</p>
          <div class="grid grid-cols-3 gap-3 pt-2 text-center">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200"><strong class="block text-emerald-700 text-lg">*.${rootDomain}</strong><span class="text-xs text-slate-500">نطاق فرعي فوري</span></div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200"><strong class="block text-emerald-700 text-lg">Workers AI</strong><span class="text-xs text-slate-500">كتابة المحتوى ذكياً</span></div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200"><strong class="block text-emerald-700 text-lg">واتساب</strong><span class="text-xs text-slate-500">استقبال الطلبات</span></div>
          </div>
        </div>

        <div class="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button id="mode-login" class="flex-1 py-2 rounded-lg bg-emerald-700 text-white">تسجيل الدخول</button>
            <button id="mode-register" class="flex-1 py-2 rounded-lg text-slate-600">حساب جديد</button>
          </div>
          <form id="auth-form" class="space-y-3">
            <div id="name-wrap" class="hidden">
              <label class="block text-xs font-semibold text-slate-700 mb-1">الاسم الكامل</label>
              <input id="auth-name" type="text" placeholder="مثال: محمد سالم" class="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">البريد الإلكتروني</label>
              <input id="auth-email" type="email" required dir="ltr" placeholder="name@example.com" class="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">كلمة المرور</label>
              <input id="auth-pass" type="password" required minlength="6" dir="ltr" placeholder="••••••" class="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl" />
            </div>
            <button type="submit" id="auth-submit" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-sm transition">دخول</button>
            <p id="auth-err" class="text-xs text-rose-600 font-semibold hidden"></p>
          </form>
        </div>
      </div>
    </section>

    <!-- TENANT DASHBOARD -->
    <section id="view-dash" class="hidden space-y-5">
      <!-- Top Site Bar -->
      <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 flex-1 min-w-[200px]">
          <select id="site-select" class="px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white font-bold flex-1 max-w-xs"></select>
          <button id="btn-open-create" class="px-3 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold whitespace-nowrap">+ موقع جديد</button>
        </div>
        <div id="site-actions-bar" class="hidden flex items-center gap-2">
          <a id="site-live-link" href="#" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold" dir="ltr"></a>
          <button id="btn-copy-link" class="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold hover:bg-slate-50">نسخ الرابط</button>
        </div>
      </div>

      <div id="sites-empty" class="hidden text-center py-12 bg-white border border-dashed border-slate-300 rounded-2xl space-y-3">
        <p class="text-sm text-slate-600">لا توجد مواقع لديك بعد. أنشئ أول موقع لك خلال ثوانٍ!</p>
      </div>

      <!-- Tabbed Editor -->
      <div id="site-editor" class="hidden space-y-5">
        <div class="flex gap-1.5 overflow-x-auto bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <button data-dtab="content" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">المحتوى والذكاء</button>
          <button data-dtab="design" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">التصميم والأقسام</button>
          <button data-dtab="items" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">المنتجات / الخدمات</button>
          <button data-dtab="leads" class="dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap">الطلبات <span id="leads-count" class="bg-emerald-700 text-white text-[11px] px-1.5 py-0.5 rounded-full">0</span></button>
        </div>

        <!-- Panel 1: Content + Workers AI -->
        <div id="dpanel-content" class="dpanel bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 class="font-bold text-base">محتوى الموقع الأساسي</h3>
              <p class="text-xs text-slate-500">يمكنك كتابته يدوياً أو توليده بـ Cloudflare Workers AI</p>
            </div>
            <button id="btn-ai-fill" class="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold transition">توليد المحتوى بالذكاء الاصطناعي ✨</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">اسم الموقع</label>
              <input id="ed-title" type="text" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">رقم واتساب</label>
              <input id="ed-wa" type="text" dir="ltr" placeholder="+222..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-600 mb-1">رابط الشعار (اختياري)</label>
              <input id="ed-logo" type="url" dir="ltr" placeholder="https://..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-600 mb-1">العنوان الترحيبي (Hero)</label>
              <input id="ed-hero" type="text" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-600 mb-1">الوصف المختصر</label>
              <textarea id="ed-sub" rows="2" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-600 mb-1">نبذة عن المشروع</label>
              <textarea id="ed-about" rows="2" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea>
            </div>
          </div>
          <button id="btn-save-content" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ المحتوى</button>
        </div>

        <!-- Panel 2: Design & Sections -->
        <div id="dpanel-design" class="dpanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
          <h3 class="font-bold text-base">تخصيص التصميم والأقسام</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">اللون الرئيسي</label>
              <select id="ed-color" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white">
                <option value="emerald">زمردي</option>
                <option value="indigo">نيلي</option>
                <option value="amber">ذهبي</option>
                <option value="rose">ياقوتي</option>
                <option value="slate">كلاسيكي</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">النمط</label>
              <select id="ed-mode" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white">
                <option value="light">نهاري فاتح</option>
                <option value="dark">ليلي داكن</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1">اللغة والاتجاه</label>
              <select id="ed-dir" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white">
                <option value="rtl">العربية (RTL)</option>
                <option value="ltr">الفرنسية (LTR)</option>
              </select>
            </div>
          </div>
          <div class="space-y-2 pt-2 border-t border-slate-100">
            <div class="text-xs font-bold text-slate-700">الأقسام الظاهرة</div>
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">قسم المنتجات / الخدمات</span><input id="sec-items" type="checkbox" class="w-4 h-4 accent-emerald-700" /></label>
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">قسم نبذة عنّا</span><input id="sec-about" type="checkbox" class="w-4 h-4 accent-emerald-700" /></label>
            <label class="flex items-center justify-between p-3 rounded-xl border border-slate-200"><span class="text-sm">نموذج الطلب والحجز</span><input id="sec-form" type="checkbox" class="w-4 h-4 accent-emerald-700" /></label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <input id="soc-fb" type="url" dir="ltr" placeholder="رابط Facebook" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
            <input id="soc-ig" type="url" dir="ltr" placeholder="رابط Instagram" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
            <input id="soc-map" type="url" dir="ltr" placeholder="رابط خرائط جوجل" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
          </div>
          <button id="btn-save-design" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ التصميم</button>
        </div>

        <!-- Panel 3: Items CRUD -->
        <div id="dpanel-items" class="dpanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 class="font-bold text-base">إدارة المنتجات / الخدمات</h3>
          <form id="item-form" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <input id="it-id" type="hidden" />
            <input id="it-name" type="text" required placeholder="اسم المنتج أو الخدمة" class="px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-price" type="text" required placeholder="السعر (مثال: 1,500 MRU)" class="px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-badge" type="text" placeholder="وسم اختياري (جديد / مميز)" class="px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-img" type="url" dir="ltr" placeholder="رابط الصورة https://... (اختياري)" class="px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <input id="it-desc" type="text" required placeholder="وصف مختصر" class="sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white" />
            <div class="sm:col-span-2 flex gap-2">
              <button type="submit" id="it-submit" class="bg-slate-900 text-white font-bold px-5 py-2 rounded-xl text-xs">إضافة عنصر</button>
              <button type="button" id="it-cancel" class="hidden border border-slate-300 px-4 py-2 rounded-xl text-xs font-bold">إلغاء التعديل</button>
            </div>
          </form>
          <div id="items-wrap" class="space-y-2.5"></div>
        </div>

        <!-- Panel 4: Leads -->
        <div id="dpanel-leads" class="dpanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
          <h3 class="font-bold text-base">الطلبات والرسائل الواردة</h3>
          <div id="leads-wrap" class="space-y-2.5"></div>
        </div>
      </div>
    </section>
  </main>

  <!-- Create Site Modal -->
  <div id="create-modal" class="fixed inset-0 z-50 bg-slate-900/50 hidden items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="font-bold text-base">إنشاء موقع جديد</h3>
        <button id="btn-close-create" class="text-slate-500 font-bold text-sm">✕</button>
      </div>
      <form id="new-site-form" class="space-y-3">
        <div class="flex items-stretch rounded-xl border border-slate-300 overflow-hidden" dir="ltr">
          <input id="ns-sub" type="text" required pattern="[a-z0-9-]{3,32}" placeholder="myshop" class="flex-1 px-3 py-2.5 text-sm focus:outline-none min-w-0" />
          <span class="bg-slate-100 text-slate-600 px-3 py-2.5 text-xs font-semibold border-l border-slate-300 flex items-center">.${rootDomain}</span>
        </div>
        <input id="ns-title" type="text" required placeholder="اسم المشروع أو المتجر" class="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl" />
        <select id="ns-cat" class="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white">
          <option value="store">متجر إلكتروني</option>
          <option value="clinic">عيادة طبية</option>
          <option value="restaurant">مطعم / كافيه</option>
          <option value="agency">شركة / أكاديمية</option>
        </select>
        <button type="submit" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-sm">إنشاء الموقع الآن</button>
      </form>
    </div>
  </div>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    let token = '';
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}
    let authMode = 'login';
    let sites = [];
    let currentSiteId = '';
    let activeDtab = 'content';
    let isAdmin = false;

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 2800);
    }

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
      document.getElementById('mode-login').className = mode === 'login' ? 'flex-1 py-2 rounded-lg bg-emerald-700 text-white' : 'flex-1 py-2 rounded-lg text-slate-600';
      document.getElementById('mode-register').className = mode === 'register' ? 'flex-1 py-2 rounded-lg bg-emerald-700 text-white' : 'flex-1 py-2 rounded-lg text-slate-600';
    }
    document.getElementById('mode-login').onclick = () => setAuthMode('login');
    document.getElementById('mode-register').onclick = () => setAuthMode('register');

    function switchDtab(tab) {
      activeDtab = tab;
      document.querySelectorAll('.dpanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('dpanel-' + tab).classList.remove('hidden');
      document.querySelectorAll('.dtab').forEach(b => {
        const on = b.dataset.dtab === tab;
        b.className = 'dtab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ' + (on ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100');
      });
    }
    document.querySelectorAll('.dtab').forEach(b => b.onclick = () => switchDtab(b.dataset.dtab));

    document.getElementById('auth-form').onsubmit = async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('auth-err');
      errEl.classList.add('hidden');
      try {
        const path = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        const res = await api(path, {
          method: 'POST',
          body: JSON.stringify({
            email: document.getElementById('auth-email').value.trim(),
            password: document.getElementById('auth-pass').value,
            name: document.getElementById('auth-name').value.trim()
          })
        });
        token = res.token;
        try { localStorage.setItem('elkafi_token', token); } catch {}
        await loadDashboard();
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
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
        document.getElementById('view-public').classList.add('hidden');
        document.getElementById('view-dash').classList.remove('hidden');
        document.getElementById('auth-nav').innerHTML =
          (isAdmin ? '<a href="/admin" class="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1.5 rounded-lg">إدارة المنصة</a>' : '') +
          '<button id="btn-logout" class="text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg">خروج</button>';
        document.getElementById('btn-logout').onclick = () => {
          token = '';
          try { localStorage.removeItem('elkafi_token'); } catch {}
          loadDashboard();
        };
        renderSites();
      } catch {
        token = '';
        try { localStorage.removeItem('elkafi_token'); } catch {}
        loadDashboard();
      }
    }

    function renderSites() {
      const empty = document.getElementById('sites-empty');
      const editor = document.getElementById('site-editor');
      const actions = document.getElementById('site-actions-bar');
      if (sites.length === 0) {
        empty.classList.remove('hidden');
        editor.classList.add('hidden');
        actions.classList.add('hidden');
        return;
      }
      empty.classList.add('hidden');
      editor.classList.remove('hidden');
      actions.classList.remove('hidden');
      if (!currentSiteId || !sites.some(s => s.id === currentSiteId)) currentSiteId = sites[0].id;
      const sel = document.getElementById('site-select');
      sel.innerHTML = sites.map(s => '<option value="' + s.id + '">' + s.title + ' (' + s.subdomain + ')</option>').join('');
      sel.value = currentSiteId;
      switchDtab(activeDtab);
      loadSiteDetails();
    }

    document.getElementById('site-select').onchange = (e) => {
      currentSiteId = e.target.value;
      loadSiteDetails();
    };

    async function loadSiteDetails() {
      const site = sites.find(s => s.id === currentSiteId);
      if (!site) return;
      const liveUrl = 'https://' + site.subdomain + '.' + ROOT;
      const link = document.getElementById('site-live-link');
      link.href = liveUrl;
      link.textContent = site.subdomain + '.' + ROOT + ' ↗';
      document.getElementById('btn-copy-link').onclick = () => {
        navigator.clipboard?.writeText(liveUrl);
        toast('تم نسخ رابط الموقع');
      };

      document.getElementById('ed-title').value = site.title || '';
      document.getElementById('ed-wa').value = site.whatsapp || '';
      document.getElementById('ed-logo').value = site.logo_url || '';
      document.getElementById('ed-hero').value = site.hero_title || '';
      document.getElementById('ed-sub').value = site.hero_sub || '';
      document.getElementById('ed-about').value = site.about_text || '';

      const th = JSON.parse(site.theme_json || '{}');
      document.getElementById('ed-color').value = th.color || 'emerald';
      document.getElementById('ed-mode').value = th.mode || 'light';
      document.getElementById('ed-dir').value = th.dir || 'rtl';

      const sec = JSON.parse(site.sections_json || '{"items":true,"about":true,"form":true}');
      document.getElementById('sec-items').checked = sec.items !== false;
      document.getElementById('sec-about').checked = sec.about !== false;
      document.getElementById('sec-form').checked = sec.form !== false;

      const soc = JSON.parse(site.social_json || '{}');
      document.getElementById('soc-fb').value = soc.facebook || '';
      document.getElementById('soc-ig').value = soc.instagram || '';
      document.getElementById('soc-map').value = soc.maps || '';

      const [itemsRes, leadsRes] = await Promise.all([
        api('/api/sites/' + site.id + '/items'),
        api('/api/sites/' + site.id + '/leads')
      ]);

      window.__itemsCache = itemsRes.items || [];
      document.getElementById('items-wrap').innerHTML = window.__itemsCache.map(it =>
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 text-xs">' +
          '<div><strong>' + it.name + '</strong> <span class="text-emerald-700 font-bold">(' + it.price + ')</span><div class="text-slate-500 mt-0.5">' + it.description + '</div></div>' +
          '<div class="flex gap-2"><button onclick="editItem(\\'' + it.id + '\\')" class="text-indigo-700 font-bold">تعديل</button><button onclick="delItem(\\'' + it.id + '\\')" class="text-rose-600 font-bold">حذف</button></div>' +
        '</div>'
      ).join('') || '<div class="text-xs text-slate-400">لا توجد عناصر بعد</div>';

      const leads = leadsRes.leads || [];
      document.getElementById('leads-count').textContent = leads.length;
      document.getElementById('leads-wrap').innerHTML = leads.map(ld =>
        '<div class="p-3 rounded-xl border border-slate-200 text-xs flex flex-wrap items-center justify-between gap-2">' +
          '<div><strong>' + ld.customer_name + '</strong> — <span dir="ltr">' + ld.customer_phone + '</span><p class="text-slate-600 mt-1">' + ld.message + '</p></div>' +
          '<select onchange="setLeadStatus(\\'' + ld.id + '\\', this.value)" class="px-2 py-1 rounded-lg border border-slate-300 bg-white font-bold">' +
            '<option ' + (ld.status === 'جديد' ? 'selected' : '') + '>جديد</option>' +
            '<option ' + (ld.status === 'تم التواصل' ? 'selected' : '') + '>تم التواصل</option>' +
            '<option ' + (ld.status === 'مكتمل' ? 'selected' : '') + '>مكتمل</option>' +
          '</select>' +
        '</div>'
      ).join('') || '<div class="text-xs text-slate-400">لا توجد طلبات واردة بعد</div>';
    }

    window.editItem = (id) => {
      const it = (window.__itemsCache || []).find(x => x.id === id);
      if (!it) return;
      document.getElementById('it-id').value = it.id;
      document.getElementById('it-name').value = it.name;
      document.getElementById('it-price').value = it.price;
      document.getElementById('it-badge').value = it.badge || '';
      document.getElementById('it-img').value = it.image_url || '';
      document.getElementById('it-desc').value = it.description;
      document.getElementById('it-submit').textContent = 'حفظ التعديل';
      document.getElementById('it-cancel').classList.remove('hidden');
    };

    document.getElementById('it-cancel').onclick = () => {
      document.getElementById('item-form').reset();
      document.getElementById('it-id').value = '';
      document.getElementById('it-submit').textContent = 'إضافة عنصر';
      document.getElementById('it-cancel').classList.add('hidden');
    };

    window.delItem = async (id) => {
      await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'DELETE' });
      toast('تم حذف العنصر');
      loadSiteDetails();
    };

    window.setLeadStatus = async (leadId, status) => {
      await api('/api/sites/' + currentSiteId + '/leads/' + leadId, { method: 'PATCH', body: JSON.stringify({ status }) });
      toast('تم تحديث حالة الطلب');
    };

    async function saveSitePayload() {
      const updated = await api('/api/sites/' + currentSiteId, {
        method: 'PUT',
        body: JSON.stringify({
          title: document.getElementById('ed-title').value.trim(),
          whatsapp: document.getElementById('ed-wa').value.trim(),
          logo_url: document.getElementById('ed-logo').value.trim(),
          hero_title: document.getElementById('ed-hero').value.trim(),
          hero_sub: document.getElementById('ed-sub').value.trim(),
          about_text: document.getElementById('ed-about').value.trim(),
          theme_json: JSON.stringify({
            color: document.getElementById('ed-color').value,
            mode: document.getElementById('ed-mode').value,
            dir: document.getElementById('ed-dir').value
          }),
          sections_json: JSON.stringify({
            items: document.getElementById('sec-items').checked,
            about: document.getElementById('sec-about').checked,
            form: document.getElementById('sec-form').checked
          }),
          social_json: JSON.stringify({
            facebook: document.getElementById('soc-fb').value.trim(),
            instagram: document.getElementById('soc-ig').value.trim(),
            maps: document.getElementById('soc-map').value.trim()
          })
        })
      });
      sites = sites.map(s => s.id === currentSiteId ? updated.site : s);
      renderSites();
      toast('تم الحفظ بنجاح');
    }

    document.getElementById('btn-save-content').onclick = saveSitePayload;
    document.getElementById('btn-save-design').onclick = saveSitePayload;

    document.getElementById('btn-ai-fill').onclick = async () => {
      const btn = document.getElementById('btn-ai-fill');
      btn.disabled = true;
      btn.textContent = 'جارٍ التوليد بـ Workers AI...';
      try {
        const res = await api('/api/ai/generate-site', {
          method: 'POST',
          body: JSON.stringify({ siteId: currentSiteId })
        });
        toast('تم توليد المحتوى والمنتجات بنجاح ✨');
        sites = sites.map(s => s.id === currentSiteId ? res.site : s);
        loadSiteDetails();
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = 'توليد المحتوى بالذكاء الاصطناعي ✨';
      }
    };

    document.getElementById('item-form').onsubmit = async (e) => {
      e.preventDefault();
      const id = document.getElementById('it-id').value;
      const payload = {
        name: document.getElementById('it-name').value.trim(),
        price: document.getElementById('it-price').value.trim(),
        badge: document.getElementById('it-badge').value.trim(),
        image_url: document.getElementById('it-img').value.trim(),
        description: document.getElementById('it-desc').value.trim()
      };
      if (id) {
        await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'PUT', body: JSON.stringify(payload) });
        toast('تم تعديل العنصر');
      } else {
        await api('/api/sites/' + currentSiteId + '/items', { method: 'POST', body: JSON.stringify(payload) });
        toast('تمت إضافة العنصر');
      }
      document.getElementById('it-cancel').click();
      loadSiteDetails();
    };

    document.getElementById('btn-open-create').onclick = () => {
      document.getElementById('create-modal').classList.remove('hidden');
      document.getElementById('create-modal').classList.add('flex');
    };
    document.getElementById('btn-close-create').onclick = () => {
      document.getElementById('create-modal').classList.add('hidden');
      document.getElementById('create-modal').classList.remove('flex');
    };
    document.getElementById('new-site-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await api('/api/sites', {
          method: 'POST',
          body: JSON.stringify({
            subdomain: document.getElementById('ns-sub').value.trim().toLowerCase(),
            title: document.getElementById('ns-title').value.trim(),
            category: document.getElementById('ns-cat').value
          })
        });
        sites.unshift(res.site);
        currentSiteId = res.site.id;
        e.target.reset();
        document.getElementById('btn-close-create').click();
        renderSites();
        toast('تم إنشاء الموقع بنجاح!');
      } catch (err) { toast(err.message); }
    };

    loadDashboard();
  </script>
</body>
</html>`;
}
