# الكافي SaaS v5 — تخزين الصور عبر R2 + تسريع المواقع عبر Workers KV

## خطوات التفعيل في Cloudflare (دقيقة واحدة من المتصفح)

1. **إنشاء مخزن الصور (`R2 Object Storage`):**
   - من القائمة اليسرى في Cloudflare ادخل إلى **R2 Object Storage ← Create bucket**.
   - اكتب الاسم بالضبط: `elkafi-media` ثم اضغط **Create bucket**.

2. **إنشاء ذاكرة الكاش (`Workers KV`):**
   - من القائمة اليسرى ادخل إلى **Workers KV ← Create a namespace**.
   - اكتب اسماً مثل `elkafi-cache` ثم انسخ **ID** الخاص به وضعه في `wrangler.toml` مكان `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`.

3. **رفع الملفات إلى GitHub:**
   - ارفع ملفات هذه الحزمة إلى مستودع **`elkafi-saas-app`**، وسيقوم Cloudflare بالبناء والنشر تلقائياً.
   - *(ملاحظة: لا توجد تغييرات على قاعدة بيانات D1 في هذا التحديث).*
