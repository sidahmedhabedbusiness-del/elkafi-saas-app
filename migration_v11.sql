-- نفّذ هذا الملف في Cloudflare D1 Console لإضافة روابط حسابات المنصة الرسمية في الإعدادات
INSERT OR IGNORE INTO platform_settings (key, value) VALUES
  ('platform_socials', '[{"name":"تيك توك","url":"https://tiktok.com/@elkafi.app"},{"name":"فيسبوك","url":"https://www.facebook.com/share/1DfHX5m6Pq/"},{"name":"واتساب","url":"https://wa.me/message/QFMIRO5HVSGTN1"}]');
