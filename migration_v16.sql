-- نفّذ هذا الملف في Cloudflare D1 Console لتفعيل نظام العمولة والموقع الواحد
ALTER TABLE users ADD COLUMN referral_code TEXT;
ALTER TABLE users ADD COLUMN referred_by TEXT;
ALTER TABLE users ADD COLUMN affiliate_balance_mru INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN affiliate_total_earned INTEGER NOT NULL DEFAULT 0;
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_ref_code ON users(referral_code);

CREATE TABLE IF NOT EXISTS affiliate_commissions (
  id TEXT PRIMARY KEY,
  referrer_id TEXT NOT NULL,
  referred_user_id TEXT NOT NULL UNIQUE,
  amount_mru INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS affiliate_payouts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  amount_mru INTEGER NOT NULL,
  phone TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_payouts_user ON affiliate_payouts(user_id, created_at DESC);

INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('affiliate_rate_pct', '10');
INSERT OR IGNORE INTO platform_settings (key, value) VALUES ('affiliate_min_payout', '200');
