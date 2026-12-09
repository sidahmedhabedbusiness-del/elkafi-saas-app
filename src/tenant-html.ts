export interface SiteRecord {
  id: string;
  subdomain: string;
  custom_domain?: string;
  title: string;
  category: string;
  whatsapp: string;
  telegram_chat_id?: string;
  logo_url: string;
  video_url?: string;
  links_json?: string;
  announcement?: string;
  hero_title: string;
  hero_sub: string;
  about_text: string;
  theme_json: string;
  sections_json: string;
  social_json: string;
  plan: string;
  ai_uses?: number;
  views_count?: number;
  ads_enabled?: number;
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

const COLOR_MAP: Record<string, { hex: string; soft: string; grad: string }> = {
  emerald: { hex: '#047857', soft: 'rgba(4,120,87,0.10)', grad: 'linear-gradient(135deg,#047857,#0d9488)' },
  indigo: { hex: '#4338ca', soft: 'rgba(67,56,202,0.10)', grad: 'linear-gradient(135deg,#4338ca,#6366f1)' },
  amber: { hex: '#b45309', soft: 'rgba(180,83,9,0.10)', grad: 'linear-gradient(135deg,#b45309,#d97706)' },
  rose: { hex: '#be123c', soft: 'rgba(190,18,60,0.10)', grad: 'linear-gradient(135deg,#be123c,#e11d48)' },
  cyan: { hex: '#0e7490', soft: 'rgba(14,116,144,0.10)', grad: 'linear-gradient(135deg,#0e7490,#0284c7)' },
  slate: { hex: '#0f172a', soft: 'rgba(15,23,42,0.10)', grad: 'linear-gradient(135deg,#0f172a,#334155)' },
};


function safeHex(val: unknown): string {
  const s = String(val ?? '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(s) ? s : '';
}

function contrastText(hex: string): string {
  if (!hex) return '';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? '#0a0a0a' : '#ffffff';
}

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

function safeMediaUrl(val: unknown): string {
  const s = String(val ?? '').trim();
  if (s.startsWith('https://') || s.startsWith('http://') || s.startsWith('/media/') || s.startsWith('data:image/')) {
    return esc(s);
  }
  return '';
}

function extractYoutubeId(url: string | undefined): string {
  if (!url) return '';
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : '';
}

export function renderTenantSiteHtml(site: SiteRecord, items: SiteItemRecord[], rootDomain: string, adsInput: string | Record<string, string> = ''): string {
  let theme: any = { color: 'emerald', mode: 'light', dir: 'rtl', headerColor: '', footerColor: '', accentColor: '', bgColor: '' };
  let sections = { items: true, about: true, form: true };
  let social: { tiktok?: string; instagram?: string; facebook?: string; youtube?: string; maps?: string } = {};
  let creatorLinks: Array<{ label: string; url: string }> = [];
  try { theme = { ...theme, ...JSON.parse(site.theme_json || '{}') }; } catch {}
  try { sections = { ...sections, ...JSON.parse(site.sections_json || '{}') }; } catch {}
  try { social = { ...social, ...JSON.parse(site.social_json || '{}') }; } catch {}
  try { creatorLinks = JSON.parse(site.links_json || '[]'); } catch {}

    const adSlots: Record<string, string> = typeof adsInput === 'string' ? (adsInput ? { tenant_pre_about: adsInput } : {}) : (adsInput || {});
  const renderAdBox = (slotId: string, cls = '') => {
    const code = (adSlots[slotId] || '').trim();
    if (!code) return '';
    return `<aside id="elkafi-ad-${slotId}" aria-label="إعلان" class="rounded-2xl border ${borderCol} ${bgCard} p-3.5 shadow-sm ${isCreator ? 'max-w-2xl mx-auto' : ''} ${cls}">
      <div class="text-[10px] font-bold ${textMuted} mb-1.5"><span>إعلان</span></div>
      <div class="overflow-hidden rounded-xl">${code}</div>
    </aside>`;
  };
  const isPro = true;
  const colorKey = isPro ? theme.color : (theme.color === 'slate' ? 'slate' : 'emerald');
  const basePal = COLOR_MAP[colorKey] || COLOR_MAP.emerald;
  const customAccent = isPro ? safeHex(theme.accentColor) : '';
  const customHeader = isPro ? safeHex(theme.headerColor) : '';
  const customFooter = isPro ? safeHex(theme.footerColor) : '';
  const customBg = isPro ? safeHex(theme.bgColor) : '';
  const pal = {
    hex: customAccent || basePal.hex,
    soft: customAccent ? `${customAccent}18` : basePal.soft,
    grad: customAccent ? customAccent : basePal.grad,
  };
  const bodyCustomStyle = customBg ? `background:${customBg};color:${contrastText(customBg)};` : '';
  const headerCustomStyle = customHeader ? `background:${customHeader};color:${contrastText(customHeader)};border-color:transparent;` : '';
  const footerCustomStyle = customFooter ? `background:${customFooter};color:${contrastText(customFooter)};border-color:transparent;` : '';
  const isDark = theme.mode === 'dark';
  const isLtr = theme.dir === 'ltr';
  const lang = isLtr ? 'fr' : 'ar';
  const isCreator = site.category === 'creator';
  const isRestaurant = site.category === 'restaurant';
  const isPortfolio = site.category === 'portfolio';
  const hasCart = isPro && site.category === 'store';

  const bgMain = isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const bgHeader = isDark ? 'bg-slate-950/85 border-slate-800' : 'bg-white/85 border-slate-200';
  const bgCard = isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-600';
  const borderCol = isDark ? 'border-slate-800' : 'border-slate-200';
  const inputCls = isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900';

  const waClean = (site.whatsapp || '').replace(/[^0-9]/g, '');
  const logoSrc = safeMediaUrl(site.logo_url);
  const ogImg = logoSrc.startsWith('http') ? logoSrc : '';
  const ytId = extractYoutubeId(site.video_url);
  const canonicalUrl = `https://${site.custom_domain && isPro ? site.custom_domain : `${site.subdomain}.${rootDomain}`}/`;

  const catTitlesAr: Record<string, { badge: string; items: string; cta: string; form: string }> = {
    store: { badge: 'متجر إلكتروني', items: 'المنتجات المتوفرة', cta: hasCart ? 'أضف للسلة' : 'اطلب عبر واتساب', form: 'إتمام الطلب أو الاستفسار' },
    creator: { badge: 'صانع محتوى', items: 'باقات الإعلان والمنتجات الرقمية', cta: 'طلب الباقة', form: 'تواصل للإعلانات والتعاون' },
    restaurant: { badge: 'مطعم ومأكولات', items: 'قائمة الطعام (Menu)', cta: 'اطلب الآن', form: 'طلب توصيل أو حجز طاولة' },
    portfolio: { badge: 'معرض أعمال', items: 'أحدث المشاريع والأعمال', cta: 'اطلب خدمة مشابهة', form: 'اطلب مشروعك الآن' },
    clinic: { badge: 'عيادة وخدمات طبية', items: 'الخدمات الطبية', cta: 'احجز موعداً', form: 'حجز موعد إلكتروني' },
    agency: { badge: 'خدمات وتدريب', items: 'الخدمات والبرامج', cta: 'تواصل معنا', form: 'أرسل استفسارك' },
  };
  const catTitlesFr: Record<string, { badge: string; items: string; cta: string; form: string }> = {
    store: { badge: 'Boutique en ligne', items: 'Nos Produits', cta: hasCart ? 'Ajouter au panier' : 'Commander', form: 'Passer une commande' },
    creator: { badge: 'Créateur de contenu', items: 'Media Kit & Offres', cta: 'Réserver', form: 'Demande de collaboration' },
    restaurant: { badge: 'Restaurant & Café', items: 'Notre Menu', cta: 'Commander', form: 'Commander ou réserver' },
    portfolio: { badge: 'Portfolio', items: 'Mes Projets', cta: 'Demander', form: 'Démarrer un projet' },
    clinic: { badge: 'Clinique Médicale', items: 'Services Médicaux', cta: 'Prendre RDV', form: 'Réserver un rendez-vous' },
    agency: { badge: 'Services & Formation', items: 'Nos Services', cta: 'Contacter', form: 'Envoyer une demande' },
  };
  const catText = (isLtr ? catTitlesFr : catTitlesAr)[site.category] || (isLtr ? catTitlesFr.store : catTitlesAr.store);

  const labels = isLtr
    ? { about: 'À propos', namePh: 'Nom complet', phonePh: 'Téléphone / WhatsApp', msgPh: 'Détails ou adresse...', sendBtn: 'Envoyer', sentWa: 'Envoyer via WhatsApp', sentOk: 'Votre demande a été envoyée avec succès.', powered: 'Propulsé par Al-Kafi', cartTitle: 'Panier', payMethod: 'Mode de paiement' }
    : { about: 'نبذة عنّا', namePh: 'الاسم الكامل', phonePh: 'رقم الهاتف / واتساب', msgPh: 'العنوان أو تفاصيل الطلب...', sendBtn: 'تأكيد وإرسال الطلب', sentWa: 'إرسال السلة عبر واتساب', sentOk: 'تم إرسال طلبك بنجاح، سنتواصل معك قريباً.', powered: 'مصنوع عبر منصة الكافي', cartTitle: 'سلة الطلبات', payMethod: 'طريقة الدفع المفضلة' };

  const normSocial = (u?: string) => {
    const v = String(u || '').trim();
    if (!v) return '';
    return safeMediaUrl(v.startsWith('http://') || v.startsWith('https://') ? v : 'https://' + v);
  };
  const socialLinks = [
    normSocial(social.tiktok) ? `<a href="${normSocial(social.tiktok)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg border ${borderCol} hover:underline">TikTok</a>` : '',
    normSocial(social.instagram) ? `<a href="${normSocial(social.instagram)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg border ${borderCol} hover:underline">Instagram</a>` : '',
    normSocial(social.facebook) ? `<a href="${normSocial(social.facebook)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg border ${borderCol} hover:underline">Facebook</a>` : '',
    normSocial(social.youtube) ? `<a href="${normSocial(social.youtube)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg border ${borderCol} hover:underline">YouTube</a>` : '',
    normSocial(social.maps) ? `<a href="${normSocial(social.maps)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg border ${borderCol} hover:underline">الخريطة</a>` : '',
  ].filter(Boolean).join(' ');

  const linksHtml = isCreator && Array.isArray(creatorLinks) && creatorLinks.length > 0
    ? `<section class="max-w-xl w-full mx-auto space-y-3">
        ${creatorLinks
          .filter((l) => l && l.label && safeMediaUrl(l.url))
          .map((l) => `<a href="${safeMediaUrl(l.url)}" target="_blank" rel="noopener noreferrer" class="block w-full text-center py-3.5 px-5 rounded-2xl border ${bgCard} font-bold text-sm shadow-sm hover:scale-[1.01] transition" style="border-color:${pal.hex}33">${esc(l.label)} ↗</a>`)
          .join('')}
      </section>`
    : '';

  const safeVid = safeMediaUrl(site.video_url);
  const videoHtml = ytId
    ? `<section class="max-w-2xl w-full mx-auto">
        <div class="aspect-video rounded-2xl overflow-hidden border ${borderCol} shadow-sm">
          <iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/${esc(ytId)}" title="${esc(site.title)}" allowfullscreen loading="lazy"></iframe>
        </div>
      </section>`
    : safeVid
    ? `<section class="max-w-xl w-full mx-auto">
        <a href="${safeVid}" target="_blank" rel="noopener noreferrer" class="block w-full text-center py-3.5 px-5 rounded-2xl text-white font-bold text-sm shadow-sm" style="background:${pal.grad}">شاهد قناتي / الفيديو على يوتيوب ↗</a>
      </section>`
    : '';

  const itemsGridHtml = sections.items && items.length > 0
    ? `<section>
        <h2 class="text-xl font-extrabold mb-5 ${isCreator ? 'text-center' : ''}">${catText.items}</h2>
        <div class="${isRestaurant ? 'space-y-3 max-w-3xl mx-auto' : isCreator ? 'grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'}">
          ${items.map((item, idx) => {
            const imgSrc = safeMediaUrl(item.image_url);
            const waLink = waClean ? `https://wa.me/${waClean}?text=${encodeURIComponent(`مرحباً، بخصوص: ${item.name} (${item.price})`)}` : '#order-form';
            if (isRestaurant) {
              return `<div class="p-4 rounded-2xl border ${bgCard} flex items-center justify-between gap-4 shadow-sm">
                <div class="flex items-center gap-3.5 min-w-0">
                  ${imgSrc ? `<img src="${imgSrc}" alt="${esc(item.name)}" class="w-16 h-16 rounded-xl object-cover shrink-0" />` : ''}
                  <div class="min-w-0">
                    <div class="flex items-center gap-2"><h3 class="font-bold text-sm sm:text-base truncate">${esc(item.name)}</h3>${item.badge ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style="background:${pal.hex}">${esc(item.badge)}</span>` : ''}</div>
                    <p class="text-xs ${textMuted} mt-1 line-clamp-2">${esc(item.description)}</p>
                  </div>
                </div>
                <div class="text-left shrink-0 space-y-1.5">
                  <div class="font-extrabold text-sm" dir="ltr" style="color:${pal.hex}">${esc(item.price)}</div>
                  <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-bold px-3 py-1.5 rounded-lg text-white" style="background:${pal.grad}">${catText.cta}</a>
                </div>
              </div>`;
            }
            return `<div class="rounded-2xl border ${bgCard} overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              ${imgSrc ? `<img src="${imgSrc}" alt="${esc(item.name)}" class="w-full ${isPortfolio ? 'h-56' : 'h-48'} object-cover" />` : ''}
              <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <h3 class="font-bold text-base">${esc(item.name)}</h3>
                    ${item.badge ? `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white shrink-0" style="background:${pal.hex}">${esc(item.badge)}</span>` : ''}
                  </div>
                  <p class="text-xs sm:text-sm ${textMuted} mt-2 leading-relaxed">${esc(item.description)}</p>
                </div>
                <div class="flex items-center justify-between pt-3 border-t ${borderCol}">
                  <span class="font-extrabold text-sm" dir="ltr" style="color:${pal.hex}">${esc(item.price)}</span>
                  ${
                    hasCart
                      ? `<button onclick="addToCart('${esc(item.id)}','${esc(item.name)}','${esc(item.price)}')" class="text-xs font-bold px-3.5 py-2 rounded-xl text-white" style="background:${pal.grad}">${catText.cta}</button>`
                      : `<a href="${waLink}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold px-3.5 py-2 rounded-xl text-white" style="background:${pal.grad}">${catText.cta}</a>`
                  }
                </div>
              </div>
            </div>` + (idx === 2 ? renderAdBox('tenant_infeed_1', isRestaurant ? '' : 'sm:col-span-2 lg:col-span-3') : '') + (idx === 5 ? renderAdBox('tenant_infeed_2', isRestaurant ? '' : 'sm:col-span-2 lg:col-span-3') : '');
          }).join('')}
        </div>
      </section>`
    : '';

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${esc(theme.dir)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(site.title)}</title>
  <meta name="description" content="${esc(site.hero_sub || site.title)}" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(site.title)}" />
  <meta property="og:description" content="${esc(site.hero_sub || site.title)}" />
  ${ogImg ? `<meta property="og:image" content="${ogImg}" />` : ''}
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': isCreator ? 'Person' : isRestaurant ? 'Restaurant' : site.category === 'clinic' ? 'MedicalClinic' : 'LocalBusiness', name: site.title, description: site.hero_sub || site.title, url: canonicalUrl })}</script>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
  ${adSlots.tenant_head_scripts || ''}
</head>
<body style="${bodyCustomStyle}" class="${bgMain} min-h-screen overflow-x-hidden flex flex-col">
  ${isPro && site.announcement ? `<div class="text-center text-xs font-bold text-white py-2 px-4" style="background:${pal.grad}">${esc(site.announcement)}</div>` : ''}

  ${
    !isCreator
      ? `<header style="${headerCustomStyle}" class="${bgHeader} backdrop-blur border-b sticky top-0 z-30">
          <div class="px-4 sm:px-6 py-3.5 flex items-center justify-between max-w-6xl w-full mx-auto gap-3">
            <div class="flex items-center gap-3 min-w-0">
              ${logoSrc ? `<img src="${logoSrc}" alt="${esc(site.title)}" class="w-10 h-10 rounded-xl object-cover border ${borderCol} shrink-0" />` : `<div class="w-10 h-10 rounded-xl text-white flex items-center justify-center font-extrabold text-lg shrink-0" style="background:${pal.grad}">${esc(site.title.slice(0, 1))}</div>`}
              <span class="font-extrabold text-base sm:text-xl truncate">${esc(site.title)}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${hasCart ? `<button id="btn-open-cart" class="relative px-3.5 py-2 rounded-xl border ${borderCol} text-xs font-bold flex items-center gap-1.5"><span>${labels.cartTitle}</span><span id="cart-badge" class="px-1.5 py-0.5 rounded-full text-white text-[11px]" style="background:${pal.hex}">0</span></button>` : ''}
              <a href="#order-form" class="text-xs sm:text-sm font-bold px-4 py-2 rounded-xl text-white shadow-sm transition" style="background:${pal.grad}">${catText.cta}</a>
            </div>
          </div>
        </header>`
      : ''
  }

  ${renderAdBox('tenant_top_banner', 'max-w-6xl w-full mx-auto px-4 mt-3')}
  <section class="relative overflow-hidden border-b ${borderCol}" style="background:${pal.soft}">
    <div class="px-6 ${isCreator ? 'py-10 sm:py-14' : 'py-14 sm:py-20'} text-center max-w-3xl mx-auto space-y-4">
      ${isCreator ? (logoSrc ? `<img src="${logoSrc}" alt="${esc(site.title)}" class="w-24 h-24 rounded-full object-cover mx-auto border-4 border-white shadow-md" />` : `<div class="w-24 h-24 rounded-full text-white flex items-center justify-center font-extrabold text-3xl mx-auto shadow-md" style="background:${pal.grad}">${esc(site.title.slice(0, 1))}</div>`) : ''}
      <span class="inline-block text-xs font-bold px-3.5 py-1 rounded-full text-white" style="background:${pal.hex}">${catText.badge}</span>
      <h1 class="text-2xl sm:text-4xl font-extrabold leading-snug">${esc(isCreator ? site.title : site.hero_title)}</h1>
      <p class="text-sm sm:text-base ${textMuted} max-w-2xl mx-auto leading-relaxed">${esc(isCreator ? site.hero_title + ' — ' + site.hero_sub : site.hero_sub)}</p>
      ${
        !isCreator
          ? `<div class="pt-2 flex flex-wrap justify-center gap-3">
              <a href="#order-form" class="px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm" style="background:${pal.grad}">${catText.form}</a>
              ${waClean ? `<a href="https://wa.me/${waClean}" target="_blank" rel="noopener noreferrer" class="px-6 py-2.5 rounded-xl border ${borderCol} ${bgCard} text-sm font-bold">واتساب مباشر</a>` : ''}
            </div>`
          : ''
      }
    </div>
  </section>

  <main class="p-4 sm:p-6 space-y-10 flex-1 max-w-6xl w-full mx-auto">
    ${renderAdBox('tenant_hero_below')}
    ${linksHtml}
    ${videoHtml}
    ${itemsGridHtml}
    ${renderAdBox('tenant_pre_about')}

    ${
      sections.about && site.about_text
        ? `<section class="p-6 sm:p-8 rounded-2xl border ${bgCard} shadow-sm ${isCreator ? 'max-w-2xl mx-auto' : ''}">
            <h2 class="text-lg font-extrabold mb-2">${labels.about}</h2>
            <p class="text-sm ${textMuted} leading-relaxed">${esc(site.about_text)}</p>
          </section>`
        : ''
    }

    ${
      sections.form
        ? `${renderAdBox('tenant_pre_form')}<section id="order-form" class="p-6 sm:p-8 rounded-2xl border ${bgCard} shadow-sm ${isCreator ? 'max-w-2xl mx-auto' : ''}">
            <h2 class="text-lg font-extrabold mb-4">${catText.form}</h2>
            <div id="cart-summary-box" class="hidden mb-4 p-4 rounded-xl border ${borderCol} text-xs space-y-2"></div>
            <form id="lead-form" class="space-y-3.5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input id="lead-name" type="text" required placeholder="${labels.namePh}" class="px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}" />
                <input id="lead-phone" type="text" required dir="ltr" placeholder="${labels.phonePh}" class="px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}" />
              </div>
              ${
                hasCart
                  ? `<div>
                      <label class="block text-xs font-bold mb-1.5">${labels.payMethod}</label>
                      <select id="lead-pay" class="w-full px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}">
                        <option value="الدفع عند الاستلام">الدفع عند الاستلام</option>
                        <option value="بنكيلي (Bankily)">بنكيلي (Bankily)</option>
                        <option value="سداد (Sedad)">سداد (Sedad)</option>
                        <option value="مصرفي (Masrvi)">مصرفي (Masrvi)</option>
                      </select>
                    </div>`
                  : ''
              }
              <textarea id="lead-msg" rows="3" required placeholder="${labels.msgPh}" class="w-full px-3.5 py-2.5 text-sm rounded-xl border ${inputCls}"></textarea>
              <div class="flex flex-wrap gap-2.5">
                <button type="submit" class="px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition" style="background:${pal.grad}">${labels.sendBtn}</button>
                ${waClean && hasCart ? `<button type="button" id="btn-wa-cart" class="px-5 py-2.5 rounded-xl border ${borderCol} font-bold text-sm hover:opacity-80 transition">${labels.sentWa}</button>` : ''}
              </div>
              <p id="lead-status" class="text-xs font-semibold hidden"></p>
            </form>
          </section>`
        : ''
    }
  </main>

  <div class="px-4 sm:px-6 max-w-6xl w-full mx-auto mb-4">${renderAdBox('tenant_footer_above')}</div>
  <footer style="${footerCustomStyle}" class="px-6 py-6 border-t ${borderCol} flex flex-wrap items-center justify-between gap-2 text-xs ${textMuted} max-w-6xl w-full mx-auto">
    <span>© ${new Date().getFullYear()} ${esc(site.title)}</span>
    ${socialLinks ? `<div>${socialLinks}</div>` : ''}
    <a href="https://${esc(rootDomain)}" class="font-semibold hover:underline">${labels.powered} • ${esc(rootDomain)}</a>
  </footer>

  <script>
    const cart = [];
    const WA_NUMBER = '${esc(waClean)}';
    function renderCart() {
      const badge = document.getElementById('cart-badge');
      const box = document.getElementById('cart-summary-box');
      if (badge) badge.textContent = cart.reduce((a, b) => a + b.qty, 0);
      if (!box) return;
      if (cart.length === 0) { box.classList.add('hidden'); return; }
      box.classList.remove('hidden');
      box.innerHTML = '<strong>${labels.cartTitle}:</strong>' + cart.map((c, idx) =>
        '<div class="flex items-center justify-between"><span>' + c.name + ' × ' + c.qty + ' (' + c.price + ')</span><button type="button" onclick="removeCart(' + idx + ')" class="text-rose-600 font-bold">حذف</button></div>'
      ).join('');
    }
    window.addToCart = (id, name, price) => {
      const found = cart.find(x => x.id === id);
      if (found) found.qty++;
      else cart.push({ id, name, price, qty: 1 });
      renderCart();
      document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
    };
    window.removeCart = (idx) => { cart.splice(idx, 1); renderCart(); };
    document.getElementById('btn-open-cart')?.addEventListener('click', () => {
      document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
    });

    function buildOrderSummary() {
      const payEl = document.getElementById('lead-pay');
      const cartText = cart.length ? '\\n[السلة: ' + cart.map(c => c.name + ' ×' + c.qty + ' (' + c.price + ')').join('، ') + ']' : '';
      const payText = payEl ? '\\n[الدفع: ' + payEl.value + ']' : '';
      return document.getElementById('lead-msg').value.trim() + cartText + payText;
    }

    document.getElementById('btn-wa-cart')?.addEventListener('click', () => {
      if (!WA_NUMBER) return;
      const name = document.getElementById('lead-name').value.trim() || 'عميل';
      const phone = document.getElementById('lead-phone').value.trim() || '';
      const text = 'طلب جديد من المتجر:%0Aالاسم: ' + encodeURIComponent(name) + (phone ? '%0Aالهاتف: ' + encodeURIComponent(phone) : '') + '%0A' + encodeURIComponent(buildOrderSummary());
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + text, '_blank');
    });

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
              message: buildOrderSummary()
            })
          });
          if (!res.ok) throw new Error();
          form.reset();
          cart.length = 0;
          renderCart();
          statusEl.textContent = '${labels.sentOk}';
          statusEl.classList.add('text-emerald-600');
        } catch {
          statusEl.textContent = 'حدث خطأ أثناء الإرسال، حاول مرة أخرى.';
          statusEl.classList.add('text-rose-600');
        }
      });
    }
  </script>
  ${adSlots.tenant_sticky_bottom ? `<div id="elkafi-sticky-ad" class="fixed bottom-2 left-2 right-2 z-40 max-w-md mx-auto rounded-2xl border ${borderCol} ${bgCard} p-2.5 shadow-xl flex items-center gap-2"><div class="flex-1 min-w-0 overflow-hidden">${adSlots.tenant_sticky_bottom}</div><button type="button" onclick="document.getElementById('elkafi-sticky-ad')?.remove()" aria-label="إغلاق الإعلان" class="px-2 py-1 rounded-lg border ${borderCol} text-xs font-bold shrink-0">✕</button></div>` : ''}
</body>
</html>`;
}
