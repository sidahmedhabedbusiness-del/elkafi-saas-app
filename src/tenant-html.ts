export interface SiteRecord {
  id: string;
  subdomain: string;
  title: string;
  category: string;
  whatsapp: string;
  logo_url: string;
  hero_title: string;
  hero_sub: string;
  about_text: string;
  theme_json: string;
  sections_json: string;
  social_json: string;
  plan: string;
  is_active?: number;
}

export interface SiteItemRecord {
  id: string;
  name: string;
  price: string;
  badge: string;
  description: string;
  image_url?: string;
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

function safeUrl(val: unknown): string {
  const s = String(val ?? '').trim();
  return s.startsWith('https://') || s.startsWith('http://') ? esc(s) : '';
}

export function renderTenantSiteHtml(site: SiteRecord, items: SiteItemRecord[], rootDomain: string): string {
  let theme = { color: 'emerald', mode: 'light', dir: 'rtl' };
  let sections = { items: true, about: true, form: true };
  let social: { facebook?: string; instagram?: string; maps?: string } = {};
  try { theme = { ...theme, ...JSON.parse(site.theme_json || '{}') }; } catch {}
  try { sections = { ...sections, ...JSON.parse(site.sections_json || '{}') }; } catch {}
  try { social = { ...social, ...JSON.parse(site.social_json || '{}') }; } catch {}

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
  const logoSrc = safeUrl(site.logo_url);

  const catTitlesAr: Record<string, { items: string; cta: string; form: string }> = {
    store: { items: 'المنتجات المتوفرة', cta: 'اطلب عبر واتساب', form: 'اطلب الآن بسرعة' },
    clinic: { items: 'الخدمات الطبية والعيادات', cta: 'احجز موعداً', form: 'حجز موعد إلكتروني' },
    restaurant: { items: 'قائمة الطعام والمشروبات', cta: 'اطلب الوجبة', form: 'طلب توصيل أو حجز طاولة' },
    agency: { items: 'الخدمات والبرامج التدريبية', cta: 'تواصل معنا', form: 'أرسل استفسارك' },
  };
  const catTitlesFr: Record<string, { items: string; cta: string; form: string }> = {
    store: { items: 'Produits disponibles', cta: 'Commander', form: 'Passer une commande' },
    clinic: { items: 'Services médicaux', cta: 'Prendre RDV', form: 'Réserver un rendez-vous' },
    restaurant: { items: 'Notre Menu', cta: 'Commander', form: 'Commander ou réserver' },
    agency: { items: 'Nos Services', cta: 'Contacter', form: 'Envoyer une demande' },
  };
  const catText = (isLtr ? catTitlesFr : catTitlesAr)[site.category] || (isLtr ? catTitlesFr.store : catTitlesAr.store);

  const labels = isLtr
    ? {
        about: 'À propos',
        namePh: 'Nom complet',
        phonePh: 'Téléphone / WhatsApp',
        msgPh: 'Détails...',
        sendBtn: 'Envoyer',
        sentOk: 'Votre demande a été envoyée avec succès.',
        powered: 'Propulsé par Al-Kafi',
      }
    : {
        about: 'نبذة عنّا',
        namePh: 'الاسم الكامل',
        phonePh: 'رقم الهاتف / واتساب',
        msgPh: 'تفاصيل الطلب أو الموعد...',
        sendBtn: 'إرسال الطلب',
        sentOk: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً.',
        powered: 'مصنوع عبر منصة الكافي',
      };

  const socialLinks = [
    safeUrl(social.facebook) ? `<a href="${safeUrl(social.facebook)}" target="_blank" rel="noopener noreferrer" class="hover:underline">Facebook</a>` : '',
    safeUrl(social.instagram) ? `<a href="${safeUrl(social.instagram)}" target="_blank" rel="noopener noreferrer" class="hover:underline">Instagram</a>` : '',
    safeUrl(social.maps) ? `<a href="${safeUrl(social.maps)}" target="_blank" rel="noopener noreferrer" class="hover:underline">الموقع على الخريطة</a>` : '',
  ].filter(Boolean).join(' • ');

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
    <div class="flex items-center gap-3">
      ${logoSrc ? `<img src="${logoSrc}" alt="${esc(site.title)}" class="w-9 h-9 rounded-xl object-cover border ${borderCol}" />` : ''}
      <span class="font-extrabold text-lg sm:text-xl" style="color:${primaryHex}">${esc(site.title)}</span>
    </div>
    <a href="#order-form" class="text-xs sm:text-sm font-bold px-4 py-2 rounded-xl text-white transition" style="background:${primaryHex}">${catText.cta}</a>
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
            <h2 class="text-xl font-bold mb-5">${catText.items}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${items
                .map((item) => {
                  const imgSrc = safeUrl(item.image_url);
                  const waLink = waClean
                    ? `https://wa.me/${waClean}?text=${encodeURIComponent(`مرحباً، بخصوص: ${item.name} (${item.price})`)}`
                    : '#order-form';
                  return `<div class="rounded-2xl border ${bgCard} overflow-hidden flex flex-col justify-between">
                    ${imgSrc ? `<img src="${imgSrc}" alt="${esc(item.name)}" class="w-full h-44 object-cover" />` : ''}
                    <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div class="flex items-start justify-between gap-2">
                          <h3 class="font-bold text-base">${esc(item.name)}</h3>
                          ${item.badge ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white shrink-0" style="background:${primaryHex}">${esc(item.badge)}</span>` : ''}
                        </div>
                        <p class="text-xs sm:text-sm ${textMuted} mt-2 leading-relaxed">${esc(item.description)}</p>
                      </div>
                      <div class="flex items-center justify-between pt-3 border-t ${borderCol}">
                        <span class="font-extrabold text-sm" dir="ltr" style="color:${primaryHex}">${esc(item.price)}</span>
                        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-1.5 rounded-lg text-white" style="background:${primaryHex}">${catText.cta}</a>
                      </div>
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
            <h2 class="text-lg font-bold mb-4">${catText.form}</h2>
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
    ${socialLinks ? `<div>${socialLinks}</div>` : ''}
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
