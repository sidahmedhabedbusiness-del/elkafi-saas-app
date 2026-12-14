import { Hono } from 'hono';
import { renderAdminHtml } from './admin-html';
import { renderLegalHtml } from './legal-html';
import { getLogoBytes, getOgImageBytes } from './brand-assets';
import { DEFAULT_PLATFORM_SOCIALS } from './brand-ui';
import { BlogPost, renderBlogListHtml, renderBlogPostHtml } from './blog-html';
import { renderPricingHtml } from './pricing-html';
import { renderIslamicPlatformHtml } from './islamic-html';
import { hashPassword, signJwt, verifyJwt, verifyPassword } from './auth';
import { renderLandingAndDashboardHtml } from './landing-html';
import { renderTenantSiteHtml, SiteItemRecord, SiteRecord } from './tenant-html';

type Env = {
  DB: D1Database;
  AI?: { run: (model: string, input: unknown) => Promise<any> };
  MEDIA?: R2Bucket;
  CACHE?: KVNamespace;
  ROOT_DOMAIN: string;
  ADMIN_EMAIL?: string;
  ADMIN_TELEGRAM_ID?: string;
  TELEGRAM_BOT_TOKEN?: string;
  JWT_SECRET: string;
};

type Variables = {
  user: { sub: string; email: string; name: string };
};

const RESERVED_SUBDOMAINS = new Set([
  'www', 'api', 'dash', 'admin', 'app', 'mail', 'support', 'billing', 'customers', 'static', 'cdn',
]);

const app = new Hono<{ Bindings: Env; Variables: Variables }>();


