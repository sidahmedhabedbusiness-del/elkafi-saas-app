# الكافي SaaS v8 — قوالب صناع المحتوى والمطاعم والمعارض + السلة عبر واتساب + إشعارات تيليجرام

## خطوات التحديث

1. **تحديث قاعدة البيانات (`migration_v8.sql`):**
   - نفّذ محتوى `migration_v8.sql` في **Cloudflare D1 Console** (يضيف `telegram_chat_id`, `video_url`, `links_json`).

2. **ربط بوت تيليجرام (`TELEGRAM_BOT_TOKEN`):**
   - افتح **`elkafi-saas` ← Settings ← Variables and Secrets ← Add**، وأضف سراً باسم **`TELEGRAM_BOT_TOKEN`** وضع فيه توكن البوت الخاص بك.
   - (اختياري) ضع `ADMIN_TELEGRAM_ID` في `wrangler.toml` لتصلك تنبيهات طلبات الترقية إلى Pro على تيليجرام فوراً.

3. **رفع الملفات إلى GitHub:**
   - ارفع ملفات هذه الحزمة إلى مستودع **`elkafi-saas-app`**.
