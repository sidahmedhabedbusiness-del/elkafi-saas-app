import { renderPlatformFooter } from './brand-ui';

export function renderLegalHtml(type: 'privacy' | 'terms', rootDomain: string, socialsRaw = ''): string {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'سياسة الخصوصية وملفات الارتباط (Cookies)' : 'شروط الاستخدام';
  const body = isPrivacy
    ? `
      <p>نحترم خصوصيتك في <strong>الكافي (${rootDomain})</strong> ونلتزم بحماية بياناتك وبيانات متجرك.</p>
      <h2 class="font-bold text-base pt-2">1. البيانات التي نجمعها</h2>
      <p>نجمع فقط المعلومات الضرورية لتشغيل حسابك ومواقعك: الاسم، البريد الإلكتروني، محتوى الموقع الذي تنشئه، وطلبات زوار موقعك.</p>
      <h2 class="font-bold text-base pt-2">2. ملفات تعريف الارتباط (Cookies والتخزين المحلي)</h2>
      <p>نستخدم تخزين المتصفح المحلي وملفات تعريف الارتباط لحفظ جلسة تسجيل دخولك بأمان وتذكر تفضيل المظهر (ليلي/نهاري) دون تتبع إعلاني مزعج.</p>
      <h2 class="font-bold text-base pt-2">3. أمان البيانات وعدم مشاركتها</h2>
      <p>تُحفظ بيانات كل مشترك بمعزل تام على بنية Cloudflare، ولا نبيع أو نشارك بيانات عملائك مع أي طرف ثالث.</p>
      <h2 class="font-bold text-base pt-2">4. حذف الحساب</h2>
      <p>يمكنك طلب حذف حسابك وجميع بياناتك في أي وقت عبر قسم الدعم المباشر داخل لوحة التحكم.</p>
    `
    : `
      <p>باستخدامك لمنصة <strong>الكافي (${rootDomain})</strong> فإنك توافق على الشروط التالية:</p>
      <h2 class="font-bold text-base pt-2">1. الاستخدام المسموح</h2>
      <p>تُستخدم المنصة لإنشاء مواقع قانونية وتجارية وخدمية مشروعة. يُمنع نشر أي محتوى احتيالي أو مخالف للقوانين أو ينتهك حقوق الغير.</p>
      <h2 class="font-bold text-base pt-2">2. الباقات والترقية</h2>
      <p>الباقة المجانية متاحة وفق الحدود المعلنة، وتُفعّل باقة Pro بعد تأكيد التحويل المحلي عبر بنكيلي أو سداد أو مصرفي.</p>
      <h2 class="font-bold text-base pt-2">3. مسؤولية المحتوى</h2>
      <p>صاحب كل نطاق فرعي مسؤول مسؤولية كاملة عن المنتجات والأسعار والطلبات المنشورة في موقعه.</p>
      <h2 class="font-bold text-base pt-2">4. إيقاف الحسابات المخالفة</h2>
      <p>يحق لإدارة المنصة تعليق أو حذف أي موقع يثبت استخدامه في الاحتيال أو الإضرار بالمنصة.</p>
    `;

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — الكافي</title>
  <link rel="icon" type="image/png" href="/favicon.png" />
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>body{font-family:'Cairo',system-ui,sans-serif;}</style>
</head>
<body class="bg-white text-neutral-950 min-h-screen overflow-x-hidden flex flex-col">
  <header class="bg-white/80 backdrop-blur-md border-b border-neutral-200 sticky top-0 z-20">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="/" class="inline-flex items-center"><img src="/logo.png" alt="الكافي" class="h-10 w-auto object-contain" /></a>
      <a href="/" class="text-xs font-bold bg-neutral-950 text-white px-4 py-2 rounded-xl">العودة للمنصة</a>
    </div>
  </header>
  <main class="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
    <article class="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-3 text-sm text-neutral-700 leading-relaxed">
      <h1 class="text-2xl font-extrabold text-neutral-950 mb-4">${title}</h1>
      ${body}
    </article>
  </main>
  ${renderPlatformFooter(socialsRaw, rootDomain)}
</body>
</html>`;
}