async function verifyCustomDomainDns(domain: string, rootDomain: string): Promise<{ ok: boolean; error?: string }> {
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain) || domain.endsWith(rootDomain)) {
    return { ok: false, error: 'صيغة الدومين غير صالحة' };
  }
  try {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=CNAME`, {
      headers: { Accept: 'application/dns-json' },
    });
    const data: any = await res.json().catch(() => ({}));
    const answers: any[] = Array.isArray(data?.Answer) ? data.Answer : [];
    const expected1 = `customers.${rootDomain}`;
    const valid = answers.some((a) => {
      const target = String(a?.data || '').toLowerCase().replace(/\.$/, '');
      return target === expected1 || target === rootDomain || target.endsWith(`.${rootDomain}`);
    });
    if (!valid) {
      return { ok: false, error: `الدومين (${domain}) غير مربوط بعد: أضف سجل CNAME يشير إلى ${expected1} ثم أعد المحاولة` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'تعذر التحقق من سجل DNS حالياً، حاول مرة أخرى' };
  }
}

function resolveHost(hostHeader: string | undefined, rootDomain: string) {
  const host = (hostHeader || '').split(':')[0].toLowerCase();
  if (!host || host === rootDomain || host === `www.${rootDomain}` || host === `dash.${rootDomain}` || host.endsWith('.workers.dev')) {
    return { isPlatform: true, subdomain: null, customDomain: null, host };
  }
  if (host.endsWith(`.${rootDomain}`)) {
    const sub = host.slice(0, -(rootDomain.length + 1));
    if (sub && !sub.includes('.')) return { isPlatform: false, subdomain: sub, customDomain: null, host };
  }
  return { isPlatform: false, subdomain: null, customDomain: host, host };
}

async function findSiteByHost(db: D1Database, hostHeader: string | undefined, rootDomain: string): Promise<SiteRecord | null> {
  const resolved = resolveHost(hostHeader, rootDomain);
  if (resolved.isPlatform) return null;
  if (resolved.subdomain) return db.prepare('SELECT * FROM sites WHERE subdomain = ? AND is_active = 1').bind(resolved.subdomain).first<SiteRecord>();
  if (resolved.customDomain) return db.prepare('SELECT * FROM sites WHERE custom_domain = ? AND is_active = 1').bind(resolved.customDomain).first<SiteRecord>();
  return null;
}

async function invalidateSiteCache(env: Env, siteId: string) {
  if (!env.CACHE) return;
  const rootDomain = env.ROOT_DOMAIN || 'elkafi.app';
  const site = await env.DB.prepare('SELECT subdomain, custom_domain FROM sites WHERE id = ?').bind(siteId).first<{ subdomain: string; custom_domain?: string }>();
  if (!site) return;
  await env.CACHE.delete(`site_html:${site.subdomain}.${rootDomain}`);
  if (site.custom_domain) await env.CACHE.delete(`site_html:${site.custom_domain}`);
}

const DEFAULT_SW_JS = '';

function buildActiveAdSlots(st: Record<string, string>): Record<string, string> {
  if (st.ads_global_enabled !== '1') return {};
  const map: Record<string, string> = {};
  try {
    const arr = JSON.parse(st.ads_slots_json || '[]');
    if (Array.isArray(arr)) {
      for (const s of arr) {
        if (s && s.id && s.enabled !== false && String(s.html || '').trim()) {
          map[String(s.id)] = String(s.html);
        }
      }
    }
  } catch {}
  if (!map.tenant_pre_about && (st.ads_slot_html || '').trim()) {
    map.tenant_pre_about = st.ads_slot_html;
  }
  return map;
}

async function getPlatformSettings(db: D1Database): Promise<Record<string, string>> {
  const defaults: Record<string, string> = {
    global_banner: '',
    pro_price_mru: '500 MRU / شهر',
    payment_phone: '+22237239866',
    free_max_sites: '2',
    free_max_items: '6',
    free_max_ai: '3',
    platform_socials: JSON.stringify(DEFAULT_PLATFORM_SOCIALS),
    sw_js_code: DEFAULT_SW_JS,
    ads_slots_json: '[]',
  };
  try {
    const { results } = await db.prepare('SELECT key, value FROM platform_settings').all<{ key: string; value: string }>();
    for (const r of results) defaults[r.key] = r.value;
  } catch {}
  return defaults;
}

async function getUserFromRequest(c: { req: { header: (k: string) => string | undefined }; env: Env }) {
  const auth = c.req.header('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  return verifyJwt(token, c.env.JWT_SECRET || 'dev-secret');
}


function safeParseAiJson(raw: string): any {
  const cleaned = raw.replace(/```json|```/g, '').trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    const fixed = match[0].replace(/[\x00-\x1F]+/g, (ch) => (ch === '\n' ? '\\n' : ch === '\r' ? '' : ch === '\t' ? ' ' : ''));
    return JSON.parse(fixed);
  }
}

function extractAiText(aiRes: any): string {
  if (typeof aiRes?.response === 'string') return aiRes.response;
  if (typeof aiRes?.response === 'object' && aiRes?.response !== null) return JSON.stringify(aiRes.response);
  return aiRes?.choices?.[0]?.message?.content || '';
}


async function sendTelegramMessage(botToken: string | undefined, chatId: string | undefined, text: string): Promise<{ ok: boolean; error?: string }> {
  if (!botToken || !chatId) return { ok: false, error: 'Missing token or chat_id' };
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken.trim()}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId.trim(), text }),
    });
    const data: any = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return { ok: false, error: data.description || `HTTP ${res.status}` };
    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: e?.message || 'Network error' };
  }
}


app.get('/logo.png', () => new Response(getLogoBytes(), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } }));
app.get('/favicon.png', () => new Response(getLogoBytes(), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } }));
app.get('/og-image.png', () => new Response(getOgImageBytes(), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } }));

app.get('/api/health', (c) => c.json({ ok: true, service: 'elkafi-islamic-v24', r2: !!c.env.MEDIA, kv: !!c.env.CACHE }));

app.get('/sw.js', async (c) => {
  const st = await getPlatformSettings(c.env.DB);
  const swCode = (st.sw_js_code || '').trim() || DEFAULT_SW_JS;
  return new Response(swCode, {
    status: 200,
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Service-Worker-Allowed': '/',
      'Cache-Control': 'public, max-age=300',
    },
  });
});

// Serve R2 Media files with long-lived edge cache
app.get('/media/*', async (c) => {
  if (!c.env.MEDIA) return c.notFound();
  const key = c.req.path.replace(/^\/media\//, '');
  if (!key || key.includes('..')) return c.notFound();
  const obj = await c.env.MEDIA.get(key);
  if (!obj) return c.notFound();
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return new Response(obj.body, { headers });
});

app.post('/api/public/lead', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const site = await findSiteByHost(c.env.DB, c.req.header('host'), rootDomain);
  if (!site) return c.json({ error: 'Site not found' }, 404);
  const body = await c.req.json<{ customer_name?: string; customer_phone?: string; message?: string }>();
  if (!body.customer_name || !body.customer_phone || !body.message) return c.json({ error: 'Missing fields' }, 400);
  await c.env.DB.prepare('INSERT INTO site_leads (id, site_id, customer_name, customer_phone, message) VALUES (?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), site.id, body.customer_name.slice(0, 120), body.customer_phone.slice(0, 40), body.message.slice(0, 1500))
    .run();
  if (site.telegram_chat_id && c.env.TELEGRAM_BOT_TOKEN) {
    const msg = `📩 طلب جديد على ${site.title} (${site.subdomain})\n👤 الاسم: ${body.customer_name}\n📱 الهاتف: ${body.customer_phone}\n📝 التفاصيل: ${body.message}`;
    c.executionCtx.waitUntil(sendTelegramMessage(c.env.TELEGRAM_BOT_TOKEN, site.telegram_chat_id, msg));
  }
  return c.json({ ok: true });
});


function generateReferralCode(): string {
  return 'EK' + crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
}

async function ensureUserReferralCode(db: D1Database, userId: string): Promise<string> {
  const row = await db.prepare('SELECT referral_code FROM users WHERE id = ?').bind(userId).first<{ referral_code?: string }>();
  if (row?.referral_code) return row.referral_code;
  const code = generateReferralCode();
  await db.prepare('UPDATE users SET referral_code = ? WHERE id = ?').bind(code, userId).run();
  return code;
}

async function creditAffiliateOnProUpgrade(env: Env, upgradedUserId: string) {
  try {
    const u = await env.DB.prepare('SELECT referred_by FROM users WHERE id = ?').bind(upgradedUserId).first<{ referred_by?: string }>();
    if (!u?.referred_by || u.referred_by === upgradedUserId) return;
    const existing = await env.DB.prepare('SELECT id FROM affiliate_commissions WHERE referred_user_id = ?').bind(upgradedUserId).first();
    if (existing) return;

    const settings = await getPlatformSettings(env.DB);
    const ratePct = Math.max(1, Math.min(50, Number(settings.affiliate_rate_pct || 10)));
    const priceMatch = String(settings.pro_price_mru || '500').match(/\d+/);
    const proPrice = priceMatch ? Number(priceMatch[0]) : 500;
    const reward = Math.max(1, Math.round((proPrice * ratePct) / 100));

    await env.DB.prepare('INSERT INTO affiliate_commissions (id, referrer_id, referred_user_id, amount_mru) VALUES (?, ?, ?, ?)')
      .bind(crypto.randomUUID(), u.referred_by, upgradedUserId, reward).run();
    await env.DB.prepare('UPDATE users SET affiliate_balance_mru = affiliate_balance_mru + ?, affiliate_total_earned = affiliate_total_earned + ? WHERE id = ?')
      .bind(reward, reward, u.referred_by).run();
    await env.DB.prepare('INSERT INTO notifications (id, user_id, title, body) VALUES (?, ?, ?, ?)')
      .bind(crypto.randomUUID(), u.referred_by, 'عمولة جديدة!', `تمت إضافة ${reward} MRU إلى رصيدك بعد ترقية أحد المسجلين عبر رابطك إلى باقة Pro.`).run();
  } catch {}
}

app.post('/api/auth/register', async (c) => {
  const { email, password, name, ref } = await c.req.json<{ email?: string; password?: string; name?: string; ref?: string }>();
  if (!email || !password || password.length < 6 || !name) return c.json({ error: 'يرجى إدخال الاسم والبريد وكلمة مرور من 6 أحرف' }, 400);
  const normalizedEmail = email.trim().toLowerCase();
  if (await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(normalizedEmail).first()) {
    return c.json({ error: 'البريد مسجل مسبقاً' }, 409);
  }
  let referredBy: string | null = null;
  if (ref && ref.trim()) {
    const refUser = await c.env.DB.prepare('SELECT id FROM users WHERE referral_code = ?').bind(ref.trim().toUpperCase()).first<{ id: string }>();
    if (refUser) referredBy = refUser.id;
  }
  const id = crypto.randomUUID();
  const myCode = generateReferralCode();
  await c.env.DB.prepare('INSERT INTO users (id, email, name, password_hash, referral_code, referred_by) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(id, normalizedEmail, name.trim(), await hashPassword(password), myCode, referredBy)
    .run();
  return c.json({ token: await signJwt({ sub: id, email: normalizedEmail, name: name.trim() }, c.env.JWT_SECRET || 'dev-secret') });
});

app.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json<{ email?: string; password?: string }>();
  if (!email || !password) return c.json({ error: 'أدخل البريد وكلمة المرور' }, 400);
  const user = await c.env.DB.prepare('SELECT id, email, name, password_hash, is_banned FROM users WHERE email = ?')
    .bind(email.trim().toLowerCase())
    .first<{ id: string; email: string; name: string; password_hash: string; is_banned: number }>();
  if (!user || !(await verifyPassword(password, user.password_hash))) return c.json({ error: 'بيانات الدخول غير صحيحة' }, 401);
  if (user.is_banned) return c.json({ error: 'تم تعليق هذا الحساب من الإدارة' }, 403);
  return c.json({ token: await signJwt({ sub: user.id, email: user.email, name: user.name }, c.env.JWT_SECRET || 'dev-secret') });
});

for (const path of ['/api/sites/*', '/api/sites', '/api/ai/*', '/api/upgrades', '/api/notifications/*', '/api/notifications', '/api/support', '/api/affiliate', '/api/affiliate/*']) {
  app.use(path, async (c, next) => {
    const user = await getUserFromRequest(c);
    if (!user) return c.json({ error: 'Unauthorized' }, 401);
    const dbUser = await c.env.DB.prepare('SELECT is_banned FROM users WHERE id = ?').bind(user.sub).first<{ is_banned: number }>();
    if (dbUser?.is_banned) return c.json({ error: 'الحساب موقوف' }, 403);
    c.set('user', user);
    await next();
  });
}

// R2 Image Upload endpoint (isolated per site_id)
app.post('/api/sites/:id/upload', async (c) => {
  if (!c.env.MEDIA) return c.json({ error: 'R2 not configured' }, 503);
  const user = c.get('user');
  const siteId = c.req.param('id');
  const own = await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first();
  if (!own) return c.json({ error: 'Not found' }, 404);

  const { dataUrl } = await c.req.json<{ dataUrl?: string }>();
  const m = (dataUrl || '').match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
  if (!m) return c.json({ error: 'صيغة صورة غير صالحة' }, 400);

  const contentType = m[1];
  const binStr = atob(m[2]);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
  if (bytes.byteLength > 2 * 1024 * 1024) return c.json({ error: 'حجم الصورة كبير جداً' }, 400);

  const ext = contentType.includes('png') ? 'png' : 'jpg';
  const key = `sites/${siteId}/${crypto.randomUUID()}.${ext}`;
  await c.env.MEDIA.put(key, bytes, { httpMetadata: { contentType } });
  return c.json({ url: `/media/${key}` });
});

app.post('/api/upgrades', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ site_id?: string; phone?: string; payment_method?: string; transaction_ref?: string }>();
  if (!body.site_id || !body.phone || !body.transaction_ref) return c.json({ error: 'أكمل بيانات التحويل' }, 400);
  await c.env.DB.prepare('INSERT INTO upgrade_requests (id, user_id, site_id, phone, payment_method, transaction_ref) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), user.sub, body.site_id, body.phone, body.payment_method || 'بنكيلي', body.transaction_ref)
    .run();
  if (c.env.ADMIN_TELEGRAM_ID && c.env.TELEGRAM_BOT_TOKEN) {
    c.executionCtx.waitUntil(sendTelegramMessage(c.env.TELEGRAM_BOT_TOKEN, c.env.ADMIN_TELEGRAM_ID, `⭐ طلب ترقية Pro جديد!\n📱 الهاتف: ${body.phone}\n💳 الوسيلة: ${body.payment_method}\n🔢 المرجع: ${body.transaction_ref}`));
  }
  return c.json({ ok: true });
});

app.post('/api/ai/generate-site', async (c) => {
  try {
    if (!c.env.AI) return c.json({ error: 'Workers AI غير مفعل' }, 503);
    const user = c.get('user');
    const { siteId, userPrompt } = await c.req.json<{ siteId?: string; userPrompt?: string }>();
    const site = await c.env.DB.prepare('SELECT * FROM sites WHERE id = ? AND owner_id = ?').bind(siteId || '', user.sub).first<SiteRecord>();
    if (!site) return c.json({ error: 'الموقع غير موجود' }, 404);

    // 100% Free platform: AI generation unlocked for all users

    const descPart = userPrompt?.trim() ? `بناءً على طلب المستخدم: "${userPrompt.trim()}"` : `بعنوان "${site.title}" في مجال "${site.category}"`;
    const prompt = `أنت خبير تصميم وتسويق لموقع في موريتانيا. أنشئ محتوى لموقع ${descPart}. اختر أنسب قالب من [store, creator, restaurant, portfolio, clinic, agency]. أعد JSON فقط بدون markdown:
{"category":"store","hero_title":"عنوان جذاب من 6 كلمات","hero_sub":"وصف من 12 كلمة","about_text":"نبذة قصيرة من جملتين","items":[{"name":"عنصر 1","price":"1,200 MRU","badge":"مميز","description":"وصف مختصر"},{"name":"عنصر 2","price":"800 MRU","badge":"جديد","description":"وصف مختصر"},{"name":"عنصر 3","price":"1,500 MRU","badge":"","description":"وصف مختصر"}]}`;

    const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 700 });
    const parsed = safeParseAiJson(extractAiText(aiRes));
    if (!parsed) return c.json({ error: 'تعذر استخراج JSON، حاول مرة أخرى' }, 500);
    const validCats = new Set(['store', 'creator', 'restaurant', 'portfolio', 'clinic', 'agency']);
    const nextCat = validCats.has(parsed.category) ? parsed.category : site.category;
    await c.env.DB.prepare('UPDATE sites SET category = ?, hero_title = ?, hero_sub = ?, about_text = ?, ai_uses = ai_uses + 1 WHERE id = ? AND owner_id = ?')
      .bind(nextCat, parsed.hero_title || site.hero_title, parsed.hero_sub || site.hero_sub, parsed.about_text || site.about_text, site.id, user.sub)
      .run();

    if (Array.isArray(parsed.items)) {
      for (const it of parsed.items.slice(0, 4)) {
        if (it?.name) {
          await c.env.DB.prepare('INSERT INTO site_items (id, site_id, name, price, badge, description) VALUES (?, ?, ?, ?, ?, ?)')
            .bind(crypto.randomUUID(), site.id, String(it.name), String(it.price || ''), String(it.badge || ''), String(it.description || ''))
            .run();
        }
      }
    }
    await invalidateSiteCache(c.env, site.id);
    return c.json({ site: await c.env.DB.prepare('SELECT * FROM sites WHERE id = ?').bind(site.id).first<SiteRecord>() });
  } catch (err: any) {
    return c.json({ error: 'خطأ AI: ' + (err?.message || 'فشل الاتصال') }, 500);
  }
});

app.post('/api/ai/translate-site', async (c) => {
  try {
    if (!c.env.AI) return c.json({ error: 'Workers AI غير مفعل' }, 503);
    const user = c.get('user');
    const { siteId, targetLang } = await c.req.json<{ siteId?: string; targetLang?: 'ar' | 'fr' }>();
    const site = await c.env.DB.prepare('SELECT * FROM sites WHERE id = ? AND owner_id = ?').bind(siteId || '', user.sub).first<SiteRecord>();
    if (!site) return c.json({ error: 'الموقع غير موجود' }, 404);

    // 100% Free platform: AI translation unlocked for all users

    const langName = targetLang === 'fr' ? 'الفرنسية' : 'العربية';
    const prompt = `ترجم هذه النصوص إلى ${langName} بدقة وأعد JSON فقط:
{"hero_title":${JSON.stringify(site.hero_title)},"hero_sub":${JSON.stringify(site.hero_sub)},"about_text":${JSON.stringify(site.about_text)}}`;
    const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 500 });
    const parsed = safeParseAiJson(extractAiText(aiRes));
    if (!parsed) return c.json({ error: 'تعذر استخراج الترجمة' }, 500);
    let th: any = {};
    try { th = JSON.parse(site.theme_json || '{}'); } catch {}
    th.dir = targetLang === 'fr' ? 'ltr' : 'rtl';

    await c.env.DB.prepare('UPDATE sites SET hero_title = ?, hero_sub = ?, about_text = ?, theme_json = ?, ai_uses = ai_uses + 1 WHERE id = ? AND owner_id = ?')
      .bind(parsed.hero_title || site.hero_title, parsed.hero_sub || site.hero_sub, parsed.about_text || site.about_text, JSON.stringify(th), site.id, user.sub)
      .run();

    await invalidateSiteCache(c.env, site.id);
    return c.json({ site: await c.env.DB.prepare('SELECT * FROM sites WHERE id = ?').bind(site.id).first<SiteRecord>() });
  } catch (err: any) {
    return c.json({ error: 'خطأ الترجمة: ' + (err?.message || 'فشل الاتصال') }, 500);
  }
});

app.get('/api/sites', async (c) => {
  const user = c.get('user');
  const [{ results }, settings] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM sites WHERE owner_id = ? ORDER BY created_at DESC').bind(user.sub).all<SiteRecord>(),
    getPlatformSettings(c.env.DB),
  ]);
  const adminEmail = (c.env.ADMIN_EMAIL || '').trim().toLowerCase();
  return c.json({ sites: results, isAdmin: !!adminEmail && user.email.toLowerCase() === adminEmail, settings });
});

app.post('/api/sites', async (c) => {
  const user = c.get('user');
  const adminEmail = (c.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin = !!adminEmail && user.email.toLowerCase() === adminEmail;
  const [userRow, sitesRes] = await Promise.all([
    c.env.DB.prepare('SELECT plan FROM users WHERE id = ?').bind(user.sub).first<{ plan: string }>(),
    c.env.DB.prepare('SELECT plan FROM sites WHERE owner_id = ?').bind(user.sub).all<{ plan: string }>(),
  ]);
  const hasPro = userRow?.plan === 'pro' || sitesRes.results.some((s) => s.plan === 'pro');
  if (!isAdmin && sitesRes.results.length >= 1) {
    return c.json({ error: 'يُسمح بموقع واحد فقط لكل حساب. يمكنك تعديل موقعك الحالي.' }, 403);
  }

  const body = await c.req.json<{ subdomain?: string; title?: string; category?: string; description?: string }>();
  const sub = (body.subdomain || '').trim().toLowerCase();
  if (!/^[a-z0-9-]{3,32}$/.test(sub) || RESERVED_SUBDOMAINS.has(sub)) return c.json({ error: 'اسم النطاق غير صالح أو محجوز' }, 400);
  if (await c.env.DB.prepare('SELECT id FROM sites WHERE subdomain = ?').bind(sub).first()) return c.json({ error: 'النطاق مستخدم بالفعل' }, 409);

  const id = crypto.randomUUID();
  let title = (body.title || '').trim().slice(0, 80);
  let category = body.category || 'store';
  let heroTitle = `مرحباً بكم في ${title || sub}`;
  let heroSub = 'نقدم لكم أفضل الخدمات والمنتجات بجودة عالية.';
  let aboutText = '';
  let themeJson = '{"color":"emerald","mode":"light","dir":"rtl"}';
  let aiItems: any[] = [];
  let aiUsed = 0;

  if (body.description?.trim() && c.env.AI) {
    try {
      const prompt = `أنت خبير إنشاء مواقع في موريتانيا. وصف المشروع: "${body.description.trim()}". اختر أنسب قالب من [store, creator, restaurant, portfolio, clinic, agency] ولون من [emerald, blue, amber, rose, indigo, sky]. أعد JSON فقط بدون markdown:
{"title":"اسم مناسب للمشروع","category":"store","color":"emerald","hero_title":"عنوان جذاب من 6 كلمات","hero_sub":"وصف من 12 كلمة","about_text":"نبذة قصيرة من جملتين","items":[{"name":"عنصر 1","price":"1,200 MRU","badge":"مميز","description":"وصف مختصر"},{"name":"عنصر 2","price":"800 MRU","badge":"جديد","description":"وصف مختصر"},{"name":"عنصر 3","price":"1,500 MRU","badge":"","description":"وصف مختصر"}]}`;
      const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 700 });
      const parsed = safeParseAiJson(extractAiText(aiRes));
      if (parsed) {
        const validCats = new Set(['store', 'creator', 'restaurant', 'portfolio', 'clinic', 'agency']);
        const validCols = new Set(['emerald', 'blue', 'amber', 'rose', 'indigo', 'sky']);
        if (!title && parsed.title) title = String(parsed.title).slice(0, 80);
        if (validCats.has(parsed.category)) category = parsed.category;
        if (parsed.hero_title) heroTitle = String(parsed.hero_title);
        if (parsed.hero_sub) heroSub = String(parsed.hero_sub);
        if (parsed.about_text) aboutText = String(parsed.about_text);
        if (validCols.has(parsed.color)) themeJson = JSON.stringify({ color: parsed.color, mode: 'light', dir: 'rtl' });
        if (Array.isArray(parsed.items)) aiItems = parsed.items.slice(0, 4);
        aiUsed = 1;
      }
    } catch {}
  }

  if (!title) title = sub;
  await c.env.DB.prepare('INSERT INTO sites (id, owner_id, subdomain, title, category, hero_title, hero_sub, about_text, theme_json, ai_uses, plan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, user.sub, sub, title, category, heroTitle, heroSub, aboutText, themeJson, aiUsed, hasPro ? 'pro' : 'free')
    .run();

  for (const it of aiItems) {
    if (it?.name) {
      await c.env.DB.prepare('INSERT INTO site_items (id, site_id, name, price, badge, description) VALUES (?, ?, ?, ?, ?, ?)')
        .bind(crypto.randomUUID(), id, String(it.name), String(it.price || ''), String(it.badge || ''), String(it.description || ''))
        .run();
    }
  }
  return c.json({ site: await c.env.DB.prepare('SELECT * FROM sites WHERE id = ?').bind(id).first<SiteRecord>() }, 201);
});

app.put('/api/sites/:id', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const existing = await c.env.DB.prepare('SELECT plan, custom_domain FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first<{ plan: string; custom_domain?: string }>();
  if (!existing) return c.json({ error: 'Not found' }, 404);

  const body = await c.req.json<Partial<SiteRecord>>();
  const isPro = true;
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  let cleanDomain = existing.custom_domain || '';
  if (body.custom_domain !== undefined) {
    cleanDomain = (body.custom_domain || '').trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0];
    if (!isPro && cleanDomain) return c.json({ error: 'ربط الدومين الخارجي متاح لباقة Pro فقط' }, 403);
    if (isPro && cleanDomain) {
      const dup = await c.env.DB.prepare('SELECT id FROM sites WHERE custom_domain = ? AND id != ?').bind(cleanDomain, siteId).first();
      if (dup) return c.json({ error: 'هذا الدومين مرتبط بموقع آخر بالفعل' }, 409);
      const dnsCheck = await verifyCustomDomainDns(cleanDomain, rootDomain);
      if (!dnsCheck.ok) return c.json({ error: dnsCheck.error }, 400);
    }
  }

  await c.env.DB.prepare(
    'UPDATE sites SET title = ?, category = ?, whatsapp = ?, telegram_chat_id = ?, logo_url = ?, video_url = ?, links_json = ?, announcement = ?, hero_title = ?, hero_sub = ?, about_text = ?, custom_domain = ?, theme_json = ?, sections_json = ?, social_json = ? WHERE id = ? AND owner_id = ?'
  )
    .bind(
      body.title || '', body.category || 'store', body.whatsapp || '', body.telegram_chat_id || '', body.logo_url || '', body.video_url || '', body.links_json || '[]', isPro ? (body.announcement || '') : '',
      body.hero_title || '', body.hero_sub || '', body.about_text || '', isPro ? cleanDomain : '',
      body.theme_json || '{"color":"emerald","mode":"light","dir":"rtl"}',
      body.sections_json || '{"items":true,"about":true,"form":true}',
      body.social_json || '{}', siteId, user.sub
    )
    .run();
  await invalidateSiteCache(c.env, siteId);
  return c.json({ site: await c.env.DB.prepare('SELECT * FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first<SiteRecord>() });
});


app.post('/api/sites/:id/test-telegram', async (c) => {
  if (!c.env.TELEGRAM_BOT_TOKEN) return c.json({ error: 'لم يتم إضافة TELEGRAM_BOT_TOKEN في Cloudflare Secrets بعد' }, 503);
  const user = c.get('user'), siteId = c.req.param('id');
  const site = await c.env.DB.prepare('SELECT title, telegram_chat_id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first<{ title: string; telegram_chat_id?: string }>();
  if (!site?.telegram_chat_id) return c.json({ error: 'أدخل معرّف تيليجرام (Chat ID) أولاً' }, 400);
  const tgRes = await sendTelegramMessage(c.env.TELEGRAM_BOT_TOKEN, site.telegram_chat_id, `✅ تم ربط إشعارات موقع (${site.title}) ببوت تيليجرام بنجاح!`);
  if (!tgRes.ok) return c.json({ error: 'فشل تيليجرام: ' + tgRes.error }, 400);
  return c.json({ ok: true });
});

app.get('/api/sites/:id/items', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id');
  if (!(await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first())) return c.json({ error: 'Not found' }, 404);
  const { results } = await c.env.DB.prepare('SELECT * FROM site_items WHERE site_id = ? ORDER BY sort_order ASC, created_at DESC').bind(siteId).all<SiteItemRecord>();
  return c.json({ items: results });
});

app.post('/api/sites/:id/items', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id');
  const site = await c.env.DB.prepare('SELECT plan FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first<{ plan: string }>();
  if (!site) return c.json({ error: 'Not found' }, 404);
  // 100% Free platform: unlimited items
  const body = await c.req.json<{ name?: string; price?: string; badge?: string; image_url?: string; description?: string }>();
  if (!body.name) return c.json({ error: 'Missing item name' }, 400);
  const itemId = crypto.randomUUID();
  await c.env.DB.prepare('INSERT INTO site_items (id, site_id, name, price, badge, image_url, description) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(itemId, siteId, body.name, body.price || '', body.badge || '', body.image_url || '', body.description || '').run();
  await invalidateSiteCache(c.env, siteId);
  return c.json({ ok: true, id: itemId }, 201);
});

app.put('/api/sites/:id/items/:itemId', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id'), itemId = c.req.param('itemId');
  if (!(await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first())) return c.json({ error: 'Not found' }, 404);
  const body = await c.req.json<{ name?: string; price?: string; badge?: string; image_url?: string; description?: string }>();
  await c.env.DB.prepare('UPDATE site_items SET name = ?, price = ?, badge = ?, image_url = ?, description = ? WHERE id = ? AND site_id = ?')
    .bind(body.name || '', body.price || '', body.badge || '', body.image_url || '', body.description || '', itemId, siteId).run();
  await invalidateSiteCache(c.env, siteId);
  return c.json({ ok: true });
});

app.delete('/api/sites/:id/items/:itemId', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id'), itemId = c.req.param('itemId');
  if (!(await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first())) return c.json({ error: 'Not found' }, 404);
  await c.env.DB.prepare('DELETE FROM site_items WHERE id = ? AND site_id = ?').bind(itemId, siteId).run();
  await invalidateSiteCache(c.env, siteId);
  return c.json({ ok: true });
});

app.get('/api/sites/:id/leads', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id');
  if (!(await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first())) return c.json({ error: 'Not found' }, 404);
  const { results } = await c.env.DB.prepare('SELECT * FROM site_leads WHERE site_id = ? ORDER BY created_at DESC LIMIT 100').bind(siteId).all();
  return c.json({ leads: results });
});

app.patch('/api/sites/:id/leads/:leadId', async (c) => {
  const user = c.get('user'), siteId = c.req.param('id'), leadId = c.req.param('leadId');
  if (!(await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first())) return c.json({ error: 'Not found' }, 404);
  const { status } = await c.req.json<{ status?: string }>();
  await c.env.DB.prepare('UPDATE site_leads SET status = ? WHERE id = ? AND site_id = ?').bind(status || 'جديد', leadId, siteId).run();
  return c.json({ ok: true });
});

// Super Admin API
app.use('/api/admin/*', async (c, next) => {
  const user = await getUserFromRequest(c);
  const adminEmail = (c.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!user || !adminEmail || user.email.toLowerCase() !== adminEmail) return c.json({ error: 'Forbidden: Admin only' }, 403);
  await next();
});

app.get('/api/admin/overview', async (c) => {
  const [usersCnt, sitesCnt, leadsCnt, proCnt, viewsSum, pendingCnt, sitesRes, usersRes, upgradesRes, settings, postsRes, payoutsRes] = await Promise.all([
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM users').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM sites').first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as cnt FROM site_leads').first<{ cnt: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as cnt FROM sites WHERE plan = 'pro'").first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT COALESCE(SUM(views_count), 0) as cnt FROM sites').first<{ cnt: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) as cnt FROM upgrade_requests WHERE status = 'pending'").first<{ cnt: number }>(),
    c.env.DB.prepare('SELECT s.id, s.subdomain, s.title, s.plan, s.views_count, s.is_active, s.ads_enabled, u.email as owner_email FROM sites s JOIN users u ON s.owner_id = u.id ORDER BY s.created_at DESC LIMIT 200').all(),
    c.env.DB.prepare('SELECT u.id, u.name, u.email, u.plan, u.is_banned, (SELECT COUNT(*) FROM sites s WHERE s.owner_id = u.id) as site_count FROM users u ORDER BY u.created_at DESC LIMIT 200').all(),
    c.env.DB.prepare('SELECT r.*, s.title as site_title, s.subdomain, u.email as user_email FROM upgrade_requests r JOIN sites s ON r.site_id = s.id JOIN users u ON r.user_id = u.id ORDER BY r.created_at DESC LIMIT 100').all(),
    getPlatformSettings(c.env.DB),
    c.env.DB.prepare('SELECT id, slug, title, created_at FROM blog_posts ORDER BY created_at DESC LIMIT 100').all(),
    c.env.DB.prepare('SELECT p.*, u.name as user_name, u.email as user_email FROM affiliate_payouts p JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC LIMIT 100').all().catch(() => ({ results: [] })),
  ]);
  return c.json({
    stats: { users: usersCnt?.cnt || 0, sites: sitesCnt?.cnt || 0, leads: leadsCnt?.cnt || 0, proSites: proCnt?.cnt || 0, totalViews: viewsSum?.cnt || 0, pendingUpgrades: pendingCnt?.cnt || 0 },
    sites: sitesRes.results, users: usersRes.results, upgrades: upgradesRes.results, settings, posts: postsRes.results, payouts: payoutsRes.results,
  });
});

app.patch('/api/admin/sites/:id', async (c) => {
  const siteId = c.req.param('id');
  const body = await c.req.json<{ plan?: string; is_active?: number; ads_enabled?: number }>();
  if (body.plan) {
    const ownerRow = await c.env.DB.prepare('SELECT owner_id FROM sites WHERE id = ?').bind(siteId).first<{ owner_id: string }>();
    if (ownerRow) {
      await c.env.DB.prepare('UPDATE users SET plan = ? WHERE id = ?').bind(body.plan, ownerRow.owner_id).run();
      await c.env.DB.prepare('UPDATE sites SET plan = ? WHERE owner_id = ?').bind(body.plan, ownerRow.owner_id).run();
      if (body.plan === 'pro') await creditAffiliateOnProUpgrade(c.env, ownerRow.owner_id);
    }
  }
  if (typeof body.is_active === 'number') await c.env.DB.prepare('UPDATE sites SET is_active = ? WHERE id = ?').bind(body.is_active, siteId).run();
  if (typeof body.ads_enabled === 'number') await c.env.DB.prepare('UPDATE sites SET ads_enabled = ? WHERE id = ?').bind(body.ads_enabled ? 1 : 0, siteId).run();
  await invalidateSiteCache(c.env, siteId);
  return c.json({ ok: true });
});

app.delete('/api/admin/sites/:id', async (c) => {
  const siteId = c.req.param('id');
  await invalidateSiteCache(c.env, siteId);
  await c.env.DB.prepare('DELETE FROM sites WHERE id = ?').bind(siteId).run();
  return c.json({ ok: true });
});

app.patch('/api/admin/upgrades/:id', async (c) => {
  const id = c.req.param('id');
  const { status } = await c.req.json<{ status?: string }>();
  const reqRow = await c.env.DB.prepare('SELECT site_id FROM upgrade_requests WHERE id = ?').bind(id).first<{ site_id: string }>();
  if (!reqRow) return c.json({ error: 'Not found' }, 404);
  await c.env.DB.prepare('UPDATE upgrade_requests SET status = ? WHERE id = ?').bind(status || 'approved', id).run();
  if (status === 'approved') {
    const ownerRow = await c.env.DB.prepare('SELECT owner_id FROM sites WHERE id = ?').bind(reqRow.site_id).first<{ owner_id: string }>();
    if (ownerRow) {
      await c.env.DB.prepare("UPDATE users SET plan = 'pro' WHERE id = ?").bind(ownerRow.owner_id).run();
      await c.env.DB.prepare("UPDATE sites SET plan = 'pro' WHERE owner_id = ?").bind(ownerRow.owner_id).run();
      await creditAffiliateOnProUpgrade(c.env, ownerRow.owner_id);
    }
    await invalidateSiteCache(c.env, reqRow.site_id);
  }
  return c.json({ ok: true });
});

app.patch('/api/admin/users/:id', async (c) => {
  const { is_banned } = await c.req.json<{ is_banned?: number }>();
  await c.env.DB.prepare('UPDATE users SET is_banned = ? WHERE id = ?').bind(is_banned ? 1 : 0, c.req.param('id')).run();
  return c.json({ ok: true });
});

app.post('/api/admin/users/:id/upgrade-all', async (c) => {
  const body = await c.req.json<{ plan?: string }>().catch(() => ({}));
  const plan = body.plan === 'free' ? 'free' : 'pro';
  const uid = c.req.param('id');
  await c.env.DB.prepare('UPDATE users SET plan = ? WHERE id = ?').bind(plan, uid).run();
  await c.env.DB.prepare('UPDATE sites SET plan = ? WHERE owner_id = ?').bind(plan, uid).run();
  if (plan === 'pro') await creditAffiliateOnProUpgrade(c.env, uid);
  const { results } = await c.env.DB.prepare('SELECT id FROM sites WHERE owner_id = ?').bind(uid).all<{ id: string }>();
  for (const r of results) await invalidateSiteCache(c.env, r.id);
  return c.json({ ok: true });
});

app.put('/api/admin/settings', async (c) => {
  const body = await c.req.json<Record<string, string>>();
  for (const [k, v] of Object.entries(body)) {
    await c.env.DB.prepare('INSERT INTO platform_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
      .bind(k, String(v ?? '')).run();
  }
  if ('ads_global_enabled' in body || 'ads_slot_html' in body || 'ads_slots_json' in body) {
    const { results } = await c.env.DB.prepare("SELECT id FROM sites WHERE is_active = 1 LIMIT 200").all<{ id: string }>();
    for (const r of results) await invalidateSiteCache(c.env, r.id);
  }
  return c.json({ ok: true });
});


app.post('/api/admin/ads/ai-suggest', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT category, COUNT(*) as cnt FROM sites WHERE is_active = 1 GROUP BY category').all<{ category: string; cnt: number }>();
    const summary = results.map((r) => `${r.category}: ${r.cnt}`).join('، ') || 'متاجر ومواقع متنوعة';
    if (c.env.AI) {
      const prompt = `أنت خبير تحقيق دخل من الإعلانات في موريتانيا. توزيع المواقع النشطة على منصة الكافي هو: (${summary}).
اقترح باختصار شديد (4 نقاط عملية) أفضل مواضع الإعلانات غير المزعجة من القائمة التالية مع تحديد المزود الأنسب لكل موضع (Monetag / Adsterra / Google AdSense / رعاية محلية):
- tenant_top_banner (أعلى الصفحة)
- tenant_infeed_1 (بين المنتجات)
- tenant_pre_form (قبل نموذج الطلب)
- tenant_sticky_bottom (شريط سفلي قابل للإغلاق)
- tenant_head_scripts (سكربتات Head / In-Page Push)
- platform_pages_slot (المدونة وصفحة المميزات)`;
      const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 550 });
      const text = extractAiText(aiRes).trim();
      if (text) return c.json({ suggestion: text });
    }
    return c.json({
      suggestion: `بناءً على المواقع النشطة (${summary})، التوزيع الأنسب غير المزعج هو:
1. tenant_infeed_1: ضع إعلان Adsterra Native Banner بعد المنتج رقم 3.
2. tenant_pre_form: ضع إعلان رعاية محلية (أو AdSense) قبل نموذج الطلب.
3. tenant_sticky_bottom: فعّل بانر 320x50 قابل للإغلاق من Monetag أو Adsterra.
4. tenant_head_scripts: فعّل Monetag In-Page Push مع ملف /sw.js.`
    });
  } catch (err: any) {
    return c.json({ error: err?.message || 'تعذر توليد الاقتراح' }, 500);
  }
});

// Admin Blog CRUD + AI Article Generator
app.post('/api/admin/blog', async (c) => {
  const body = await c.req.json<{ title?: string; slug?: string; excerpt?: string; content?: string; keywords?: string }>();
  if (!body.title || !body.slug || !body.content) return c.json({ error: 'أكمل الحقول المطلوبة' }, 400);
  const slug = body.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  await c.env.DB.prepare('INSERT INTO blog_posts (id, slug, title, excerpt, content, keywords) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), slug, body.title.trim(), (body.excerpt || body.title).trim(), body.content.trim(), body.keywords || '')
    .run();
  return c.json({ ok: true }, 201);
});

app.post('/api/admin/blog/ai', async (c) => {
  try {
    if (!c.env.AI) return c.json({ error: 'Workers AI غير مفعل' }, 503);
    const { topic } = await c.req.json<{ topic?: string }>();
    if (!topic) return c.json({ error: 'أدخل موضوع المقال' }, 400);
    const prompt = `اكتب مقالاً عربياً احترافياً متوافقاً مع SEO وGEO حول: "${topic}" لمنصة الكافي SaaS في موريتانيا.
أعد JSON فقط بدون markdown:
{"title":"عنوان جذاب متوافق مع البحث","slug":"english-url-slug","excerpt":"ملخص من جملتين","keywords":"كلمات مفتاحية مفصولة بفاصلة","content":"مقال من 3 فقرات واضحة وغنية بالمعلومات مفصولة بسطرين"}`;
    const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 900 });
    const parsed = safeParseAiJson(extractAiText(aiRes));
    if (!parsed) return c.json({ error: 'تعذر توليد المقال، حاول مرة أخرى' }, 500);
    const slug = String(parsed.slug || 'post-' + Date.now()).toLowerCase().replace(/[^a-z0-9-]/g, '-') + '-' + Date.now().toString().slice(-4);
    await c.env.DB.prepare('INSERT INTO blog_posts (id, slug, title, excerpt, content, keywords) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(crypto.randomUUID(), slug, parsed.title || topic, parsed.excerpt || topic, parsed.content || '', parsed.keywords || '')
      .run();
    return c.json({ ok: true });
  } catch (err: any) {
    return c.json({ error: 'خطأ AI: ' + (err?.message || 'فشل التوليد') }, 500);
  }
});

app.delete('/api/admin/blog/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM blog_posts WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ ok: true });
});

// SEO & GEO Endpoints (robots.txt, sitemap.xml, llms.txt)
app.get('/robots.txt', (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const host = resolveHost(c.req.header('host'), rootDomain).host || rootDomain;
  return c.text(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://${host}/sitemap.xml\n`);
});

