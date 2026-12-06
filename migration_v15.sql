-- نفّذ هذا الملف في Cloudflare D1 Console لتفعيل التحكم في الإعلانات لكل موقع مجاني
ALTER TABLE sites ADD COLUMN ads_enabled INTEGER NOT NULL DEFAULT 1;
INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('ads_global_enabled', '0');
INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('ads_slot_html', '');
