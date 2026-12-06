export function renderAdminHtml(rootDomain: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>لوحة المطور الشاملة (Super Admin) — ${rootDomain}</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen overflow-x-hidden">
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
    <div class="px-4 py-3.5 flex items-center justify-between max-w-6xl mx-auto">
      <div class="flex items-center gap-2.5">
        <img src="/logo.png" alt="الكافي" class="w-8 h-8 rounded-lg object-contain border border-neutral-200 bg-white" />
        <div class="font-extrabold text-sm sm:text-base text-slate-900">لوحة المطور (Super Admin)</div>
      </div>
      <a href="/" class="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition">العودة للمنصة</a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <div id="admin-err" class="hidden bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-sm font-semibold"></div>
    <div id="admin-stats" class="grid grid-cols-2 sm:grid-cols-6 gap-3"></div>

    <div class="flex gap-1.5 overflow-x-auto bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
      <button data-atab="upgrades" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap bg-neutral-950 text-white">طلبات الترقية</button>
      <button data-atab="sites" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إدارة المواقع</button>
      <button data-atab="users" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إدارة المستخدمين</button>
      <button data-atab="blog" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">المدونة وSEO</button>
      <button data-atab="settings" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إعدادات المنصة</button>
    </div>

    <section id="apanel-upgrades" class="apanel bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">طلبات الترقية إلى باقة Pro</h2>
      <div id="admin-upgrades" class="space-y-3"></div>
    </section>

    <section id="apanel-sites" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-bold text-base">جميع المواقع المسجلة</h2>
        <div class="flex gap-2 flex-1 max-w-md">
          <input id="site-search" type="text" placeholder="ابحث بالاسم أو النطاق أو البريد..." class="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-xl" />
          <select id="site-filter" class="px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl bg-white font-bold">
            <option value="all">الكل</option><option value="pro">Pro</option><option value="free">Free</option><option value="inactive">موقوف</option>
          </select>
        </div>
      </div>
      <div id="admin-sites" class="space-y-3"></div>
    </section>

    <section id="apanel-users" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">المستخدمون المسجلون</h2>
      <div id="admin-users" class="space-y-3"></div>
    </section>

    <section id="apanel-blog" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h2 class="font-bold text-base">إدارة المدونة وملفات SEO / GEO</h2>
          <p class="text-xs text-slate-500">المقالات تُضاف تلقائياً إلى Sitemap وllms.txt لظهورها في Google ومحركات الذكاء الاصطناعي</p>
        </div>
        <div class="flex flex-wrap gap-2 text-xs font-bold">
          <a href="/blog" target="_blank" class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">المدونة ↗</a>
          <a href="/sitemap.xml" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800">sitemap.xml ↗</a>
          <a href="/llms.txt" target="_blank" class="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-800">llms.txt ↗</a>
          <a href="/robots.txt" target="_blank" class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">robots.txt ↗</a>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-2 bg-indigo-50 p-3.5 rounded-2xl border border-indigo-200">
        <input id="ai-blog-topic" type="text" placeholder="اكتب موضوع مقال (مثال: أفضل طرق تسويق المطاعم في نواكشوط)" class="flex-1 px-3 py-2 text-xs bg-white border border-indigo-200 rounded-xl" />
        <button id="btn-ai-blog" class="bg-indigo-700 hover:bg-indigo-800 text-white font-bold px-4 py-2 rounded-xl text-xs whitespace-nowrap">كتابة مقال بالذكاء الاصطناعي ✨</button>
      </div>

      <form id="blog-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl border border-slate-200">
        <input id="bl-title" type="text" required placeholder="عنوان المقال" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
        <input id="bl-slug" type="text" required dir="ltr" placeholder="article-slug-en" class="px-3 py-2 text-xs border border-slate-300 rounded-xl" />
        <input id="bl-keywords" type="text" placeholder="كلمات مفتاحية (SEO)" class="sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl" />
        <input id="bl-excerpt" type="text" required placeholder="ملخص قصير للمقال" class="sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl" />
        <textarea id="bl-content" rows="4" required placeholder="نص المقال الكامل..." class="sm:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-xl"></textarea>
        <button type="submit" class="sm:col-span-2 bg-neutral-950 text-white font-bold py-2.5 rounded-xl text-xs">نشر المقال</button>
      </form>

      <div id="admin-posts" class="space-y-2.5"></div>
    </section>

    <section id="apanel-settings" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">حدود الخطة المجانية وإعدادات المنصة</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2"><label class="block text-xs font-semibold text-slate-600 mb-1">إعلان عام أعلى لوحة تحكم المشتركين</label><input id="set-banner" type="text" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div class="sm:col-span-2"><label class="block text-xs font-semibold text-slate-600 mb-1">رمز تحقق Google Search Console (قيمة content في meta tag)</label><input id="set-gsc" type="text" dir="ltr" placeholder="مثال: abc123xyz..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div><label class="block text-xs font-semibold text-slate-600 mb-1">سعر باقة Pro</label><input id="set-price" type="text" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div><label class="block text-xs font-semibold text-slate-600 mb-1">رقم الدفع</label><input id="set-payphone" type="text" dir="ltr" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div><label class="block text-xs font-semibold text-slate-600 mb-1">أقصى مواقع للمجاني</label><input id="set-max-sites" type="number" min="1" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div><label class="block text-xs font-semibold text-slate-600 mb-1">أقصى عناصر للمجاني</label><input id="set-max-items" type="number" min="1" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
        <div><label class="block text-xs font-semibold text-slate-600 mb-1">أقصى مرات AI للمجاني</label><input id="set-max-ai" type="number" min="0" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" /></div>
      </div>
            <div class="pt-4 border-t border-slate-200 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm">روابط حسابات المنصة الرسمية (تيك توك، فيسبوك، واتساب...)</h3>
          <button type="button" id="btn-add-psocial" class="text-xs font-bold bg-neutral-950 text-white px-3 py-1.5 rounded-lg">+ إضافة منصة</button>
        </div>
        <div id="admin-psocials" class="space-y-2"></div>
      </div>
      <button id="btn-save-settings" class="bg-neutral-950 hover:bg-neutral-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ الإعدادات</button>
    </section>
  </main>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    let token = '', allSites = [];

    let platformSocials = [];
    function renderPlatformSocials() {
      const wrap = document.getElementById('admin-psocials');
      if (!wrap) return;
      wrap.innerHTML = platformSocials.map((item, idx) =>
        '<div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">' +
          '<input type="text" value="' + (item.name || '').replace(/"/g, '&quot;') + '" oninput="platformSocials[' + idx + '].name=this.value" placeholder="اسم المنصة (مثلاً: تيك توك)" class="sm:col-span-4 px-3 py-2 text-xs border border-slate-300 rounded-xl" />' +
          '<input type="text" dir="ltr" value="' + (item.url || '').replace(/"/g, '&quot;') + '" oninput="platformSocials[' + idx + '].url=this.value" placeholder="https://..." class="sm:col-span-7 px-3 py-2 text-xs border border-slate-300 rounded-xl" />' +
          '<button type="button" onclick="platformSocials.splice(' + idx + ',1);renderPlatformSocials()" class="text-rose-600 text-xs font-bold">حذف</button>' +
        '</div>'
      ).join('') || '<div class="text-xs text-slate-400">لا توجد روابط مضافة</div>';
    }
    document.getElementById('btn-add-psocial').onclick = () => { platformSocials.push({ name: '', url: '' }); renderPlatformSocials(); };

    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}
    function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.remove('hidden'); setTimeout(() => el.classList.add('hidden'), 2600); }

    document.querySelectorAll('.atab').forEach(b => b.onclick = () => {
      document.querySelectorAll('.apanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('apanel-' + b.dataset.atab).classList.remove('hidden');
      document.querySelectorAll('.atab').forEach(x => { x.className = 'atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ' + (x === b ? 'bg-neutral-950 text-white' : 'text-neutral-600'); });
    });

    async function api(path, opts = {}) {
      const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (token) headers['Authorization'] = 'Bearer ' + token;
      const res = await fetch(path, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'غير مصرح لك بالوصول');
      return data;
    }

    function renderSitesList() {
      const q = (document.getElementById('site-search').value || '').toLowerCase(), f = document.getElementById('site-filter').value;
      const filtered = allSites.filter(s => (!q || s.title.toLowerCase().includes(q) || s.subdomain.toLowerCase().includes(q) || s.owner_email.toLowerCase().includes(q)) && (f === 'all' || (f === 'pro' && s.plan === 'pro') || (f === 'free' && s.plan !== 'pro') || (f === 'inactive' && !s.is_active)));
      document.getElementById('admin-sites').innerHTML = filtered.map(s =>
        '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">' +
          '<div><div class="font-bold text-sm">' + s.title + ' <span class="text-xs text-slate-500" dir="ltr">(' + s.subdomain + '.' + ROOT + ')</span></div><div class="text-xs text-slate-500 mt-0.5">المالك: ' + s.owner_email + ' • الزيارات: <strong>' + (s.views_count || 0) + '</strong> • الباقة: <strong>' + s.plan + '</strong></div></div>' +
          '<div class="flex flex-wrap items-center gap-2"><button onclick="togglePlan(\\'' + s.id + '\\', \\'' + (s.plan === 'pro' ? 'free' : 'pro') + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800">' + (s.plan === 'pro' ? 'تحويل لمجاني' : 'ترقية إلى Pro') + '</button><button onclick="toggleActive(\\'' + s.id + '\\', ' + (s.is_active ? 0 : 1) + ')" class="text-xs font-bold px-3 py-1.5 rounded-lg ' + (s.is_active ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-700') + '">' + (s.is_active ? 'إيقاف' : 'تفعيل') + '</button><button onclick="deleteSite(\\'' + s.id + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">حذف</button></div>' +
        '</div>'
      ).join('') || '<div class="text-sm text-slate-400">لا توجد نتائج.</div>';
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
          { label: 'باقة Pro', val: data.stats.proSites }, { label: 'طلبات ترقية', val: data.stats.pendingUpgrades }
        ].map(s => '<div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm"><div class="text-[11px] text-slate-500">' + s.label + '</div><div class="text-xl font-extrabold text-emerald-700 mt-0.5">' + s.val + '</div></div>').join('');

        document.getElementById('admin-upgrades').innerHTML = (data.upgrades || []).map(u =>
          '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3"><div class="text-xs space-y-1"><div class="font-bold text-sm">' + u.site_title + ' <span dir="ltr">(' + u.subdomain + '.' + ROOT + ')</span></div><div>المستخدم: ' + u.user_email + ' • الهاتف: <span dir="ltr">' + u.phone + '</span></div><div>الدفع: <strong>' + u.payment_method + '</strong> • المرجع: <strong>' + u.transaction_ref + '</strong></div></div>' +
          (u.status === 'pending' ? '<div class="flex gap-2"><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'approved\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-neutral-950 text-white">موافقة Pro</button><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'rejected\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">رفض</button></div>' : '<span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100">' + u.status + '</span>') + '</div>'
        ).join('') || '<div class="text-sm text-slate-400">لا توجد طلبات ترقية.</div>';

        renderSitesList();

        document.getElementById('admin-users').innerHTML = (data.users || []).map(u =>
          '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"><div><div class="font-bold text-sm">' + u.name + '</div><div class="text-slate-500">' + u.email + ' • المواقع: <strong>' + u.site_count + '</strong></div></div><div class="flex gap-2"><button onclick="upgradeUserSites(\\'' + u.id + '\\')" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 font-bold">ترقية مواقعه Pro</button><button onclick="banUser(\\'' + u.id + '\\', ' + (u.is_banned ? 0 : 1) + ')" class="px-3 py-1.5 rounded-lg font-bold ' + (u.is_banned ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700') + '">' + (u.is_banned ? 'فك الحظر' : 'حظر') + '</button></div></div>'
        ).join('');

        document.getElementById('admin-posts').innerHTML = (data.posts || []).map(p =>
          '<div class="p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs"><div><a href="/blog/' + p.slug + '" target="_blank" class="font-bold text-sm text-emerald-800 hover:underline">' + p.title + '</a><div class="text-slate-500" dir="ltr">/blog/' + p.slug + '</div></div><button onclick="deletePost(\\'' + p.id + '\\')" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 font-bold">حذف</button></div>'
        ).join('') || '<div class="text-xs text-slate-400">لا توجد مقالات بعد.</div>';

        const s = data.settings || {};
        document.getElementById('set-banner').value = s.global_banner || '';
        document.getElementById('set-gsc').value = s.google_site_verification || '';
        document.getElementById('set-price').value = s.pro_price_mru || '500 MRU / شهر';
        document.getElementById('set-payphone').value = s.payment_phone || '+22237239866';
        document.getElementById('set-max-sites').value = s.free_max_sites || '2';
        document.getElementById('set-max-items').value = s.free_max_items || '6';
        document.getElementById('set-max-ai').value = s.free_max_ai || '3';
        try { platformSocials = JSON.parse(s.platform_socials || '[]'); } catch { platformSocials = []; }
        if (!Array.isArray(platformSocials) || !platformSocials.length) platformSocials = [{name:'تيك توك',url:'https://tiktok.com/@elkafi.app'},{name:'فيسبوك',url:'https://www.facebook.com/share/1DfHX5m6Pq/'},{name:'واتساب',url:'https://wa.me/message/QFMIRO5HVSGTN1'}];
        renderPlatformSocials();
      } catch (e) { err.textContent = e.message + ' — سجّل الدخول أولاً بالبريد الإداري.'; err.classList.remove('hidden'); }
    }

    window.togglePlan = async (id, plan) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ plan }) }); toast('تم التحديث'); loadAdmin(); };
    window.toggleActive = async (id, is_active) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ is_active }) }); toast('تم التحديث'); loadAdmin(); };
    window.deleteSite = async (id) => { await api('/api/admin/sites/' + id, { method: 'DELETE' }); toast('تم الحذف'); loadAdmin(); };
    window.handleUpgrade = async (id, status) => { await api('/api/admin/upgrades/' + id, { method: 'PATCH', body: JSON.stringify({ status }) }); toast('تمت المعالجة'); loadAdmin(); };
    window.banUser = async (id, is_banned) => { await api('/api/admin/users/' + id, { method: 'PATCH', body: JSON.stringify({ is_banned }) }); toast('تم التحديث'); loadAdmin(); };
    window.upgradeUserSites = async (id, plan) => { await api('/api/admin/users/' + id + '/upgrade-all', { method: 'POST', body: JSON.stringify({ plan }) }); toast('تم تحديث باقة المستخدم وكل مواقعه'); loadAdmin(); };
    window.deletePost = async (id) => { await api('/api/admin/blog/' + id, { method: 'DELETE' }); toast('تم حذف المقال'); loadAdmin(); };

    document.getElementById('btn-ai-blog').onclick = async () => {
      const topic = document.getElementById('ai-blog-topic').value.trim();
      if (!topic) { toast('اكتب موضوع المقال أولاً'); return; }
      const btn = document.getElementById('btn-ai-blog'); btn.disabled = true; btn.textContent = 'جارٍ الكتابة...';
      try {
        await api('/api/admin/blog/ai', { method: 'POST', body: JSON.stringify({ topic }) });
        document.getElementById('ai-blog-topic').value = '';
        toast('تم توليد ونشر المقال بنجاح ✨'); loadAdmin();
      } catch (e) { toast(e.message); } finally { btn.disabled = false; btn.textContent = 'كتابة مقال بالذكاء الاصطناعي ✨'; }
    };

    document.getElementById('blog-form').onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api('/api/admin/blog', { method: 'POST', body: JSON.stringify({ title: document.getElementById('bl-title').value.trim(), slug: document.getElementById('bl-slug').value.trim(), keywords: document.getElementById('bl-keywords').value.trim(), excerpt: document.getElementById('bl-excerpt').value.trim(), content: document.getElementById('bl-content').value.trim() }) });
        e.target.reset(); toast('تم نشر المقال'); loadAdmin();
      } catch (err) { toast(err.message); }
    };

    document.getElementById('btn-save-settings').onclick = async () => {
      await api('/api/admin/settings', { method: 'PUT', body: JSON.stringify({ global_banner: document.getElementById('set-banner').value.trim(), google_site_verification: document.getElementById('set-gsc').value.trim(), pro_price_mru: document.getElementById('set-price').value.trim(), payment_phone: document.getElementById('set-payphone').value.trim(), free_max_sites: document.getElementById('set-max-sites').value.trim(), free_max_items: document.getElementById('set-max-items').value.trim(), free_max_ai: document.getElementById('set-max-ai').value.trim(), platform_socials: JSON.stringify(platformSocials.filter(x => x.name && x.url)) }) });
      toast('تم حفظ الإعدادات');
    };
    loadAdmin();
  </script>
</body>
</html>`;
}
