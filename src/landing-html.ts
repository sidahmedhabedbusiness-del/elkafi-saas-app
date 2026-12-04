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
  <header class="bg-white border-b border-slate-200 sticky top-0 z-20">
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
    <!-- Auth View -->
    <section id="view-auth" class="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
      <div class="text-center">
        <h1 class="text-2xl font-extrabold text-slate-900 mb-1.5">أطلق موقعك بنطاق فرعي مجاني</h1>
        <p class="text-xs sm:text-sm text-slate-600">سجّل دخولك أو أنشئ حساباً جديداً لإدارة مواقعك، التصميم، والطلبات.</p>
      </div>
      <div class="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
        <button id="mode-login" class="flex-1 py-2 rounded-lg bg-white text-emerald-800 shadow-sm">تسجيل الدخول</button>
        <button id="mode-register" class="flex-1 py-2 rounded-lg text-slate-600">حساب جديد</button>
      </div>
      <form id="auth-form" class="space-y-3.5">
        <div id="name-wrap" class="hidden">
          <label class="block text-xs font-semibold text-slate-700 mb-1">الاسم الكامل</label>
          <input id="auth-name" type="text" placeholder="مثال: محمد سالم" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">البريد الإلكتروني</label>
          <input id="auth-email" type="email" required dir="ltr" placeholder="name@example.com" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">كلمة المرور</label>
          <input id="auth-pass" type="password" required minlength="6" dir="ltr" placeholder="••••••" class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl" />
        </div>
        <button type="submit" id="auth-submit" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 rounded-xl text-sm transition">دخول</button>
        <p id="auth-err" class="text-xs text-rose-600 font-semibold hidden"></p>
      </form>
    </section>

    <!-- Dashboard View -->
    <section id="view-dash" class="hidden space-y-6">
      <!-- Create Site Bar -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <h2 class="font-bold text-base mb-3">إنشاء موقع جديد</h2>
        <form id="new-site-form" class="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div class="flex items-stretch rounded-xl border border-slate-300 overflow-hidden" dir="ltr">
            <input id="ns-sub" type="text" required pattern="[a-zA-Z0-9-]+" placeholder="myshop" class="flex-1 px-3 py-2 text-sm focus:outline-none min-w-0" />
            <span class="bg-slate-100 text-slate-600 px-2.5 py-2 text-xs font-medium border-l border-slate-300 flex items-center">.${rootDomain}</span>
          </div>
          <input id="ns-title" type="text" required placeholder="اسم الموقع أو المتجر" class="px-3 py-2 text-sm border border-slate-300 rounded-xl" />
          <select id="ns-cat" class="px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white">
            <option value="store">متجر إلكتروني</option>
            <option value="clinic">عيادة طبية</option>
            <option value="restaurant">مطعم / كافيه</option>
            <option value="agency">شركة / أكاديمية</option>
          </select>
          <button type="submit" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-4 rounded-xl text-sm transition">إنشاء الموقع</button>
        </form>
      </div>

      <div id="sites-empty" class="hidden text-center py-12 bg-white border border-dashed border-slate-300 rounded-2xl text-sm text-slate-500">
        لا توجد مواقع لديك بعد. أنشئ أول موقع لك من الأعلى!
      </div>

      <!-- Active Site Editor -->
      <div id="site-editor" class="hidden grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside class="lg:col-span-4 space-y-4">
          <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            <label class="block text-xs font-semibold text-slate-500">اختر الموقع:</label>
            <select id="site-select" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white font-bold"></select>
            <a id="site-live-link" href="#" target="_blank" rel="noopener noreferrer" class="block text-center bg-emerald-50 text-emerald-800 hover:bg-emerald-100 py-2 rounded-xl text-xs font-bold transition" dir="ltr"></a>
          </div>
          <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            <h3 class="font-bold text-sm">التصميم والمظهر</h3>
            <div class="grid grid-cols-3 gap-2">
              <select id="ed-color" class="px-2 py-2 text-xs border border-slate-300 rounded-xl bg-white">
                <option value="emerald">زمردي</option>
                <option value="indigo">نيلي</option>
                <option value="amber">ذهبي</option>
                <option value="rose">ياقوتي</option>
                <option value="slate">كلاسيكي</option>
              </select>
              <select id="ed-mode" class="px-2 py-2 text-xs border border-slate-300 rounded-xl bg-white">
                <option value="light">نهاري</option>
                <option value="dark">ليلي</option>
              </select>
              <select id="ed-dir" class="px-2 py-2 text-xs border border-slate-300 rounded-xl bg-white">
                <option value="rtl">عربي RTL</option>
                <option value="ltr">فرنسي LTR</option>
              </select>
            </div>
            <button id="btn-save-site" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 rounded-xl text-xs transition">حفظ التعديلات</button>
          </div>
        </aside>

        <div class="lg:col-span-8 space-y-6">
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 class="font-bold text-base">محتوى الموقع</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input id="ed-title" type="text" placeholder="اسم الموقع" class="px-3 py-2 text-sm border border-slate-300 rounded-xl" />
              <input id="ed-wa" type="text" dir="ltr" placeholder="+222..." class="px-3 py-2 text-sm border border-slate-300 rounded-xl" />
              <input id="ed-hero" type="text" placeholder="العنوان الترحيبي" class="sm:col-span-2 px-3 py-2 text-sm border border-slate-300 rounded-xl" />
              <textarea id="ed-sub" rows="2" placeholder="الوصف المختصر" class="sm:col-span-2 px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea>
              <textarea id="ed-about" rows="2" placeholder="نبذة عن المشروع" class="sm:col-span-2 px-3 py-2 text-sm border border-slate-300 rounded-xl"></textarea>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 class="font-bold text-base">المنتجات / الخدمات</h3>
            <form id="add-item-form" class="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input id="it-name" type="text" required placeholder="اسم العنصر" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="it-price" type="text" required placeholder="السعر (1,000 MRU)" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <input id="it-desc" type="text" required placeholder="وصف مختصر" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
              <button type="submit" class="bg-slate-900 text-white font-bold py-2 rounded-xl text-xs">إضافة</button>
            </form>
            <div id="items-wrap" class="space-y-2"></div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 class="font-bold text-base">الطلبات الواردة</h3>
            <div id="leads-wrap" class="space-y-2"></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    let token = '';
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}
    let authMode = 'login';
    let sites = [];
    let currentSiteId = '';

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 2600);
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
      document.getElementById('mode-login').className = mode === 'login' ? 'flex-1 py-2 rounded-lg bg-white text-emerald-800 shadow-sm' : 'flex-1 py-2 rounded-lg text-slate-600';
      document.getElementById('mode-register').className = mode === 'register' ? 'flex-1 py-2 rounded-lg bg-white text-emerald-800 shadow-sm' : 'flex-1 py-2 rounded-lg text-slate-600';
    }

    document.getElementById('mode-login').onclick = () => setAuthMode('login');
    document.getElementById('mode-register').onclick = () => setAuthMode('register');

    document.getElementById('auth-form').onsubmit = async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('auth-err');
      errEl.classList.add('hidden');
      try {
        const path = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
        const body = {
          email: document.getElementById('auth-email').value.trim(),
          password: document.getElementById('auth-pass').value,
          name: document.getElementById('auth-name').value.trim()
        };
        const res = await api(path, { method: 'POST', body: JSON.stringify(body) });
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
        document.getElementById('view-auth').classList.remove('hidden');
        document.getElementById('view-dash').classList.add('hidden');
        document.getElementById('auth-nav').innerHTML = '';
        return;
      }
      try {
        const data = await api('/api/sites');
        sites = data.sites || [];
        document.getElementById('view-auth').classList.add('hidden');
        document.getElementById('view-dash').classList.remove('hidden');
        document.getElementById('auth-nav').innerHTML = '<button id="btn-logout" class="text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg">تسجيل الخروج</button>';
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
      if (sites.length === 0) {
        empty.classList.remove('hidden');
        editor.classList.add('hidden');
        return;
      }
      empty.classList.add('hidden');
      editor.classList.remove('hidden');
      if (!currentSiteId || !sites.some(s => s.id === currentSiteId)) {
        currentSiteId = sites[0].id;
      }
      const sel = document.getElementById('site-select');
      sel.innerHTML = sites.map(s => '<option value="' + s.id + '">' + s.title + ' (' + s.subdomain + ')</option>').join('');
      sel.value = currentSiteId;
      loadSiteDetails();
    }

    document.getElementById('site-select').onchange = (e) => {
      currentSiteId = e.target.value;
      loadSiteDetails();
    };

    async function loadSiteDetails() {
      const site = sites.find(s => s.id === currentSiteId);
      if (!site) return;
      const link = document.getElementById('site-live-link');
      link.href = 'https://' + site.subdomain + '.' + ROOT;
      link.textContent = 'https://' + site.subdomain + '.' + ROOT + ' ↗';

      document.getElementById('ed-title').value = site.title;
      document.getElementById('ed-wa').value = site.whatsapp || '';
      document.getElementById('ed-hero').value = site.hero_title;
      document.getElementById('ed-sub').value = site.hero_sub || '';
      document.getElementById('ed-about').value = site.about_text || '';
      const th = JSON.parse(site.theme_json || '{}');
      document.getElementById('ed-color').value = th.color || 'emerald';
      document.getElementById('ed-mode').value = th.mode || 'light';
      document.getElementById('ed-dir').value = th.dir || 'rtl';

      const [itemsRes, leadsRes] = await Promise.all([
        api('/api/sites/' + site.id + '/items'),
        api('/api/sites/' + site.id + '/leads')
      ]);

      document.getElementById('items-wrap').innerHTML = (itemsRes.items || []).map(it =>
        '<div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs"><div><strong>' + it.name + '</strong> <span class="text-slate-500">(' + it.price + ')</span></div><button onclick="delItem(\\'' + it.id + '\\')" class="text-rose-600 font-bold">حذف</button></div>'
      ).join('') || '<div class="text-xs text-slate-400">لا توجد عناصر بعد</div>';

      document.getElementById('leads-wrap').innerHTML = (leadsRes.leads || []).map(ld =>
        '<div class="p-3 rounded-xl border border-slate-200 text-xs"><strong>' + ld.customer_name + '</strong> — <span dir="ltr">' + ld.customer_phone + '</span><p class="text-slate-600 mt-1">' + ld.message + '</p></div>'
      ).join('') || '<div class="text-xs text-slate-400">لا توجد طلبات واردة بعد</div>';
    }

    window.delItem = async (id) => {
      await api('/api/sites/' + currentSiteId + '/items/' + id, { method: 'DELETE' });
      toast('تم حذف العنصر');
      loadSiteDetails();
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
        renderSites();
        toast('تم إنشاء الموقع بنجاح!');
      } catch (err) { toast(err.message); }
    };

    document.getElementById('btn-save-site').onclick = async () => {
      try {
        const updated = await api('/api/sites/' + currentSiteId, {
          method: 'PUT',
          body: JSON.stringify({
            title: document.getElementById('ed-title').value.trim(),
            whatsapp: document.getElementById('ed-wa').value.trim(),
            hero_title: document.getElementById('ed-hero').value.trim(),
            hero_sub: document.getElementById('ed-sub').value.trim(),
            about_text: document.getElementById('ed-about').value.trim(),
            theme_json: JSON.stringify({
              color: document.getElementById('ed-color').value,
              mode: document.getElementById('ed-mode').value,
              dir: document.getElementById('ed-dir').value
            })
          })
        });
        sites = sites.map(s => s.id === currentSiteId ? updated.site : s);
        renderSites();
        toast('تم حفظ التعديلات');
      } catch (err) { toast(err.message); }
    };

    document.getElementById('add-item-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/sites/' + currentSiteId + '/items', {
          method: 'POST',
          body: JSON.stringify({
            name: document.getElementById('it-name').value.trim(),
            price: document.getElementById('it-price').value.trim(),
            description: document.getElementById('it-desc').value.trim()
          })
        });
        e.target.reset();
        toast('تمت إضافة العنصر');
        loadSiteDetails();
      } catch (err) { toast(err.message); }
    };

    loadDashboard();
  </script>
</body>
</html>`;
}
