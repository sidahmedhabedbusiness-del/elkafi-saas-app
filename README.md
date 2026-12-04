# الكافي SaaS v2 — التحديث الشامل + Workers AI + لوحة المالك

## خطوات التحديث على مشروعك الحالي (`elkafi-saas-app`)

1. **تحديث قاعدة البيانات بدون حذف بياناتك (`migration_v2.sql`):**
   - ادخل في Cloudflare إلى **D1 SQL Database ← `elkafi-saas-db` ← Console**.
   - الصق محتوى ملف `migration_v2.sql` واضغط **Run** (لإضافة أعمدة الشعار والصور والروابط دون المساس بـ `test.elkafi.app`).

2. **تفعيل لوحة المالك (`/admin`):**
   - في ملف `wrangler.toml` استبدل `REPLACE_WITH_YOUR_ADMIN_EMAIL` ببريدك الإلكتروني الذي سجلت به في المنصة.

3. **تحديث الملفات على GitHub:**
   - ارفع ملفات هذه الحزمة إلى مستودع **`elkafi-saas-app`**، وسيقوم Cloudflare تلقائياً بإعادة البناء وتفعيل:
     - **صفحة الهبوط ولوحة التحكم المبوّبة** على `https://elkafi.app`
     - **توليد المحتوى بالذكاء الاصطناعي** عبر **Cloudflare Workers AI**
     - **لوحة المالك (Super Admin)** على `https://elkafi.app/admin`
