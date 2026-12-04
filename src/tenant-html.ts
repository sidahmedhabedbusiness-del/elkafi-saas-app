export interface SiteRecord {
  id: string;
  subdomain: string;
  title: string;
  category: string;
  whatsapp: string;
  hero_title: string;
  hero_sub: string;
  about_text: string;
  theme_json: string;
  sections_json: string;
  plan: string;
}

export interface SiteItemRecord {
  id: string;
  name: string;
  price: string;
  badge: string;
  description: string;
}

const COLOR_MAP: Record<string, string> = {
  emerald: '#047857',
  indigo: '#4338ca',
  amber: '#b45309',
  rose: '#be123c',
  slate: '#0f172a',
};

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function renderTenantSiteHtml(site: SiteRecord, items: SiteItemRecord[], rootDomain: string): string {
  let theme = { color: 'emerald', mode: 'light', dir: 'rtl' };
  let sections = { items: true, about: true, form: true };
  try { theme = { ...theme, ...JSON.parse(site.theme_json || '{}') }; } catch {}
  try { sections = { ...sections, ...JSON.parse(site.sections_json || '{}') }; } catch {}

  const primaryHex = COLOR_MAP[theme.color] || COLOR_MAP.emerald;
  const isDark = theme.mode === 'dark';
  const isLtr = theme.dir === 'ltr';
  const lang = isLtr ? 'fr' : 'ar';

  const bgMain = isDark ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900';
  const bgHero = isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-100';
  const bgCard = isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-600';
  const borderCol = isDark ? 'border-slate-800' : 'border-slate-200';
  const inputCls = isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900';

  const waClean = (site.whatsapp || '').replace(/[^0-9]/g, '');
  const labels = isLtr
    ? {
        services: 'Produits & Services',
        about: 'À propos',
        contact: 'Envoyer une demande',
        orderWa: 'Commander via WhatsApp',
        namePh: 'Nom complet',
        phonePh: 'Téléphone / WhatsApp',
        msgPh: 'Détails de votre demande...',
        sendBtn: 'Envoyer',
        sentOk: 'Votre demande a été envoyée avec succès.',
        powered: 'Propulsé par Al-Kafi',
      }
    : {
        services: 'الخدمات والمنتجات',
        about: 'نبذة عنّا',
        contact: 'أرسل طلباً أو احجز الآن',
        orderWa: 'اطلب عبر واتساب',
        namePh: 'الاسم الكامل',
        phonePh: 'رقم الهاتف / واتساب',
        msgPh: 'تفاصيل الطلب أو الاستفسار...',
        sendBtn: 'إرسال الطلب',
        sentOk: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً.',
        powered: 'مصنوع عبر منصة الكافي',
      };

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${esc(theme.dir)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(site.title)}</title>
  <meta name="description" content="${esc(site.hero_sub || site.title)}" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="${bgMain} min-h-screen flex flex-col">
  <header class="px-6 py-4 border-b ${borderCol} flex items-center justify-between max-w-6xl w-full mx-auto">
    <div class="font-extrabold text-lg sm:text-xl" style="color:${primaryHex}">${esc(site.title)}</div>
    <a href="#order-form" class="text-xs sm:text-sm font-bold px-4 py-2 rounded-xl text-white transition" style="background:${primaryHex}">${labels.orderWa}</a>
  </header>

  <section class="px-6 py-12 sm:py-16 text-center border-b ${bgHero}">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug mb-3">${esc(site.hero_title)}</h1>
      <p class="text-sm sm:text-base ${textMuted}">${esc(site.hero_sub)}</p>
    </div>
  </section>

  <main class="p-6 space-y-12 flex-1 max-w-5xl w-full mx-auto">
    ${
      sections.items && items.length > 0
        ? `<section>
            <h2 class="text-xl font-bold mb-5">${labels.services}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${items
                .map((item) => {
                  const waLink = waClean
                    ? `https://wa.me/${waClean}?text=${encodeURIComponent(`مرحباً، أود طلب: ${item.name} (${item.price})`)}`
                    : '#order-form';
                  return `<div class="p-5 rounded-2xl border ${bgCard} flex flex-col justify-between gap-4">
                    <div>
                      <div class="flex items-start justify-between gap-2">
                        <h3 class="font-bold text-base">${esc(item.name)}</h3>
                        ${item.badge ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white shrink-0" style="background:${primaryHex}">${esc(item.badge)}</span>` : ''}
                      </div>
                      <p class="text-xs sm:text-sm ${textMuted} mt-2 leading-relaxed">${esc(item.description)}</p>
                    </div>
                    <div class="flex items-center justify-between pt-3 border-t ${borderCol}">
                      <span class="font-extrabold text-sm" dir="ltr" style="color:${primaryHex}">${esc(item.price)}</span>
                      <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-1.5 rounded-lg text-white" style="background:${primaryHex}">${labels.orderWa}</a>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>
          </section>`
        : ''
    }

    ${
      sections.about && site.about_text
        ? `<section class="p-6 rounded-2xl border ${bgCard}">
            <h2 class="text-lg font-bold mb-2">${labels.about}</h2>
            <p class="text-sm ${textMuted} leading-relaxed">${esc(site.about_text)}</p>
          </section>`
        : ''
    }

    ${
      sections.form
        ? `<section id="order-form" class="p-6 rounded-2xl border ${bgCard}">
            <h2 class="text-lg font-bold mb-4">${labels.contact}</h2>
            <form id="lead-form" class="space-y-3.5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input id="lead-name" type="text" required placeholder="${labels.namePh}" class="px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}" />
                <input id="lead-phone" type="text" required dir="ltr" placeholder="${labels.phonePh}" class="px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}" />
              </div>
              <textarea id="lead-msg" rows="3" required placeholder="${labels.msgPh}" class="w-full px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}"></textarea>
              <button type="submit" class="px-6 py-2.5 rounded-xl text-white text-sm font-bold transition" style="background:${primaryHex}">${labels.sendBtn}</button>
              <p id="lead-status" class="text-xs font-semibold hidden"></p>
            </form>
          </section>`
        : ''
    }
  </main>

  <footer class="px-6 py-5 border-t ${borderCol} flex flex-wrap items-center justify-between gap-2 text-xs ${textMuted} max-w-6xl w-full mx-auto">
    <span>© ${new Date().getFullYear()} ${esc(site.title)}</span>
    ${site.plan === 'free' ? `<a href="https://${esc(rootDomain)}" class="font-semibold hover:underline">${labels.powered} • ${esc(rootDomain)}</a>` : ''}
  </footer>

  <script>
    const form = document.getElementById('lead-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const statusEl = document.getElementById('lead-status');
        statusEl.classList.remove('hidden', 'text-emerald-600', 'text-rose-600');
        try {
          const res = await fetch('/api/public/lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              customer_name: document.getElementById('lead-name').value.trim(),
              customer_phone: document.getElementById('lead-phone').value.trim(),
              message: document.getElementById('lead-msg').value.trim()
            })
          });
          if (!res.ok) throw new Error();
          form.reset();
          statusEl.textContent = '${labels.sentOk}';
          statusEl.classList.add('text-emerald-600');
        } catch {
          statusEl.textContent = 'حدث خطأ أثناء الإرسال، حاول مرة أخرى.';
          statusEl.classList.add('text-rose-600');
        }
      });
    }
  </script>
</body>
</html>`;
}