app.get('/sitemap.xml', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const [{ results: posts }, { results: sites }] = await Promise.all([
    c.env.DB.prepare('SELECT slug, created_at FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC LIMIT 200').all<{ slug: string; created_at: string }>(),
    c.env.DB.prepare('SELECT subdomain, custom_domain, plan, created_at FROM sites WHERE is_active = 1 ORDER BY created_at DESC LIMIT 500').all<{ subdomain: string; custom_domain?: string; plan: string; created_at: string }>(),
  ]);
  const urls = [
    `<url><loc>https://${rootDomain}/</loc><priority>1.0</priority></url>`,
    `<url><loc>https://${rootDomain}/pricing</loc><priority>0.95</priority></url>`,
    `<url><loc>https://${rootDomain}/blog</loc><priority>0.9</priority></url>`,
    `<url><loc>https://${rootDomain}/privacy</loc><priority>0.5</priority></url>`,
    `<url><loc>https://${rootDomain}/terms</loc><priority>0.5</priority></url>`,
    ...posts.map((p) => `<url><loc>https://${rootDomain}/blog/${p.slug}</loc><lastmod>${(p.created_at || '').slice(0, 10)}</lastmod><priority>0.8</priority></url>`),
    ...sites.map((st) => `<url><loc>https://${st.custom_domain ? st.custom_domain : st.subdomain + '.' + rootDomain}/</loc><priority>0.7</priority></url>`),
  ];
  return c.text(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`, 200, { 'Content-Type': 'application/xml; charset=utf-8' });
});

app.get('/llms.txt', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const { results: posts } = await c.env.DB.prepare('SELECT title, slug, excerpt FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC LIMIT 20').all<{ title: string; slug: string; excerpt: string }>();
  const lines = [
    `# Al-Kafi SaaS (${rootDomain})`,
    '',
    '> منصة موريتانية لبناء المواقع والمتاجر الإلكترونية بنطاق فرعي مجاني (*.elkafi.app) مدعومة بـ Cloudflare Workers AI.',
    '',
    '## Key Capabilities',
    `- Instant subdomain website builder (https://name.${rootDomain})`,
    '- Storefront cart with Mauritanian payment methods (Bankily, Sedad, Masrvi, Cash on Delivery)',
    '- Built-in Arabic/French AI content generation and translation',
    '- 100% Free ad-supported platform with unlimited items, AI generation, custom domains, and CSV export',
    '',
    '## Pricing & Plans',
    `- Full pricing & comparison: https://${rootDomain}/pricing`,
    '',
    '## Blog & Guides',
    ...posts.map((p) => `- [${p.title}](https://${rootDomain}/blog/${p.slug}): ${p.excerpt}`),
  ];
  return c.text(lines.join('\n'), 200, { 'Content-Type': 'text/plain; charset=utf-8' });
});


