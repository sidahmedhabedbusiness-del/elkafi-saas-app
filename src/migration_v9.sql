-- نفّذ هذا الملف مرة واحدة فقط في Cloudflare D1 Console لربط باقة Pro بحساب المستخدم بالكامل
ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free';
UPDATE users SET plan = 'pro' WHERE id IN (SELECT owner_id FROM sites WHERE plan = 'pro');
