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
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
    <div class="px-4 py-3.5 flex items-center justify-between max-w-6xl mx-auto">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-extrabold">ك</div>
        <div class="font-extrabold text-sm sm:text-base text-slate-900">لوحة المطور (Super Admin)</div>
      </div>
      <a href="/" class="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition">العودة للمنصة</a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <div id="admin-err" class="hidden bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-sm font-semibold"></div>
    <div id="admin-stats" class="grid grid-cols-2 sm:grid-cols-6 gap-3"></div>

    <!-- Admin Tabs -->
    <div class="flex gap-1.5 overflow-x-auto bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
      <button data-atab="upgrades" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap bg-emerald-700 text-white">طلبات الترقية</button>
      <button data-atab="sites" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إدارة المواقع</button>
      <button data-atab="users" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إدارة المستخدمين</button>
      <button data-atab="settings" class="atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap text-slate-600">إعدادات وحدود المنصة</button>
    </div>

    <!-- Panel: Upgrade Requests -->
    <section id="apanel-upgrades" class="apanel bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">طلبات الترقية إلى باقة Pro</h2>
      <div id="admin-upgrades" class="space-y-3"></div>
    </section>

    <!-- Panel: Sites -->
    <section id="apanel-sites" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="font-bold text-base">جميع المواقع المسجلة</h2>
        <div class="flex gap-2 flex-1 max-w-md">
          <input id="site-search" type="text" placeholder="ابحث بالاسم أو النطاق أو البريد..." class="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-xl" />
          <select id="site-filter" class="px-2.5 py-1.5 text-xs border border-slate-300 rounded-xl bg-white font-bold">
            <option value="all">الكل</option>
            <option value="pro">Pro</option>
            <option value="free">Free</option>
            <option value="inactive">موقوف</option>
          </select>
        </div>
      </div>
      <div id="admin-sites" class="space-y-3"></div>
    </section>

    <!-- Panel: Users -->
    <section id="apanel-users" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">المستخدمون المسجلون</h2>
      <div id="admin-users" class="space-y-3"></div>
    </section>

    <!-- Panel: Platform Settings & Limits -->
    <section id="apanel-settings" class="apanel hidden bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">حدود الخطة المجانية وإعدادات المنصة</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label class="block text-xs font-semibold text-slate-600 mb-1">إعلان عام أعلى لوحة تحكم المشتركين (اتركه فارغاً للإخفاء)</label>
          <input id="set-banner" type="text" placeholder="مثال: عرض خاص على باقة Pro..." class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">سعر باقة Pro المعروض</label>
          <input id="set-price" type="text" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">رقم الدفع (بنكيلي / سداد / مصرفي)</label>
          <input id="set-payphone" type="text" dir="ltr" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">أقصى عدد مواقع للمجاني</label>
          <input id="set-max-sites" type="number" min="1" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">أقصى عدد عناصر للمجاني</label>
          <input id="set-max-items" type="number" min="1" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">أقصى مرات ذكاء اصطناعي للمجاني</label>
          <input id="set-max-ai" type="number" min="0" class="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl" />
        </div>
      </div>
      <button id="btn-save-settings" class="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-xl text-sm">حفظ الإعدادات والحدود</button>
    </section>
  </main>

  <div id="toast" class="fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg hidden"></div>

  <script>
    const ROOT = '${rootDomain}';
    let token = '', allSites = [];
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}

    function toast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg; el.classList.remove('hidden');
      setTimeout(() => el.classList.add('hidden'), 2500);
    }

    document.querySelectorAll('.atab').forEach(b => b.onclick = () => {
      document.querySelectorAll('.apanel').forEach(p => p.classList.add('hidden'));
      document.getElementById('apanel-' + b.dataset.atab).classList.remove('hidden');
      document.querySelectorAll('.atab').forEach(x => {
        x.className = 'atab px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ' + (x === b ? 'bg-emerald-700 text-white' : 'text-slate-600');
      });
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
      const q = (document.getElementById('site-search').value || '').toLowerCase();
      const f = document.getElementById('site-filter').value;
      const filtered = allSites.filter(s => {
        const matchQ = !q || s.title.toLowerCase().includes(q) || s.subdomain.toLowerCase().includes(q) || s.owner_email.toLowerCase().includes(q);
        const matchF = f === 'all' || (f === 'pro' && s.plan === 'pro') || (f === 'free' && s.plan !== 'pro') || (f === 'inactive' && !s.is_active);
        return matchQ && matchF;
      });
      document.getElementById('admin-sites').innerHTML = filtered.map(s =>
        '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">' +
          '<div>' +
            '<div class="font-bold text-sm">' + s.title + ' <span class="text-xs text-slate-500" dir="ltr">(' + s.subdomain + '.' + ROOT + ')</span></div>' +
            '<div class="text-xs text-slate-500 mt-0.5">المالك: ' + s.owner_email + ' • الزيارات: <strong>' + (s.views_count || 0) + '</strong> • الباقة: <strong>' + s.plan + '</strong></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<button onclick="togglePlan(\\'' + s.id + '\\', \\'' + (s.plan === 'pro' ? 'free' : 'pro') + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800">' + (s.plan === 'pro' ? 'تحويل لمجاني' : 'ترقية إلى Pro') + '</button>' +
            '<button onclick="toggleActive(\\'' + s.id + '\\', ' + (s.is_active ? 0 : 1) + ')" class="text-xs font-bold px-3 py-1.5 rounded-lg ' + (s.is_active ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-700') + '">' + (s.is_active ? 'إيقاف' : 'تفعيل') + '</button>' +
            '<button onclick="deleteSite(\\'' + s.id + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">حذف</button>' +
          '</div>' +
        '</div>'
      ).join('') || '<div class="text-sm text-slate-400">لا توجد نتائج مطابقة.</div>';
    }

    document.getElementById('site-search').oninput = renderSitesList;
    document.getElementById('site-filter').onchange = renderSitesList;

    async function loadAdmin() {
      const err = document.getElementById('admin-err');
      try {
        const data = await api('/api/admin/overview');
        allSites = data.sites || [];
        document.getElementById('admin-stats').innerHTML = [
          { label: 'المستخدمون', val: data.stats.users },
          { label: 'المواقع', val: data.stats.sites },
          { label: 'الزيارات', val: data.stats.totalViews },
          { label: 'الطلبات', val: data.stats.leads },
          { label: 'باقة Pro', val: data.stats.proSites },
          { label: 'طلبات ترقية', val: data.stats.pendingUpgrades }
        ].map(s => '<div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm"><div class="text-[11px] text-slate-500">' + s.label + '</div><div class="text-xl font-extrabold text-emerald-700 mt-0.5">' + s.val + '</div></div>').join('');

        document.getElementById('admin-upgrades').innerHTML = (data.upgrades || []).map(u =>
          '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="text-xs space-y-1">' +
              '<div class="font-bold text-sm">' + u.site_title + ' <span dir="ltr">(' + u.subdomain + '.' + ROOT + ')</span></div>' +
              '<div>المستخدم: ' + u.user_email + ' • الهاتف: <span dir="ltr">' + u.phone + '</span></div>' +
              '<div>الدفع: <strong>' + u.payment_method + '</strong> • المرجع: <strong>' + u.transaction_ref + '</strong> • الحالة: <strong>' + u.status + '</strong></div>' +
            '</div>' +
            (u.status === 'pending'
              ? '<div class="flex gap-2"><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'approved\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-700 text-white">موافقة وترقية Pro</button><button onclick="handleUpgrade(\\'' + u.id + '\\', \\'rejected\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700">رفض</button></div>'
              : '<span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100">' + u.status + '</span>') +
          '</div>'
        ).join('') || '<div class="text-sm text-slate-400">لا توجد طلبات ترقية حالياً.</div>';

        renderSitesList();

        document.getElementById('admin-users').innerHTML = (data.users || []).map(u =>
          '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">' +
            '<div><div class="font-bold text-sm">' + u.name + '</div><div class="text-slate-500">' + u.email + ' • المواقع: <strong>' + u.site_count + '</strong></div></div>' +
            '<div class="flex gap-2">' +
              '<button onclick="upgradeUserSites(\\'' + u.id + '\\')" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 font-bold">ترقية كل مواقعه لـ Pro</button>' +
              '<button onclick="banUser(\\'' + u.id + '\\', ' + (u.is_banned ? 0 : 1) + ')" class="px-3 py-1.5 rounded-lg font-bold ' + (u.is_banned ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700') + '">' + (u.is_banned ? 'فك الحظر' : 'حظر') + '</button>' +
            '</div>' +
          '</div>'
        ).join('');

        const s = data.settings || {};
        document.getElementById('set-banner').value = s.global_banner || '';
        document.getElementById('set-price').value = s.pro_price_mru || '500 MRU / شهر';
        document.getElementById('set-payphone').value = s.payment_phone || '+22237239866';
        document.getElementById('set-max-sites').value = s.free_max_sites || '2';
        document.getElementById('set-max-items').value = s.free_max_items || '6';
        document.getElementById('set-max-ai').value = s.free_max_ai || '3';
      } catch (e) {
        err.textContent = e.message + ' — سجّل الدخول أولاً بالبريد الإداري.';
        err.classList.remove('hidden');
      }
    }

    window.togglePlan = async (id, plan) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ plan }) }); toast('تم تحديث الباقة'); loadAdmin(); };
    window.toggleActive = async (id, is_active) => { await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ is_active }) }); toast('تم تحديث الحالة'); loadAdmin(); };
    window.deleteSite = async (id) => { await api('/api/admin/sites/' + id, { method: 'DELETE' }); toast('تم حذف الموقع'); loadAdmin(); };
    window.handleUpgrade = async (id, status) => { await api('/api/admin/upgrades/' + id, { method: 'PATCH', body: JSON.stringify({ status }) }); toast('تمت المعالجة'); loadAdmin(); };
    window.banUser = async (id, is_banned) => { await api('/api/admin/users/' + id, { method: 'PATCH', body: JSON.stringify({ is_banned }) }); toast('تم التحديث'); loadAdmin(); };
    window.upgradeUserSites = async (id) => { await api('/api/admin/users/' + id + '/upgrade-all', { method: 'POST' }); toast('تمت ترقية جميع مواقع المستخدم'); loadAdmin(); };

    document.getElementById('btn-save-settings').onclick = async () => {
      await api('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({
          global_banner: document.getElementById('set-banner').value.trim(),
          pro_price_mru: document.getElementById('set-price').value.trim(),
          payment_phone: document.getElementById('set-payphone').value.trim(),
          free_max_sites: document.getElementById('set-max-sites').value.trim(),
          free_max_items: document.getElementById('set-max-items').value.trim(),
          free_max_ai: document.getElementById('set-max-ai').value.trim()
        })
      });
      toast('تم حفظ إعدادات المنصة');
    };

    loadAdmin();
  </script>
</body>
</html>`;
}