// User Notifications & Live Support Chat
app.get('/api/notifications', async (c) => {
  const user = c.get('user');
  const { results } = await c.env.DB.prepare("SELECT * FROM notifications WHERE user_id = ? OR user_id = 'all' ORDER BY created_at DESC LIMIT 30").bind(user.sub).all();
  return c.json({ notifications: results });
});

app.post('/api/notifications/read', async (c) => {
  const user = c.get('user');
  await c.env.DB.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').bind(user.sub).run();
  return c.json({ ok: true });
});

app.get('/api/support', async (c) => {
  const user = c.get('user');
  const { results } = await c.env.DB.prepare('SELECT * FROM support_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 100').bind(user.sub).all();
  return c.json({ messages: results });
});

app.post('/api/support', async (c) => {
  const user = c.get('user');
  const { message } = await c.req.json<{ message?: string }>();
  if (!message?.trim()) return c.json({ error: 'أدخل رسالة' }, 400);
  await c.env.DB.prepare("INSERT INTO support_messages (id, user_id, sender, message) VALUES (?, ?, 'user', ?)")
    .bind(crypto.randomUUID(), user.sub, message.trim().slice(0, 1000)).run();
  if (c.env.ADMIN_TELEGRAM_ID && c.env.TELEGRAM_BOT_TOKEN) {
    c.executionCtx.waitUntil(sendTelegramMessage(c.env.TELEGRAM_BOT_TOKEN, c.env.ADMIN_TELEGRAM_ID, `💬 رسالة دعم جديدة من ${user.email}:\n${message.trim()}`));
  }
  return c.json({ ok: true });
});

