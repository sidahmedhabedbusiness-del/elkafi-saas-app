-- تشغيل هذا الملف في Cloudflare D1 Console لتحديث القاعدة الحالية دون حذف أي بيانات
ALTER TABLE sites ADD COLUMN logo_url TEXT NOT NULL DEFAULT '';
ALTER TABLE sites ADD COLUMN social_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE site_items ADD COLUMN image_url TEXT NOT NULL DEFAULT '';
