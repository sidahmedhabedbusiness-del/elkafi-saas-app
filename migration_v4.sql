-- نفّذ هذا الملف في Cloudflare D1 Console لتفعيل قيود المجاني ومزايا Pro ولوحة المطور الموسعة دون حذف أي بيانات
ALTER TABLE sites ADD COLUMN ai_uses INTEGER NOT NULL DEFAULT 0;
ALTER TABLE sites ADD COLUMN announcement TEXT NOT NULL DEFAULT '';
ALTER TABLE sites ADD COLUMN pro_expires_at TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN is_banned INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS upgrade_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  site_id TEXT NOT NULL,
  phone TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  transaction_ref TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS platform_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO platform_settings (key, value) VALUES
  ('global_banner', ''),
  ('pro_price_mru', '500 MRU / شهر'),
  ('payment_phone', '+22237239866'),
  ('free_max_sites', '2'),
  ('free_max_items', '6'),
  ('free_max_ai', '3');