// Admin Notifications & Support
app.post('/api/admin/notifications', async (c) => {
  const { user_id, title, body } = await c.req.json<{ user_id?: string; title?: string; body?: string }>();
  if (!title || !body) return c.json({ error: 'أكمل العنوان والنص' }, 400);
  await c.env.DB.prepare('INSERT INTO notifications (id, user_id, title, body) VALUES (?, ?, ?, ?)')
    .bind(crypto.randomUUID(), user_id || 'all', title.trim(), body.trim()).run();
  return c.json({ ok: true });
});

app.get('/api/admin/support', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT DISTINCT m.user_id, u.name, u.email FROM support_messages m JOIN users u ON m.user_id = u.id ORDER BY m.created_at DESC').all();
  return c.json({ threads: results });
});

app.get('/api/admin/support/:userId', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM support_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 100').bind(c.req.param('userId')).all();
  return c.json({ messages: results });
});

app.post('/api/admin/support/:userId', async (c) => {
  const { message } = await c.req.json<{ message?: string }>();
  if (!message?.trim()) return c.json({ error: 'أدخل الرد' }, 400);
  await c.env.DB.prepare("INSERT INTO support_messages (id, user_id, sender, message) VALUES (?, ?, 'admin', ?)")
    .bind(crypto.randomUUID(), c.req.param('userId'), message.trim().slice(0, 1000)).run();
  return c.json({ ok: true });
});

