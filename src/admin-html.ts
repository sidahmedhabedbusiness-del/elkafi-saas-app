export function renderAdminHtml(rootDomain: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>إدارة المنصة (Super Admin) — ${rootDomain}</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen">
  <header class="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-20">
    <div class="px-4 py-3.5 flex items-center justify-between max-w-6xl mx-auto">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-extrabold">ك</div>
        <div class="font-extrabold text-base text-slate-900">لوحة المالك (Super Admin)</div>
      </div>
      <a href="/" class="text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition">العودة للمنصة</a>
    </div>
  </header>

  <main class="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <div id="admin-err" class="hidden bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-sm font-semibold"></div>
    <div id="admin-stats" class="grid grid-cols-2 sm:grid-cols-4 gap-3"></div>
    <section class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <h2 class="font-bold text-base">جميع المواقع المسجلة</h2>
      <div id="admin-sites" class="space-y-3"></div>
    </section>
  </main>

  <script>
    const ROOT = '${rootDomain}';
    let token = '';
    try { token = localStorage.getItem('elkafi_token') || ''; } catch {}

    async function api(path, opts = {}) {
      const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
      if (token) headers['Authorization'] = 'Bearer ' + token;
      const res = await fetch(path, { ...opts, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'غير مصرح لك بالوصول');
      return data;
    }

    async function loadAdmin() {
      const err = document.getElementById('admin-err');
      try {
        const data = await api('/api/admin/overview');
        document.getElementById('admin-stats').innerHTML = [
          { label: 'المستخدمون', val: data.stats.users },
          { label: 'المواقع', val: data.stats.sites },
          { label: 'الطلبات الواردة', val: data.stats.leads },
          { label: 'باقة Pro', val: data.stats.proSites }
        ].map(s => '<div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm"><div class="text-xs text-slate-500">' + s.label + '</div><div class="text-2xl font-extrabold text-emerald-700 mt-1">' + s.val + '</div></div>').join('');

        document.getElementById('admin-sites').innerHTML = (data.sites || []).map(s =>
          '<div class="p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">' +
            '<div>' +
              '<div class="font-bold text-sm">' + s.title + ' <span class="text-xs text-slate-500" dir="ltr">(' + s.subdomain + '.' + ROOT + ')</span></div>' +
              '<div class="text-xs text-slate-500 mt-0.5">المالك: ' + s.owner_email + ' • الزيارات: <strong>' + (s.views_count || 0) + '</strong> • الباقة: <strong>' + s.plan + '</strong></div>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button onclick="togglePlan(\\'' + s.id + '\\', \\'' + (s.plan === 'pro' ? 'free' : 'pro') + '\\')" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800">' + (s.plan === 'pro' ? 'تحويل لمجاني' : 'ترقية إلى Pro') + '</button>' +
              '<button onclick="toggleActive(\\'' + s.id + '\\', ' + (s.is_active ? 0 : 1) + ')" class="text-xs font-bold px-3 py-1.5 rounded-lg ' + (s.is_active ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700') + '">' + (s.is_active ? 'إيقاف' : 'تفعيل') + '</button>' +
            '</div>' +
          '</div>'
        ).join('') || '<div class="text-sm text-slate-400">لا توجد مواقع مسجلة بعد.</div>';
      } catch (e) {
        err.textContent = e.message + ' — سجّل الدخول أولاً في الصفحة الرئيسية بالبريد الإداري.';
        err.classList.remove('hidden');
      }
    }

    window.togglePlan = async (id, plan) => {
      await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ plan }) });
      loadAdmin();
    };
    window.toggleActive = async (id, is_active) => {
      await api('/api/admin/sites/' + id, { method: 'PATCH', body: JSON.stringify({ is_active }) });
      loadAdmin();
    };

    loadAdmin();
  </script>
</body>
</html>`;
}
