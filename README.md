# الكافي SaaS (`*.elkafi.app`) — النسخة الأولى المجانية ($0)

نظام SaaS متكامل مبني على **Cloudflare Workers + D1** يتيح لأي مستخدم إنشاء موقعه الخاص بنطاق فرعي (`example.elkafi.app`) مع لوحة تحكم معزولة تماماً.

## خطوات التحديث والنشر من المتصفح (بدون أوامر CLI)

1. **تحديث مستودع GitHub:**
   - ارفع ملفات هذا المجلد إلى مستودعك في GitHub (أو استبدل الملفات في مستودع `elkafi.app` الحالي).

2. **إعداد قاعدة بيانات Cloudflare D1:**
   - من لوحة Cloudflare ادخل إلى **Workers & Pages ← D1 SQL Database**.
   - اختر قاعدة `elkafi_db` (أو أنشئ قاعدة جديدة) وانسخ **Database ID** وضعه في ملف `wrangler.toml` مكان `REPLACE_WITH_YOUR_D1_DATABASE_ID`.
   - افتح تبويب **Console** داخل قاعدة البيانات والصق محتوى ملف `schema.sql` ثم اضغط **Execute**.

3. **إعداد المتغير السري للأمان (`JWT_SECRET`):**
   - في إعدادات الـ Worker ← **Settings ← Variables and Secrets** أضف سراً جديداً باسم `JWT_SECRET` بقيمة عشوائية طويلة.

4. **تفعيل النطاقات الفرعية التلقائية (`*.elkafi.app`):**
   - في إعدادات DNS لدومين `elkafi.app` أضف سجل `CNAME` أو `A` (مع تفعيل السحابة البرتقالية Proxied):
     - Name: `*`
     - Target / Content: `elkafi.app` (أو `192.0.2.1` إذا كان التوجيه عبر Worker Route)
   - في إعدادات الـ Worker ← **Settings ← Domains & Routes** أضف مسارين:
     - `elkafi.app/*`
     - `*.elkafi.app/*`

بمجرد الحفظ والنشر من GitHub، سيعمل الموقع الرئيسي ولوحة التحكم على `elkafi.app` وكل موقع جديد ينشئه المستخدم سيعمل فوراً على `name.elkafi.app`.