// Legal Pages (Privacy & Terms)

// Affiliate User Endpoints
app.get('/api/affiliate', async (c) => {
  const user = c.get('user');
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const code = await ensureUserReferralCode(c.env.DB, user.sub);
  const [uRow, refCnt, commCnt, payoutsRes, settings] = await Promise.all([
    c.env.DB.prepare('SELECT affiliate_balance_mru, affiliate_total_earned FROM users WHERE id = ?').bind(user.sub).first<{ affiliate_balance_mru: number; affiliate_total_earned: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as c FROM users WHERE referred_by = ?').bind(user.sub).first<{ c: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) as c FROM affiliate_commissions WHERE referrer_id = ?').bind(user.sub).first<{ c: number }>(),
    c.env.DB.prepare('SELECT * FROM affiliate_payouts WHERE user_id = ? ORDER BY created_at DESC LIMIT 30').bind(user.sub).all(),
    getPlatformSettings(c.env.DB),
  ]);
  return c.json({
    referral_code: code,
    referral_link: `https://${rootDomain}/?ref=${code}`,
    balance_mru: uRow?.affiliate_balance_mru || 0,
    total_earned: uRow?.affiliate_total_earned || 0,
    total_referrals: refCnt?.c || 0,
    pro_referrals: commCnt?.c || 0,
    rate_pct: Number(settings.affiliate_rate_pct || 10),
    min_payout: Number(settings.affiliate_min_payout || 200),
    payouts: payoutsRes.results,
  });
});

