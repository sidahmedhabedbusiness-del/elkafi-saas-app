-- نفّذ هذا الملف في Cloudflare D1 Console لإضافة حقول صانع المحتوى وإشعارات تيليجرام دون حذف أي بيانات
ALTER TABLE sites ADD COLUMN telegram_chat_id TEXT NOT NULL DEFAULT '';
ALTER TABLE sites ADD COLUMN video_url TEXT NOT NULL DEFAULT '';
ALTER TABLE sites ADD COLUMN links_json TEXT NOT NULL DEFAULT '[]';
