# الكافي SaaS v6 — المدونة + Google Search Console + SEO & GEO

## خطوات التفعيل السريعة

1. **تحديث قاعدة البيانات (`migration_v6.sql`):**
   - ادخل في Cloudflare إلى **D1 SQL Database ← `elkafi-saas-db` ← Console**، الصق محتوى `migration_v6.sql` واضغط **Execute** (يضيف جدول المدونة و3 مقالات جاهزة).

2. **رفع الملفات إلى GitHub:**
   - ارفع ملفات هذه الحزمة إلى مستودع **`elkafi-saas-app`**.

3. **الربط مع Google Search Console:**
   - ادخل إلى [Google Search Console](https://search.google.com/search-console) وأضف دومين `elkafi.app`.
   - إذا طلب منك رمز تحقق HTML Meta (`google-site-verification`)، انسخ الرمز وضعه في **`/admin` ← إعدادات المنصة ← رمز تحقق Google Search Console**.
   - من قائمة **Sitemaps** في Google Search Console أضف الرابط: `sitemap.xml`.
   - تم تفعيل ملف **`/llms.txt`** وبيانات **`JSON-LD`** تلقائياً لظهور المنصة في محركات البحث والذكاء الاصطناعي (GEO).