app.post('/api/affiliate/payout', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ amount_mru?: number; phone?: string; payment_method?: string }>();
  const settings = await getPlatformSettings(c.env.DB);
  const minPayout = Number(settings.affiliate_min_payout || 200);
  const amount = Math.floor(Number(body.amount_mru || 0));
  if (!amount || amount < minPayout) return c.json({ error: `الحد الأدنى للسحب هو ${minPayout} MRU` }, 400);
  if (!body.phone?.trim()) return c.json({ error: 'أدخل رقم الهاتف للتحويل' }, 400);

  const upd = await c.env.DB.prepare('UPDATE users SET affiliate_balance_mru = affiliate_balance_mru - ? WHERE id = ? AND affiliate_balance_mru >= ?')
    .bind(amount, user.sub, amount).run();
  if (!upd.meta.changes) return c.json({ error: 'الرصيد غير كافٍ' }, 400);

  await c.env.DB.prepare('INSERT INTO affiliate_payouts (id, user_id, amount_mru, phone, payment_method) VALUES (?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), user.sub, amount, body.phone.trim(), body.payment_method || 'بنكيلي (Bankily)').run();

  if (c.env.ADMIN_TELEGRAM_ID && c.env.TELEGRAM_BOT_TOKEN) {
    c.executionCtx.waitUntil(sendTelegramMessage(c.env.TELEGRAM_BOT_TOKEN, c.env.ADMIN_TELEGRAM_ID, `💸 طلب سحب عمولة جديد!\n👤 ${user.email}\n💰 المبلغ: ${amount} MRU\n📱 ${body.phone.trim()} (${body.payment_method || 'بنكيلي'})`));
  }
  return c.json({ ok: true });
});

app.patch('/api/admin/payouts/:id', async (c) => {
  const id = c.req.param('id');
  const { status } = await c.req.json<{ status?: 'paid' | 'rejected' }>();
  const row = await c.env.DB.prepare('SELECT * FROM affiliate_payouts WHERE id = ?').bind(id).first<{ id: string; user_id: string; amount_mru: number; status: string }>();
  if (!row || row.status !== 'pending') return c.json({ error: 'الطلب غير موجود أو تمت معالجته' }, 404);
  const nextStatus = status === 'rejected' ? 'rejected' : 'paid';
  await c.env.DB.prepare('UPDATE affiliate_payouts SET status = ? WHERE id = ?').bind(nextStatus, id).run();
  if (nextStatus === 'rejected') {
    await c.env.DB.prepare('UPDATE users SET affiliate_balance_mru = affiliate_balance_mru + ? WHERE id = ?').bind(row.amount_mru, row.user_id).run();
    await c.env.DB.prepare('INSERT INTO notifications (id, user_id, title, body) VALUES (?, ?, ?, ?)').bind(crypto.randomUUID(), row.user_id, 'تحديث طلب السحب', `تم رفض طلب سحب ${row.amount_mru} MRU وإعادة المبلغ لرصيدك.`).run();
  } else {
    await c.env.DB.prepare('INSERT INTO notifications (id, user_id, title, body) VALUES (?, ?, ?, ?)').bind(crypto.randomUUID(), row.user_id, 'تم تحويل أرباحك!', `تم تحويل مبلغ ${row.amount_mru} MRU بنجاح.`).run();
  }
  return c.json({ ok: true });
});


const FALLBACK_LESSONS = [
  { id: 'lesson-1', title: 'تفسير سورة الفاتحة ومقاصدها الإيمانية', scholar: 'فضيلة الشيخ د. عبد الله السالم', category: 'قرآن وتفسير', media_url: '', summary: 'وقفة تدبرية مع أم الكتاب وبيان معاني الهداية والاستعانة في حياة المسلم اليومية.' },
  { id: 'lesson-2', title: 'فقه الطهارة والوضوء: الفرائض والسنن والمبطلات', scholar: 'د. محمد الأمين الشنقيطي', category: 'فقه وعبادات', media_url: '', summary: 'شرح ميسر ومقارن لأحكام الطهارة والوضوء بأسلوب عملي واضح يناسب كل مسلم.' },
  { id: 'lesson-3', title: 'مفاتيح الخشوع في الصلاة وتدبر الأذكار', scholar: 'الشيخ أحمد بن عمر', category: 'سيرة وتزكية', media_url: '', summary: 'خطوات عملية لاستحضار القلب في الصلاة وفهم معاني التسبيح والتكبير والتحميد.' },
  { id: 'lesson-4', title: 'شرح الأربعين النووية: حديث إنما الأعمال بالنيات', scholar: 'د. صالح بن عبد العزيز', category: 'حديث شريف', media_url: '', summary: 'تأصيل نبوي لركيزة الإخلاص في العبادات والمعاملات وبناء نية المسلم الصادقة.' }
];

