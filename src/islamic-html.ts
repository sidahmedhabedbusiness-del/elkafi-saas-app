import { renderPlatformFooter } from './brand-ui';
import { ALL_SURAHS, ASMA_ALLAH, QUIZ_BANK } from './islamic-data';

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c)
  );
}

export function renderIslamicPlatformHtml(
  rootDomain: string,
  googleVerify = '',
  socialsRaw = '',
  platformAdHtml = ''
): string {
  const surahsJson = JSON.stringify(ALL_SURAHS);
  const asmaJson = JSON.stringify(ASMA_ALLAH);
  const quizJson = JSON.stringify(QUIZ_BANK);

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>منصة الكافي الإسلامية — المنصة الشاملة لكل مسلم</title>
  <meta name="description" content="منصة الكافي الإسلامية الموحدة لكل مسلم: مواقيت الصلاة العالمية، المصحف كاملاً مع الحفظ أوفلاين، الأذكار، أسماء الله الحسنى، حاسبة الزكاة، متتبع العبادات، والمساعد الذكي." />
  <link rel="canonical" href="https://${esc(rootDomain)}/" />
  ${googleVerify ? `<meta name="google-site-verification" content="${esc(googleVerify)}" />` : ''}
  <link rel="icon" type="image/png" href="/favicon.png" />
  <meta property="og:site_name" content="منصة الكافي الإسلامية | Elkafi" />
  <meta property="og:title" content="منصة الكافي الإسلامية الموحدة لكل مسلم" />
  <meta property="og:type" content="website" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root { --bg:#faf9f6; --card:#ffffff; --text:#0f172a; --muted:#475569; --border:#e2e8f0; --fs:16px; }
    html.dark { --bg:#0b1412; --card:#11201c; --text:#f1f5f9; --muted:#94a3b8; --border:#1e3a33; }
    html.desert { --bg:#fbf6ee; --card:#fffdf9; --text:#2d1f0e; --muted:#785d3c; --border:#eadbc5; }
    html.makkah { --bg:#f4f4f5; --card:#ffffff; --text:#18181b; --muted:#52525b; --border:#d4d4d8; }
    body { font-family:'Cairo',system-ui,sans-serif; background:var(--bg); color:var(--text); font-size:var(--fs); }
    .isl-card { background:var(--card); border-color:var(--border); }
    .isl-muted { color:var(--muted); }
    html.dark .inp { background:#0b1412 !important; color:#f1f5f9 !important; border-color:#1e3a33 !important; }
  </style>
</head>
<body class="min-h-screen flex flex-col overflow-x-hidden">
  <header class="isl-card border-b sticky top-0 z-30 backdrop-blur bg-opacity-95">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 shrink-0">
        <button id="btn-web-drawer" type="button" class="p-2 rounded-xl border isl-card hover:border-emerald-700" aria-label="القائمة الجانبية">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <a href="/" class="block">
          <span class="font-extrabold text-xl tracking-tight text-emerald-800 dark:text-emerald-400 block leading-none">الكافي</span>
          <span id="hijri-lbl" class="text-[10px] isl-muted font-bold mt-0.5 block">--</span>
        </a>
      </div>
      <nav class="hidden lg:flex items-center gap-4 text-xs font-bold">
        <a href="#prayers" class="hover:text-emerald-700">المواقيت</a>
        <a href="#quran" class="hover:text-emerald-700">المصحف</a>
        <a href="#azkar" class="hover:text-emerald-700">الأذكار والأسماء</a>
        <a href="#tracker" class="hover:text-emerald-700">المحاسبة</a>
        <a href="#tools" class="hover:text-emerald-700">الأدوات</a>
        <a href="#lessons" class="hover:text-emerald-700">الدروس والحديث</a>
        <a href="#ask-ai" class="hover:text-emerald-700">المساعد AI</a>
      </nav>
      <div class="flex items-center gap-1.5">
        <select id="theme-sel" class="inp px-2 py-1.5 rounded-xl border isl-card text-[11px] font-bold" aria-label="اختر المظهر">
          <option value="light">زمردي</option>
          <option value="dark">ليلي</option>
          <option value="desert">صحراوي</option>
          <option value="makkah">مكي</option>
        </select>
        <button id="btn-font-inc" type="button" class="px-2 py-1.5 rounded-xl border isl-card text-xs font-extrabold" title="حجم الخط">A+</button>
        <a href="/admin" class="px-3 py-1.5 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-700">الإدارة</a>
      </div>
    </div>
  </header>
  <div id="web-drawer-bg" class="hidden fixed inset-0 bg-black/45 z-40"></div>
  <aside id="web-drawer" class="hidden fixed top-0 right-0 bottom-0 w-72 isl-card border-l z-50 p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
    <div class="space-y-4">
      <div class="flex items-center justify-between border-b pb-3" style="border-color:var(--border)">
        <span class="font-extrabold text-2xl text-emerald-800 dark:text-emerald-400">الكافي</span>
        <button id="btn-web-close" type="button" class="p-1.5 rounded-xl border isl-card" aria-label="إغلاق">✕</button>
      </div>
      <nav class="space-y-1.5 text-xs font-bold">
        <a href="#prayers" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">مواقيت الصلاة والقبلة</a>
        <a href="#quran" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">القرآن الكريم (114 سورة)</a>
        <a href="#azkar" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">حصن المسلم وأسماء الله الحسنى</a>
        <a href="#tracker" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">متتبع العبادات والختمة</a>
        <a href="#tools" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">حاسبة الزكاة والطواف والمسابقة</a>
        <a href="#lessons" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">الدروس والأربعون النووية</a>
        <a href="#ask-ai" onclick="closeWebDrawer()" class="block px-3 py-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50">المساعد الإسلامي الذكي</a>
      </nav>
    </div>
    <div class="text-[11px] isl-muted text-center pt-3 border-t" style="border-color:var(--border)">منصة الكافي • بدون إعلانات مزعجة</div>
  </aside>

  <main class="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-8">
    <!-- 1. Global Prayer Times + GPS + Methods + Night Third + Qibla Distance -->
    <section id="prayers" class="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 sm:p-8 shadow-lg space-y-5">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="space-y-2 max-w-xl">
          <span class="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">منصة الكافي المتكاملة • تعمل أوفلاين وأونلاين</span>
          <h1 class="text-2xl sm:text-3xl font-extrabold leading-snug">مواقيت الصلاة والقبلة حسب موقعك</h1>
          <div class="flex flex-wrap gap-3 text-xs text-emerald-100">
            <span>القادمة: <strong id="next-prayer-lbl" class="text-amber-300">--</strong></span>
            <span>•</span>
            <span>الثلث الأخير: <strong id="night-third-lbl" class="text-amber-200" dir="ltr">--</strong></span>
            <span>•</span>
            <span>القبلة: <strong id="qibla-lbl" class="text-amber-200" dir="ltr">--</strong></span>
          </div>
        </div>
        <div class="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 min-w-[270px] space-y-2">
          <div class="flex gap-1.5">
            <select id="city-select" class="flex-1 px-3 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold"></select>
            <button id="btn-gps" type="button" class="flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-extrabold shrink-0">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>موقعي</span>
            </button>
          </div>
          <select id="method-select" class="w-full px-3 py-1.5 rounded-xl bg-white/90 text-slate-900 text-[11px] font-bold">
            <option value="3">رابطة العالم الإسلامي</option>
            <option value="4">أم القرى (مكة المكرمة)</option>
            <option value="5">الهيئة المصرية العامة</option>
            <option value="2">الجمعية الإسلامية بأمريكا (ISNA)</option>
            <option value="1">جامعة كراتشي (الحنفي)</option>
          </select>
          <div id="loc-status" class="text-[11px] text-emerald-100">مكة المكرمة • Aladhan API</div>
        </div>
      </div>
      <div id="prayer-grid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"></div>
    </section>

    ${platformAdHtml ? `<aside aria-label="إعلان مفلتر" class="isl-card border rounded-2xl p-3.5 shadow-sm"><div class="text-[10px] font-bold isl-muted mb-1.5">رعاية دعوية موثوقة</div><div class="overflow-hidden rounded-xl">${platformAdHtml}</div></aside>` : ''}

    <!-- 2. Full 114 Surahs Quran + Offline Audio Cache + Speed + Tafsir + Khatmah -->
    <section id="quran" class="isl-card border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold">القرآن الكريم (114 سورة) + التفسير والحفظ أوفلاين</h2>
          <p class="text-xs isl-muted">اختر القارئ، تحكم بالسرعة، أو احفظ السورة في جهازك للاستماع بدون إنترنت.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input id="surah-search" type="search" placeholder="ابحث عن سورة..." class="inp px-3 py-2 text-xs border rounded-xl bg-white w-36" />
          <select id="surah-select" class="inp px-3 py-2 text-xs font-bold border rounded-xl bg-white min-w-[170px]"></select>
          <select id="reciter-select" class="inp px-3 py-2 text-xs font-bold border rounded-xl bg-white">
            <option value="ar.alafasy">مشاري العفاسي</option>
            <option value="ar.husary">محمود خليل الحصري</option>
            <option value="ar.abdulbasitmurattal">عبد الباسط</option>
            <option value="ar.mahermuaiqly">ماهر المعيقلي</option>
            <option value="ar.minshawi">محمد صديق المنشاوي</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button id="btn-save-audio" type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-700">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span id="save-audio-lbl">حفظ السورة أوفلاين</span>
        </button>
        <button id="btn-tafsir" type="button" class="px-3 py-2 rounded-xl border isl-card text-xs font-bold">التفسير الميسر</button>
        <select id="speed-select" class="inp px-2.5 py-2 text-xs font-bold border rounded-xl bg-white">
          <option value="1">سرعة 1.0x</option>
          <option value="0.75">سرعة 0.75x</option>
          <option value="1.25">سرعة 1.25x</option>
          <option value="1.5">سرعة 1.5x</option>
        </select>
        <button id="btn-bookmark-surah" type="button" class="px-3 py-2 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold">حفظ موضع القراءة</button>
        <span id="khatmah-lbl" class="text-xs isl-muted font-bold mr-auto">الختمة: 0 / 30 جزء</span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button data-qflt="all" type="button" class="qflt px-3 py-1.5 rounded-xl bg-emerald-800 text-white text-xs font-bold">كل السور (114)</button>
        <button data-qflt="fav" type="button" class="qflt px-3 py-1.5 rounded-xl border isl-card text-xs font-bold">المفضلة</button>
        <button data-qflt="offline" type="button" class="qflt px-3 py-1.5 rounded-xl border isl-card text-xs font-bold">التحميلات (أوفلاين)</button>
      </div>
      <div id="surah-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1"></div>
      <div class="p-4 rounded-2xl border isl-card bg-slate-50/60 dark:bg-emerald-950/30 space-y-3">
        <audio id="quran-audio" controls class="w-full h-10"></audio>
        <div id="quran-ayahs" class="text-base sm:text-lg leading-loose text-right max-h-80 overflow-y-auto space-y-2"></div>
      </div>
    </section>

    <!-- 3. Azkar (8 Categories) + Custom Zekr + Vibration Tasbih + 99 Names of Allah -->
    <section id="azkar" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-8 isl-card border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg sm:text-xl font-extrabold">حصن المسلم وأسماء الله الحسنى</h2>
          <div class="flex flex-wrap gap-1 text-[11px] font-bold">
            <button data-ztab="morning" class="ztab px-2.5 py-1.5 rounded-lg bg-emerald-800 text-white">الصباح</button>
            <button data-ztab="evening" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">المساء</button>
            <button data-ztab="prayer" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">بعد الصلاة</button>
            <button data-ztab="sleep" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">النوم</button>
            <button data-ztab="travel" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">السفر</button>
            <button data-ztab="distress" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">الكرب</button>
            <button data-ztab="quran" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">أدعية القرآن</button>
            <button data-ztab="ruqyah" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">الرقية والشفاء</button>
            <button data-ztab="rizq" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">الرزق</button>
            <button data-ztab="custom" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">أذكاري</button>
            <button data-ztab="asma" class="ztab px-2.5 py-1.5 rounded-lg isl-muted">99 اسماً</button>
          </div>
        </div>
        <div id="custom-zekr-bar" class="hidden flex gap-2">
          <input id="custom-zekr-in" type="text" placeholder="أضف ذكراً أو دعاءً خاصاً بك..." class="inp flex-1 px-3 py-2 text-xs border rounded-xl bg-white" />
          <button id="btn-add-zekr" type="button" class="px-4 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold">إضافة</button>
        </div>
        <div id="azkar-list" class="space-y-2.5 max-h-96 overflow-y-auto"></div>
      </div>

      <div class="lg:col-span-4 isl-card border rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
        <div class="space-y-2">
          <h2 class="text-lg font-extrabold">المسبحة الذكية (بالاهتزاز)</h2>
          <select id="tasbih-phrase" class="inp w-full px-3 py-2 text-xs font-bold border rounded-xl bg-white">
            <option value="سبحان الله">سبحان الله</option>
            <option value="الحمد لله">الحمد لله</option>
            <option value="لا إله إلا الله">لا إله إلا الله</option>
            <option value="الله أكبر">الله أكبر</option>
            <option value="أستغفر الله العظيم">أستغفر الله العظيم</option>
            <option value="اللهم صلّ على محمد">اللهم صلّ على محمد</option>
          </select>
        </div>
        <button id="btn-tasbih" class="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-emerald-700 to-emerald-900 text-white shadow-xl flex flex-col items-center justify-center active:scale-95 transition select-none">
          <span id="tasbih-count" class="text-4xl font-extrabold">0</span>
          <span class="text-[11px] text-emerald-100 mt-1">اضغط للتسبيح</span>
        </button>
        <div class="flex items-center justify-between text-xs">
          <span class="isl-muted">الإجمالي: <strong id="tasbih-total">0</strong></span>
          <button id="btn-tasbih-reset" class="text-rose-600 font-bold hover:underline">تصفير</button>
        </div>
      </div>
    </section>

    <!-- 4. Worship & Habit Tracker + Qada + Khatmah -->
    <section id="tracker" class="isl-card border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold">متتبع العبادات والمحاسبة اليومية</h2>
          <p class="text-xs isl-muted">تُحفظ بياناتك بخصوصية تامة على جهازك فقط.</p>
        </div>
        <div class="text-xs font-bold text-emerald-700 dark:text-emerald-400">سلسلة الالتزام: <span id="streak-lbl">0</span> يوم</div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 rounded-2xl border isl-card space-y-2">
          <div class="text-xs font-extrabold">صلوات اليوم والورد</div>
          <div id="daily-checks" class="grid grid-cols-2 gap-2 text-xs font-bold"></div>
        </div>
        <div class="p-4 rounded-2xl border isl-card space-y-2">
          <div class="text-xs font-extrabold">متابعة قضاء الصلوات الفائتة</div>
          <div class="flex items-center justify-between">
            <span class="text-xs isl-muted">المتبقي:</span>
            <strong id="qada-val" class="text-xl font-extrabold text-emerald-800 dark:text-emerald-400">0</strong>
          </div>
          <div class="flex gap-2">
            <button id="btn-qada-done" type="button" class="flex-1 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold">قضيت صلاة (-1)</button>
            <button id="btn-qada-add" type="button" class="px-3 py-2 rounded-xl border isl-card text-xs font-bold">+5</button>
          </div>
        </div>
        <div class="p-4 rounded-2xl border isl-card space-y-2">
          <div class="text-xs font-extrabold">خطة الختمة (30 جزءاً)</div>
          <div class="w-full bg-slate-200 dark:bg-emerald-950 h-2.5 rounded-full overflow-hidden">
            <div id="khatmah-bar" class="bg-emerald-700 h-full transition-all" style="width:0%"></div>
          </div>
          <div class="flex gap-2 pt-1">
            <button id="btn-juz-inc" type="button" class="flex-1 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold">أتممت جزءاً (+1)</button>
            <button id="btn-juz-reset" type="button" class="px-3 py-2 rounded-xl border isl-card text-xs font-bold">تصفير</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Practical Muslim Tools (Zakat + Tawaf Counter + Quiz) -->
    <section id="tools" class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="isl-card border rounded-3xl p-5 space-y-3 shadow-sm">
        <h3 class="font-extrabold text-base">حاسبة الزكاة (2.5%)</h3>
        <input id="zak-cash" type="number" min="0" placeholder="المدخرات النقدية" class="inp w-full px-3 py-2 text-xs border rounded-xl bg-white" />
        <input id="zak-gold" type="number" min="0" placeholder="قيمة الذهب والأسهم التجارية" class="inp w-full px-3 py-2 text-xs border rounded-xl bg-white" />
        <input id="zak-debt" type="number" min="0" placeholder="الديون المستحقة عليك (تُخصم)" class="inp w-full px-3 py-2 text-xs border rounded-xl bg-white" />
        <button id="btn-calc-zakat" type="button" class="w-full py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold">احسب الزكاة</button>
        <div id="zak-res" class="text-xs font-extrabold text-emerald-800 dark:text-emerald-400"></div>
      </div>

      <div class="isl-card border rounded-3xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
        <div>
          <h3 class="font-extrabold text-base">عداد الطواف والسعي (7 أشواط)</h3>
          <p class="text-xs isl-muted">مخصص لضيوف الرحمن في الحج والعمرة.</p>
        </div>
        <div class="text-center py-2">
          <div id="tawaf-count" class="text-4xl font-extrabold text-emerald-800 dark:text-emerald-400">0 / 7</div>
          <div id="tawaf-dua" class="text-[11px] isl-muted mt-1">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً</div>
        </div>
        <div class="flex gap-2">
          <button id="btn-tawaf-inc" type="button" class="flex-1 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold">إتمام شوط</button>
          <button id="btn-tawaf-reset" type="button" class="px-3 py-2 rounded-xl border isl-card text-xs font-bold">جديد</button>
        </div>
      </div>

      <div class="isl-card border rounded-3xl p-5 space-y-3 shadow-sm">
        <div class="flex items-center justify-between">
          <h3 class="font-extrabold text-base">اختبر معلوماتك الدينية</h3>
          <span id="quiz-score" class="text-xs font-bold text-amber-600">0 نقطة</span>
        </div>
        <div id="quiz-q" class="text-xs font-bold leading-relaxed"></div>
        <div id="quiz-opts" class="space-y-1.5"></div>
      </div>
    </section>

    <!-- 6. Lessons (D1) + Open-Source Hadith Search -->
    <section id="lessons" class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold">الدروس العلمية والأربعون النووية</h2>
          <p class="text-xs isl-muted">دروس متجددة مع مكتبة حديثية مفتوحة المصدر.</p>
        </div>
        <select id="lesson-cat" class="inp px-3 py-2 text-xs font-bold border rounded-xl bg-white">
          <option value="">جميع الأقسام</option>
          <option value="قرآن وتفسير">قرآن وتفسير</option>
          <option value="فقه وعبادات">فقه وعبادات</option>
          <option value="سيرة وتزكية">سيرة وتزكية</option>
          <option value="حديث شريف">حديث شريف</option>
        </select>
      </div>
      <div id="lessons-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>

      <div class="isl-card border rounded-3xl p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-extrabold text-base">الأربعون النووية (بحث فوري)</h3>
          <input id="hadith-search" type="search" placeholder="ابحث في الأحاديث..." class="inp px-3 py-1.5 text-xs border rounded-xl bg-white w-52" />
        </div>
        <div id="hadith-grid" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
      </div>
    </section>

    <!-- 7. Islamic AI Assistant -->
    <section id="ask-ai" class="isl-card border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h2 class="text-lg sm:text-xl font-extrabold">المساعد الإسلامي الذكي</h2>
        <p class="text-xs isl-muted">اسأل في العبادات، التفسير، التجويد، أو خطط الحفظ (للفتاوى الخاصة يُرجى مراجعة أهل العلم).</p>
      </div>
      <div class="flex flex-wrap gap-1.5 text-[11px]">
        <button type="button" class="ai-chip px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-bold">لخص لي مقاصد سورة الكهف</button>
        <button type="button" class="ai-chip px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-bold">خطة لحفظ جزء عمّ في شهر</button>
        <button type="button" class="ai-chip px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-bold">ما هي شروط وجوب الزكاة؟</button>
      </div>
      <form id="ai-form" class="flex flex-col sm:flex-row gap-2.5">
        <input id="ai-q" type="text" required placeholder="اكتب سؤالك هنا..." class="inp flex-1 px-4 py-2.5 text-sm border rounded-xl bg-white" />
        <button type="submit" id="ai-btn" class="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold shrink-0">اسأل المساعد</button>
      </form>
      <div id="ai-ans" class="hidden p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm leading-relaxed whitespace-pre-line"></div>
    </section>
  </main>

  ${renderPlatformFooter(socialsRaw, rootDomain)}

  <script>
    function closeWebDrawer() {
      document.getElementById('web-drawer').classList.add('hidden');
      document.getElementById('web-drawer-bg').classList.add('hidden');
    }
    document.getElementById('btn-web-drawer').onclick = () => {
      document.getElementById('web-drawer').classList.remove('hidden');
      document.getElementById('web-drawer-bg').classList.remove('hidden');
    };
    document.getElementById('btn-web-close').onclick = closeWebDrawer;
    document.getElementById('web-drawer-bg').onclick = closeWebDrawer;
    const CITIES = [
      { name: 'مكة المكرمة', lat: 21.4225, lon: 39.8262, tz: 3 },
      { name: 'المدينة المنورة', lat: 24.4672, lon: 39.6111, tz: 3 },
      { name: 'القدس', lat: 31.7683, lon: 35.2137, tz: 2 },
      { name: 'القاهرة', lat: 30.0444, lon: 31.2357, tz: 2 },
      { name: 'الرياض', lat: 24.7136, lon: 46.6753, tz: 3 },
      { name: 'دبي', lat: 25.2048, lon: 55.2708, tz: 4 },
      { name: 'الرباط', lat: 34.0209, lon: -6.8416, tz: 1 },
      { name: 'الجزائر', lat: 36.7538, lon: 3.0588, tz: 1 },
      { name: 'تونس', lat: 36.8065, lon: 10.1815, tz: 1 },
      { name: 'نواكشوط', lat: 18.0735, lon: -15.9582, tz: 0 },
      { name: 'إسطنبول', lat: 41.0082, lon: 28.9784, tz: 3 },
      { name: 'كوالالمبور', lat: 3.1390, lon: 101.6869, tz: 8 },
      { name: 'لندن', lat: 51.5074, lon: -0.1278, tz: 0 }
    ];
    const SURAHS = ${surahsJson};
    const ASMA = ${asmaJson};
    const QUIZZES = ${quizJson};

    const AZKAR = {
      morning: [
        { text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', count: 1 },
        { text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.', count: 1 },
        { text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.', count: 3 }
      ],
      evening: [
        { text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.', count: 1 },
        { text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3 },
        { text: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.', count: 7 }
      ],
      prayer: [
        { text: 'أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.', count: 1 },
        { text: 'سُبْحَانَ اللَّهِ (33) • الْحَمْدُ لِلَّهِ (33) • اللَّهُ أَكْبَرُ (33).', count: 33 },
        { text: 'قراءة آية الكرسي دبر كل صلاة مكتوبة.', count: 1 }
      ],
      sleep: [
        { text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا.', count: 1 },
        { text: 'قراءة المعوذات الثلاث في الكفين ومسح الجسد.', count: 3 }
      ],
      travel: [
        { text: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ.', count: 1 }
      ],
      quran: [
        { text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.', count: 1 },
        { text: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً.', count: 1 },
        { text: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي.', count: 1 }
      ],
      ruqyah: [
        { text: 'أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ.', count: 3 },
        { text: 'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، اللَّهُ يَشْفِيكَ.', count: 3 }
      ],
      rizq: [
        { text: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.', count: 3 },
        { text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا.', count: 1 }
      ],
      distress: [
        { text: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.', count: 3 },
        { text: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ.', count: 7 }
      ]
    };

    // Themes & Font Size
    const themeSel = document.getElementById('theme-sel');
    function setTheme(t) {
      document.documentElement.classList.remove('dark', 'desert', 'makkah');
      if (t !== 'light') document.documentElement.classList.add(t);
      themeSel.value = t;
      try { localStorage.setItem('elkafi_theme', t); } catch {}
    }
    try { setTheme(localStorage.getItem('elkafi_theme') || 'light'); } catch {}
    themeSel.onchange = () => setTheme(themeSel.value);
    let fSize = 16;
    document.getElementById('btn-font-inc').onclick = () => {
      fSize = fSize >= 20 ? 15 : fSize + 1;
      document.documentElement.style.setProperty('--fs', fSize + 'px');
    };

    // Prayer, Night Third & Qibla Distance
    function calcQiblaAndDist(lat, lon) {
      const mLat = 21.4225 * Math.PI / 180, mLon = 39.8262 * Math.PI / 180;
      const lat1 = lat * Math.PI / 180, lon1 = lon * Math.PI / 180, dLon = mLon - lon1;
      const y = Math.sin(dLon) * Math.cos(mLat);
      const x = Math.cos(lat1) * Math.sin(mLat) - Math.sin(lat1) * Math.cos(mLat) * Math.cos(dLon);
      const deg = Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
      const a = Math.sin((mLat - lat1) / 2) ** 2 + Math.cos(lat1) * Math.cos(mLat) * Math.sin(dLon / 2) ** 2;
      const km = Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
      return { deg, km };
    }
    function calcPrayers(lat, lon, tz = 0) {
      const d = new Date(), rad = Math.PI / 180, deg = 180 / Math.PI;
      const day = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
      const decl = 23.45 * Math.sin(rad * (360 / 365) * (day - 81));
      const b = rad * (360 / 365) * (day - 81);
      const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
      const noon = 12 + tz - lon / 15 - eot / 60;
      const ha = (ang) => { const c = (Math.sin(rad * ang) - Math.sin(rad * lat) * Math.sin(rad * decl)) / (Math.cos(rad * lat) * Math.cos(rad * decl)); return (c < -1 || c > 1) ? 6 : Math.acos(c) * deg / 15; };
      const asr = Math.atan(1 / (1 + Math.tan(Math.abs(rad * (lat - decl))))) * deg;
      const fmt = (h) => { const t = Math.round(((h % 24) + 24) % 24 * 60); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
      return [
        { name: 'الفجر', time: fmt(noon - ha(-18)) }, { name: 'الشروق', time: fmt(noon - ha(-0.833)) },
        { name: 'الظهر', time: fmt(noon) }, { name: 'العصر', time: fmt(noon + ha(asr)) },
        { name: 'المغرب', time: fmt(noon + ha(-0.833)) }, { name: 'العشاء', time: fmt(noon + ha(-17)) }
      ];
    }
    function paintPrayers(list, label, lat, lon, src) {
      const q = calcQiblaAndDist(lat, lon);
      document.getElementById('qibla-lbl').textContent = q.deg + '° (' + q.km + ' كم)';
      document.getElementById('loc-status').textContent = label + ' • ' + src;
      const [fH, fM] = list[0].time.split(':').map(Number);
      const [mH, mM] = list[4].time.split(':').map(Number);
      const magMin = mH * 60 + mM, fajrMin = fH * 60 + fM + 1440;
      const thirdMin = Math.round(fajrMin - (fajrMin - magMin) / 3) % 1440;
      document.getElementById('night-third-lbl').textContent = String(Math.floor(thirdMin / 60)).padStart(2, '0') + ':' + String(thirdMin % 60).padStart(2, '0');

      const now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
      let nxt = list[0];
      for (const p of list) { const [h, m] = p.time.split(':').map(Number); if (h * 60 + m > cur) { nxt = p; break; } }
      document.getElementById('next-prayer-lbl').textContent = nxt.name + ' (' + nxt.time + ')';
      document.getElementById('prayer-grid').innerHTML = list.map(p =>
        '<div class="rounded-2xl p-3 text-center border ' + (p.name === nxt.name ? 'bg-amber-400/20 border-amber-300' : 'bg-white/10 border-white/15') + '">' +
          '<div class="text-xs text-emerald-100 font-semibold">' + p.name + '</div>' +
          '<div class="text-lg font-extrabold mt-0.5" dir="ltr">' + p.time + '</div>' +
        '</div>'
      ).join('');
    }
    let activeLat = CITIES[0].lat, activeLon = CITIES[0].lon, activeLabel = CITIES[0].name, activeTz = CITIES[0].tz;
    async function loadLocationPrayers(lat, lon, label, tzFallback) {
      activeLat = lat; activeLon = lon; activeLabel = label; activeTz = tzFallback;
      const method = document.getElementById('method-select').value || '3';
      paintPrayers(calcPrayers(lat, lon, tzFallback), label, lat, lon, 'حساب فلكي');
      try {
        const ts = Math.floor(Date.now() / 1000);
        const res = await fetch('https://api.aladhan.com/v1/timings/' + ts + '?latitude=' + lat + '&longitude=' + lon + '&method=' + method);
        const json = await res.json();
        const t = json?.data?.timings, h = json?.data?.date?.hijri;
        if (t) {
          const clean = (s) => String(s || '').split(' ')[0];
          const list = [
            { name: 'الفجر', time: clean(t.Fajr) }, { name: 'الشروق', time: clean(t.Sunrise) },
            { name: 'الظهر', time: clean(t.Dhuhr) }, { name: 'العصر', time: clean(t.Asr) },
            { name: 'المغرب', time: clean(t.Maghrib) }, { name: 'العشاء', time: clean(t.Isha) }
          ];
          if (h) document.getElementById('hijri-lbl').textContent = h.day + ' ' + (h.month?.ar || '') + ' ' + h.year + ' هـ';
          paintPrayers(list, label, lat, lon, 'Aladhan API');
        }
      } catch {}
    }
    const citySel = document.getElementById('city-select');
    citySel.innerHTML = CITIES.map((c, i) => '<option value="' + i + '">' + c.name + '</option>').join('');
    citySel.onchange = () => { const c = CITIES[Number(citySel.value) || 0]; loadLocationPrayers(c.lat, c.lon, c.name, c.tz); };
    document.getElementById('method-select').onchange = () => loadLocationPrayers(activeLat, activeLon, activeLabel, activeTz);
    loadLocationPrayers(activeLat, activeLon, activeLabel, activeTz);
    document.getElementById('btn-gps').onclick = () => {
      if (!navigator.geolocation) return;
      document.getElementById('loc-status').textContent = 'جاري تحديد موقعك...';
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude, lon = pos.coords.longitude;
        let label = 'موقعي (' + lat.toFixed(2) + ', ' + lon.toFixed(2) + ')';
        try {
          const g = await (await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=ar')).json();
          const place = g.city || g.locality || g.principalSubdivision;
          if (place) label = place + (g.countryName ? '، ' + g.countryName : '');
        } catch {}
        loadLocationPrayers(lat, lon, label, -new Date().getTimezoneOffset() / 60);
      }, () => { document.getElementById('loc-status').textContent = 'تعذر الوصول للموقع'; }, { timeout: 8000 });
    };

    // Quran 114 Surahs + Offline Cache + Speed + Tafsir + Bookmark
    const surahSel = document.getElementById('surah-select');
    const reciterSel = document.getElementById('reciter-select');
    const audioEl = document.getElementById('quran-audio');
    let showTafsir = false;

    let qFilter = 'all';
    let favSurahs = new Set([1, 18, 36, 67]);
    const offlineSurahs = new Set();
    try {
      const savedFavs = JSON.parse(localStorage.getItem('elkafi_fav_surahs') || 'null');
      if (Array.isArray(savedFavs)) favSurahs = new Set(savedFavs);
    } catch {}

    function renderSurahGrid(q = '') {
      const list = SURAHS.filter(([n, name]) => {
        if (q && !name.includes(q) && String(n) !== q) return false;
        if (qFilter === 'fav') return favSurahs.has(n);
        if (qFilter === 'offline') return offlineSurahs.has(n);
        return true;
      });
      const grid = document.getElementById('surah-grid');
      if (grid) {
        grid.innerHTML = list.map(([n, name, ay, t]) =>
          '<div class="isl-card border rounded-2xl p-2.5 flex items-center justify-between gap-2 hover:border-emerald-700">' +
            '<button type="button" data-sn="' + n + '" onclick="pickSurah(Number(this.dataset.sn))" class="flex-1 flex items-center gap-3 text-right">' +
              '<div class="diamond w-9 h-9 bg-emerald-800 text-white flex items-center justify-center shrink-0"><span class="text-xs font-extrabold">' + n + '</span></div>' +
              '<div><div class="text-xs font-extrabold">سورة ' + name + '</div><div class="text-[10px] isl-muted font-bold">' + t + ' • ' + ay + ' آية' + (offlineSurahs.has(n) ? ' • أوفلاين ✓' : '') + '</div></div>' +
            '</button>' +
            '<button type="button" data-fn="' + n + '" onclick="toggleFavSurah(Number(this.dataset.fn))" class="px-2 py-1 rounded-lg border isl-card text-sm shrink-0" aria-label="المفضلة">' + (favSurahs.has(n) ? '★' : '☆') + '</button>' +
          '</div>'
        ).join('') || '<div class="col-span-full text-xs isl-muted text-center py-4">لا توجد سور في هذا القسم بعد.</div>';
      }
    }
    window.pickSurah = (n) => { surahSel.value = String(n); loadSurah(); };
    window.toggleFavSurah = (n) => {
      if (favSurahs.has(n)) favSurahs.delete(n); else favSurahs.add(n);
      try { localStorage.setItem('elkafi_fav_surahs', JSON.stringify(Array.from(favSurahs))); } catch {}
      renderSurahGrid(document.getElementById('surah-search').value.trim());
    };
    document.querySelectorAll('.qflt').forEach(b => b.onclick = () => {
      qFilter = b.dataset.qflt;
      document.querySelectorAll('.qflt').forEach(x => x.className = 'qflt px-3 py-1.5 rounded-xl text-xs font-bold ' + (x === b ? 'bg-emerald-800 text-white' : 'border isl-card'));
      renderSurahGrid(document.getElementById('surah-search').value.trim());
    });

    function fillSurahSelect(q = '') {
      const list = SURAHS.filter(s => !q || s[1].includes(q) || String(s[0]) === q);
      surahSel.innerHTML = list.map(([n, name, ay, t]) => '<option value="' + n + '">' + n + '. ' + name + ' (' + ay + ' • ' + t + ')</option>').join('');
      renderSurahGrid(q);
    }
    fillSurahSelect();
    document.getElementById('surah-search').oninput = (e) => fillSurahSelect(e.target.value.trim());

    async function loadSurah() {
      const num = surahSel.value || '1';
      const rec = reciterSel.value || 'ar.alafasy';
      const mp3Url = 'https://cdn.islamic.network/quran/audio-surah/128/' + rec + '/' + num + '.mp3';
      let playSrc = mp3Url;
      const saveLbl = document.getElementById('save-audio-lbl');
      saveLbl.textContent = 'حفظ السورة أوفلاين';
      try {
        if ('caches' in window) {
          const cache = await caches.open('elkafi-quran-audio');
          const match = await cache.match(mp3Url);
          if (match) {
            playSrc = URL.createObjectURL(await match.blob());
            saveLbl.textContent = 'محفوظة أوفلاين ✓';
          }
        }
      } catch {}
      audioEl.src = playSrc;
      audioEl.playbackRate = Number(document.getElementById('speed-select').value) || 1;
      const box = document.getElementById('quran-ayahs');
      box.innerHTML = '<div class="text-xs isl-muted">جاري تحميل الآيات...</div>';
      try {
        const ed = showTafsir ? 'ar.muyassar' : 'ar.asad';
        const data = await (await fetch('https://api.alquran.cloud/v1/surah/' + num + '/' + ed)).json();
        const ayahs = data?.data?.ayahs || [];
        box.innerHTML = ayahs.map(a => '<span class="inline">' + a.text + ' <span class="text-emerald-700 font-bold text-xs">﴿' + a.numberInSurah + '﴾</span> </span>').join('');
      } catch {
        box.innerHTML = '<div class="text-xs text-amber-700">تعذر تحميل النص؛ التلاوة المحفوظة تعمل دون اتصال.</div>';
      }
    }
    try { const bm = localStorage.getItem('elkafi_surah_bm'); if (bm) surahSel.value = bm; } catch {}
    surahSel.onchange = loadSurah;
    reciterSel.onchange = loadSurah;
    document.getElementById('speed-select').onchange = (e) => { audioEl.playbackRate = Number(e.target.value) || 1; };
    document.getElementById('btn-tafsir').onclick = () => {
      showTafsir = !showTafsir;
      document.getElementById('btn-tafsir').textContent = showTafsir ? 'عرض الآيات' : 'التفسير الميسر';
      loadSurah();
    };
    document.getElementById('btn-bookmark-surah').onclick = () => {
      try { localStorage.setItem('elkafi_surah_bm', surahSel.value); } catch {}
      document.getElementById('btn-bookmark-surah').textContent = 'تم الحفظ ✓';
      setTimeout(() => { document.getElementById('btn-bookmark-surah').textContent = 'حفظ موضع القراءة'; }, 1500);
    };
    document.getElementById('btn-save-audio').onclick = async () => {
      const num = surahSel.value || '1', rec = reciterSel.value || 'ar.alafasy';
      const mp3Url = 'https://cdn.islamic.network/quran/audio-surah/128/' + rec + '/' + num + '.mp3';
      const lbl = document.getElementById('save-audio-lbl');
      if (!('caches' in window)) { lbl.textContent = 'المتصفح لا يدعم التخزين'; return; }
      lbl.textContent = 'جاري التحميل...';
      try {
        const cache = await caches.open('elkafi-quran-audio');
        await cache.add(mp3Url);
        lbl.textContent = 'محفوظة أوفلاين ✓';
      } catch { lbl.textContent = 'تعذر الحفظ'; }
    };
    loadSurah();

    // Azkar + Custom + Asma Allah + Tasbih with Vibration
    let activeZ = 'morning';
    let customAzkar = [];
    try { customAzkar = JSON.parse(localStorage.getItem('elkafi_custom_azkar') || '[]'); } catch {}
    function renderAzkar() {
      const wrap = document.getElementById('azkar-list');
      document.getElementById('custom-zekr-bar').classList.toggle('hidden', activeZ !== 'custom');
      if (activeZ === 'asma') {
        wrap.innerHTML = '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + ASMA.map(([n, m]) =>
          '<div class="p-3 rounded-xl border isl-card"><div class="font-extrabold text-sm text-emerald-800 dark:text-emerald-400">' + n + '</div><div class="text-[11px] isl-muted">' + m + '</div></div>'
        ).join('') + '</div>';
        return;
      }
      const items = activeZ === 'custom' ? customAzkar : (AZKAR[activeZ] || []);
      wrap.innerHTML = items.map(z =>
        '<div class="p-3.5 rounded-2xl border isl-card flex items-center justify-between gap-3">' +
          '<p class="text-xs sm:text-sm font-semibold leading-relaxed">' + z.text + '</p>' +
          '<button type="button" onclick="decZekr(this)" data-rem="' + (z.count || 1) + '" class="px-3.5 py-2 rounded-xl bg-emerald-800 text-white text-xs font-extrabold shrink-0">' + (z.count || 1) + '</button>' +
        '</div>'
      ).join('') || '<div class="text-xs isl-muted">أضف أذكارك الخاصة من الخانة أعلاه.</div>';
    }
    window.decZekr = (btn) => {
      let r = Number(btn.dataset.rem || 0);
      if (r > 1) { r--; btn.dataset.rem = r; btn.textContent = r; }
      else { btn.dataset.rem = 0; btn.textContent = '✓'; btn.className = 'px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-extrabold shrink-0'; }
    };
    document.querySelectorAll('.ztab').forEach(b => b.onclick = () => {
      activeZ = b.dataset.ztab;
      document.querySelectorAll('.ztab').forEach(x => { x.className = 'ztab px-2.5 py-1.5 rounded-lg ' + (x === b ? 'bg-emerald-800 text-white' : 'isl-muted'); });
      renderAzkar();
    });
    document.getElementById('btn-add-zekr').onclick = () => {
      const val = document.getElementById('custom-zekr-in').value.trim();
      if (!val) return;
      customAzkar.unshift({ text: val, count: 1 });
      try { localStorage.setItem('elkafi_custom_azkar', JSON.stringify(customAzkar)); } catch {}
      document.getElementById('custom-zekr-in').value = '';
      renderAzkar();
    };
    renderAzkar();

    let tCount = 0, tTotal = 0;
    try { tTotal = Number(localStorage.getItem('elkafi_tasbih_total') || 0); } catch {}
    document.getElementById('tasbih-total').textContent = tTotal;
    document.getElementById('btn-tasbih').onclick = () => {
      tCount++; tTotal++;
      if (navigator.vibrate) navigator.vibrate(tCount % 33 === 0 ? 60 : 18);
      document.getElementById('tasbih-count').textContent = tCount;
      document.getElementById('tasbih-total').textContent = tTotal;
      try { localStorage.setItem('elkafi_tasbih_total', String(tTotal)); } catch {}
    };
    document.getElementById('btn-tasbih-reset').onclick = () => { tCount = 0; document.getElementById('tasbih-count').textContent = '0'; };

    // Worship Tracker, Qada & Khatmah
    const PRAYER_KEYS = ['الفجر','الظهر','العصر','المغرب','العشاء','الوتر'];
    let checks = {};
    try { checks = JSON.parse(localStorage.getItem('elkafi_checks_' + new Date().toDateString()) || '{}'); } catch {}
    function renderChecks() {
      const done = PRAYER_KEYS.filter(k => checks[k]).length;
      document.getElementById('streak-lbl').textContent = done >= 5 ? '1' : '0';
      document.getElementById('daily-checks').innerHTML = PRAYER_KEYS.map(k =>
        '<button type="button" data-k="' + k + '" onclick="toggleChk(this.dataset.k)" class="py-2 px-2.5 rounded-xl border text-right flex justify-between ' + (checks[k] ? 'bg-emerald-800 text-white border-emerald-800' : 'isl-card') + '">' +
          '<span>' + k + '</span><span>' + (checks[k] ? '✓' : '○') + '</span>' +
        '</button>'
      ).join('');
    }
    window.toggleChk = (k) => {
      checks[k] = !checks[k];
      try { localStorage.setItem('elkafi_checks_' + new Date().toDateString(), JSON.stringify(checks)); } catch {}
      renderChecks();
    };
    renderChecks();

    let qada = 0, juz = 0;
    try { qada = Number(localStorage.getItem('elkafi_qada') || 0); juz = Number(localStorage.getItem('elkafi_juz') || 0); } catch {}
    function paintTrackerNums() {
      document.getElementById('qada-val').textContent = qada;
      document.getElementById('khatmah-lbl').textContent = 'الختمة: ' + juz + ' / 30 جزء';
      document.getElementById('khatmah-bar').style.width = Math.min(100, Math.round(juz * 100 / 30)) + '%';
    }
    paintTrackerNums();
    document.getElementById('btn-qada-done').onclick = () => { if (qada > 0) qada--; try { localStorage.setItem('elkafi_qada', String(qada)); } catch {} paintTrackerNums(); };
    document.getElementById('btn-qada-add').onclick = () => { qada += 5; try { localStorage.setItem('elkafi_qada', String(qada)); } catch {} paintTrackerNums(); };
    document.getElementById('btn-juz-inc').onclick = () => { if (juz < 30) juz++; try { localStorage.setItem('elkafi_juz', String(juz)); } catch {} paintTrackerNums(); };
    document.getElementById('btn-juz-reset').onclick = () => { juz = 0; try { localStorage.setItem('elkafi_juz', '0'); } catch {} paintTrackerNums(); };

    // Tools: Zakat, Tawaf, Quiz
    document.getElementById('btn-calc-zakat').onclick = () => {
      const cash = Number(document.getElementById('zak-cash').value || 0);
      const gold = Number(document.getElementById('zak-gold').value || 0);
      const debt = Number(document.getElementById('zak-debt').value || 0);
      const net = Math.max(0, cash + gold - debt);
      document.getElementById('zak-res').textContent = 'الزكاة الواجبة (إذا بلغ النصاب وحال الحول): ' + (net * 0.025).toFixed(2);
    };
    let tawaf = 0;
    document.getElementById('btn-tawaf-inc').onclick = () => {
      tawaf = tawaf >= 7 ? 1 : tawaf + 1;
      document.getElementById('tawaf-count').textContent = tawaf + ' / 7';
    };
    document.getElementById('btn-tawaf-reset').onclick = () => { tawaf = 0; document.getElementById('tawaf-count').textContent = '0 / 7'; };

    let qIdx = 0, qScore = 0;
    function renderQuiz() {
      const item = QUIZZES[qIdx % QUIZZES.length];
      document.getElementById('quiz-q').textContent = (qIdx + 1) + '. ' + item.q;
      document.getElementById('quiz-opts').innerHTML = item.opts.map((o, i) =>
        '<button type="button" onclick="ansQuiz(' + i + ')" class="w-full text-right px-3 py-2 rounded-xl border isl-card text-xs font-bold hover:border-emerald-700">' + o + '</button>'
      ).join('');
    }
    window.ansQuiz = (i) => {
      const item = QUIZZES[qIdx % QUIZZES.length];
      if (i === item.ans) qScore += 10;
      document.getElementById('quiz-score').textContent = qScore + ' نقطة';
      qIdx++;
      renderQuiz();
    };
    renderQuiz();

    // Lessons & Hadith Search
    async function loadLessons() {
      const cat = document.getElementById('lesson-cat').value;
      const wrap = document.getElementById('lessons-grid');
      try {
        const data = await (await fetch('/api/v1/islamic/lessons' + (cat ? '?category=' + encodeURIComponent(cat) : ''))).json();
        wrap.innerHTML = (data.lessons || []).map(l =>
          '<article class="isl-card border rounded-2xl p-5 shadow-sm space-y-2">' +
            '<div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">' + l.category + '</span><span class="text-[11px] isl-muted">' + l.scholar + '</span></div>' +
            '<h3 class="font-extrabold text-sm sm:text-base">' + l.title + '</h3>' +
            '<p class="text-xs isl-muted leading-relaxed">' + l.summary + '</p>' +
          '</article>'
        ).join('') || '<div class="text-xs isl-muted">لا توجد دروس في هذا القسم بعد.</div>';
      } catch { wrap.innerHTML = '<div class="text-xs isl-muted">تعذر تحميل الدروس.</div>'; }
    }
    document.getElementById('lesson-cat').onchange = loadLessons;
    loadLessons();

    let allHadiths = [
      { hadithnumber: 1, text: 'عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللَّهِ ﷺ يَقُولُ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ...»' },
      { hadithnumber: 2, text: 'عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ: «مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ».' }
    ];
    function paintHadiths(q = '') {
      const list = allHadiths.filter(h => !q || String(h.text).includes(q)).slice(0, 10);
      document.getElementById('hadith-grid').innerHTML = list.map(h =>
        '<article class="p-4 rounded-2xl border isl-card space-y-1"><div class="text-[11px] font-extrabold text-amber-700">الحديث ' + h.hadithnumber + '</div><p class="text-xs leading-relaxed font-semibold">' + h.text + '</p></article>'
      ).join('');
    }
    document.getElementById('hadith-search').oninput = (e) => paintHadiths(e.target.value.trim());
    paintHadiths();
    fetch('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nawawi.json').then(r => r.json()).then(j => {
      if (j?.hadiths?.length) { allHadiths = j.hadiths; paintHadiths(); }
    }).catch(() => {});

    // AI Assistant
    document.querySelectorAll('.ai-chip').forEach(b => b.onclick = () => { document.getElementById('ai-q').value = b.textContent; });
    document.getElementById('ai-form').onsubmit = async (e) => {
      e.preventDefault();
      const q = document.getElementById('ai-q').value.trim();
      if (!q) return;
      const btn = document.getElementById('ai-btn'), box = document.getElementById('ai-ans');
      btn.disabled = true; btn.textContent = 'جاري البحث...';
      try {
        const res = await fetch('/api/v1/islamic/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q }) });
        const data = await res.json();
        box.textContent = data.answer || data.error || 'تعذر الحصول على إجابة.';
        box.classList.remove('hidden');
      } catch {
        box.textContent = 'تعذر الاتصال بالمساعد الذكي.';
        box.classList.remove('hidden');
      } finally { btn.disabled = false; btn.textContent = 'اسأل المساعد'; }
    };
  </script>
</body>
</html>`;
}
