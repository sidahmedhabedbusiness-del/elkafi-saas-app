-- نفّذ هذا الملف في Cloudflare D1 Console لتحديث القاعدة الحالية دون حذف بياناتك
ALTER TABLE sites ADD COLUMN views_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE sites ADD COLUMN custom_domain TEXT NOT NULL DEFAULT '';
CREATE UNIQUE INDEX IF NOT EXISTS idx_sites_custom_domain ON sites(custom_domain) WHERE custom_domain != '';