app.get('/api/v1/islamic/lessons', async (c) => {
  const cat = (c.req.query('category') || '').trim();
  try {
    const q = cat
      ? c.env.DB.prepare('SELECT * FROM islamic_lessons WHERE is_published = 1 AND category = ? ORDER BY created_at DESC LIMIT 50').bind(cat)
      : c.env.DB.prepare('SELECT * FROM islamic_lessons WHERE is_published = 1 ORDER BY created_at DESC LIMIT 50');
    const { results } = await q.all();
    return c.json({ lessons: results.length ? results : FALLBACK_LESSONS.filter((l) => !cat || l.category === cat) });
  } catch {
    return c.json({ lessons: FALLBACK_LESSONS.filter((l) => !cat || l.category === cat) });
  }
});

app.get('/api/v1/islamic/home', async (c) => {
  const st = await getPlatformSettings(c.env.DB);
  const activeSlots = buildActiveAdSlots(st);
  let lessons: any[] = FALLBACK_LESSONS;
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM islamic_lessons WHERE is_published = 1 ORDER BY created_at DESC LIMIT 20').all();
    if (results.length) lessons = results;
  } catch {}
  const { results: posts } = await c.env.DB.prepare('SELECT id, slug, title, excerpt, created_at FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC LIMIT 10').all().catch(() => ({ results: [] }));
  return c.json({
    ok: true,
    app_version: '1.0.0',
    lessons,
    posts,
    ads: { enabled: st.ads_global_enabled === '1', banner_html: activeSlots.platform_pages_slot || '' }
  });
});

app.post('/api/v1/islamic/ask', async (c) => {
  try {
    if (!c.env.AI) return c.json({ error: 'المساعد الذكي غير مفعل حالياً' }, 503);
    const { question } = await c.req.json<{ question?: string }>();
    const q = (question || '').trim().slice(0, 400);
    if (!q) return c.json({ error: 'اكتب سؤالك أولاً' }, 400);
    const prompt = `أنت مساعد علمي إسلامي رصين على منصة الكافي لكل مسلم. أجب باللغة العربية بأسلوب واضح ومختصر ومنضبط بالقرآن الكريم والسنة الصحيحة، واختم بتذكير لطيف بمراجعة أهل العلم والعلماء في الفتاوى الخاصة والنوازل.
السؤال: ${q}`;
    const aiRes = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', { messages: [{ role: 'user', content: prompt }], max_tokens: 600 });
    const answer = extractAiText(aiRes).trim();
    return c.json({ answer: answer || 'تعذر توليد إجابة واضحة، حاول إعادة صياغة سؤالك.' });
  } catch (err: any) {
    return c.json({ error: 'حدث خطأ أثناء الاتصال بالمساعد الذكي' }, 500);
  }
});

app.get('/api/admin/lessons', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM islamic_lessons ORDER BY created_at DESC LIMIT 100').all();
    return c.json({ lessons: results });
  } catch {
    return c.json({ lessons: [] });
  }
});

app.post('/api/admin/lessons', async (c) => {
  const body = await c.req.json<{ title?: string; scholar?: string; category?: string; media_url?: string; summary?: string }>();
  if (!body.title || !body.scholar || !body.summary) return c.json({ error: 'أكمل العنوان واسم الشيخ والملخص' }, 400);
  await c.env.DB.prepare('INSERT INTO islamic_lessons (id, title, scholar, category, media_url, summary) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), body.title.trim(), body.scholar.trim(), body.category || 'قرآن وتفسير', (body.media_url || '').trim(), body.summary.trim())
    .run();
  return c.json({ ok: true }, 201);
});

app.delete('/api/admin/lessons/:id', async (c) => {
  await c.env.DB.prepare('DELETE FROM islamic_lessons WHERE id = ?').bind(c.req.param('id')).run();
  return c.json({ ok: true });
});

app.get('/login', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const st = await getPlatformSettings(c.env.DB);
  return c.html(renderLandingAndDashboardHtml(rootDomain, st.google_site_verification || '', st.platform_socials || ''));
});

app.get('/privacy', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const st = await getPlatformSettings(c.env.DB);
  return c.html(renderLegalHtml('privacy', rootDomain, st.platform_socials || ''));
});

app.get('/terms', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const st = await getPlatformSettings(c.env.DB);
  return c.html(renderLegalHtml('terms', rootDomain, st.platform_socials || ''));
});

app.get('/pricing', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const settings = await getPlatformSettings(c.env.DB);
  const activeSlots = buildActiveAdSlots(settings);
  return c.html(renderPricingHtml(rootDomain, settings, activeSlots.platform_pages_slot || ''));
});

app.get('/blog', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const [{ results }, settings] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC LIMIT 50').all<BlogPost>(),
    getPlatformSettings(c.env.DB),
  ]);
  const activeSlots = buildActiveAdSlots(settings);
  return c.html(renderBlogListHtml(results, rootDomain, settings.google_site_verification || '', settings.platform_socials || '', activeSlots.platform_pages_slot || ''));
});

app.get('/blog/:slug', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const [post, settings] = await Promise.all([
    c.env.DB.prepare('SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1').bind(c.req.param('slug')).first<BlogPost>(),
    getPlatformSettings(c.env.DB),
  ]);
  if (!post) return c.redirect('/blog');
  const activeSlots = buildActiveAdSlots(settings);
  return c.html(renderBlogPostHtml(post, rootDomain, settings.google_site_verification || '', settings.platform_socials || '', activeSlots.platform_pages_slot || ''));
});

app.get('/admin', (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  if (!resolveHost(c.req.header('host'), rootDomain).isPlatform) return c.redirect(`https://${rootDomain}/admin`);
  return c.html(renderAdminHtml(rootDomain));
});

// Tenant Router with Workers KV Edge Cache
app.get('*', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const resolved = resolveHost(c.req.header('host'), rootDomain);
  if (resolved.isPlatform) { const st = await getPlatformSettings(c.env.DB); const activeSlots = buildActiveAdSlots(st); return c.html(renderIslamicPlatformHtml(rootDomain, st.google_site_verification || '', st.platform_socials || '', activeSlots.platform_pages_slot || '')); }

  const cacheKey = `site_html:${resolved.host}`;
  if (c.env.CACHE) {
    const cachedHtml = await c.env.CACHE.get(cacheKey);
    if (cachedHtml) {
      c.executionCtx.waitUntil(
        c.env.DB.prepare('UPDATE sites SET views_count = views_count + 1 WHERE subdomain = ? OR custom_domain = ?')
          .bind(resolved.subdomain || '', resolved.customDomain || '')
          .run()
      );
      return c.html(cachedHtml, 200, { 'X-Cache': 'HIT' });
    }
  }

  const site = await findSiteByHost(c.env.DB, c.req.header('host'), rootDomain);
  if (!site) {
    return c.html(
      `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>الموقع غير موجود</title><script src="https://cdn.tailwindcss.com/3.4.17"></script></head><body class="bg-slate-50 min-h-screen flex items-center justify-center p-6"><div class="bg-white border border-slate-200 rounded-2xl p-8 max-w-md text-center space-y-3"><h1 class="text-xl font-bold text-slate-900">هذا النطاق متاح للتسجيل!</h1><p class="text-sm text-slate-600">لم يتم إنشاء موقع على هذا النطاق بعد.</p><a href="https://${rootDomain}" class="inline-block bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl">احجز نطاقك الآن</a></div></body></html>`,
      404
    );
  }

  c.executionCtx.waitUntil(c.env.DB.prepare('UPDATE sites SET views_count = views_count + 1 WHERE id = ?').bind(site.id).run());
  const { results: items } = await c.env.DB.prepare('SELECT id, name, price, badge, description, image_url FROM site_items WHERE site_id = ? ORDER BY sort_order ASC, created_at DESC').bind(site.id).all<SiteItemRecord>();
  const st = await getPlatformSettings(c.env.DB);
  const adSlots = site.ads_enabled !== 0 ? buildActiveAdSlots(st) : {};
  const html = renderTenantSiteHtml(site, items, rootDomain, adSlots);

  if (c.env.CACHE) {
    c.executionCtx.waitUntil(c.env.CACHE.put(cacheKey, html, { expirationTtl: 3600 }));
  }

  return c.html(html, 200, { 'X-Cache': 'MISS' });
});

export default app;
