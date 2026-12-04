import { Hono } from 'hono';
import { hashPassword, signJwt, verifyJwt, verifyPassword } from './auth';
import { renderLandingAndDashboardHtml } from './landing-html';
import { renderTenantSiteHtml, SiteItemRecord, SiteRecord } from './tenant-html';

type Env = {
  DB: D1Database;
  ROOT_DOMAIN: string;
  JWT_SECRET: string;
};

type Variables = {
  user: { sub: string; email: string; name: string };
};

const RESERVED_SUBDOMAINS = new Set([
  'www', 'api', 'dash', 'admin', 'app', 'mail', 'support', 'billing', 'customers', 'static', 'cdn',
]);

const app = new Hono<{ Bindings: Env; Variables: Variables }>();

function extractSubdomain(hostHeader: string | undefined, rootDomain: string): string | null {
  if (!hostHeader) return null;
  const host = hostHeader.split(':')[0].toLowerCase();
  if (host === rootDomain || host === `www.${rootDomain}` || host === `dash.${rootDomain}`) return null;
  if (host.endsWith(`.${rootDomain}`)) {
    const sub = host.slice(0, -(rootDomain.length + 1));
    return sub && !sub.includes('.') ? sub : null;
  }
  return null;
}

// Health check
app.get('/api/health', (c) => c.json({ ok: true, service: 'elkafi-saas' }));

// Public lead submission (strictly bound to Host subdomain!)
app.post('/api/public/lead', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const sub = extractSubdomain(c.req.header('host'), rootDomain);
  if (!sub) return c.json({ error: 'Invalid tenant host' }, 400);

  const site = await c.env.DB.prepare('SELECT id FROM sites WHERE subdomain = ? AND is_active = 1')
    .bind(sub)
    .first<{ id: string }>();
  if (!site) return c.json({ error: 'Site not found' }, 404);

  const body = await c.req.json<{ customer_name?: string; customer_phone?: string; message?: string }>();
  if (!body.customer_name || !body.customer_phone || !body.message) {
    return c.json({ error: 'Missing required fields' }, 400);
  }

  await c.env.DB.prepare(
    'INSERT INTO site_leads (id, site_id, customer_name, customer_phone, message) VALUES (?, ?, ?, ?, ?)'
  )
    .bind(crypto.randomUUID(), site.id, body.customer_name.slice(0, 120), body.customer_phone.slice(0, 40), body.message.slice(0, 1000))
    .run();

  return c.json({ ok: true });
});

// Auth routes
app.post('/api/auth/register', async (c) => {
  const { email, password, name } = await c.req.json<{ email?: string; password?: string; name?: string }>();
  if (!email || !password || password.length < 6 || !name) {
    return c.json({ error: 'يرجى إدخال الاسم والبريد وكلمة مرور من 6 أحرف على الأقل' }, 400);
  }
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(normalizedEmail).first();
  if (existing) return c.json({ error: 'البريد الإلكتروني مسجل مسبقاً' }, 409);

  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  await c.env.DB.prepare('INSERT INTO users (id, email, name, password_hash) VALUES (?, ?, ?, ?)')
    .bind(id, normalizedEmail, name.trim(), passwordHash)
    .run();

  const token = await signJwt({ sub: id, email: normalizedEmail, name: name.trim() }, c.env.JWT_SECRET || 'dev-secret');
  return c.json({ token });
});

app.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json<{ email?: string; password?: string }>();
  if (!email || !password) return c.json({ error: 'أدخل البريد وكلمة المرور' }, 400);

  const user = await c.env.DB.prepare('SELECT id, email, name, password_hash FROM users WHERE email = ?')
    .bind(email.trim().toLowerCase())
    .first<{ id: string; email: string; name: string; password_hash: string }>();

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return c.json({ error: 'بيانات الدخول غير صحيحة' }, 401);
  }

  const token = await signJwt({ sub: user.id, email: user.email, name: user.name }, c.env.JWT_SECRET || 'dev-secret');
  return c.json({ token });
});

// Auth middleware for /api/sites/*
app.use('/api/sites/*', async (c, next) => {
  const auth = c.req.header('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const user = await verifyJwt(token, c.env.JWT_SECRET || 'dev-secret');
  if (!user) return c.json({ error: 'Unauthorized' }, 401);
  c.set('user', user);
  await next();
});
app.use('/api/sites', async (c, next) => {
  const auth = c.req.header('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const user = await verifyJwt(token, c.env.JWT_SECRET || 'dev-secret');
  if (!user) return c.json({ error: 'Unauthorized' }, 401);
  c.set('user', user);
  await next();
});

// List user's sites
app.get('/api/sites', async (c) => {
  const user = c.get('user');
  const { results } = await c.env.DB.prepare('SELECT * FROM sites WHERE owner_id = ? ORDER BY created_at DESC')
    .bind(user.sub)
    .all<SiteRecord>();
  return c.json({ sites: results });
});

// Create site
app.post('/api/sites', async (c) => {
  const user = c.get('user');
  const body = await c.req.json<{ subdomain?: string; title?: string; category?: string }>();
  const sub = (body.subdomain || '').trim().toLowerCase();
  if (!/^[a-z0-9-]{3,32}$/.test(sub) || RESERVED_SUBDOMAINS.has(sub)) {
    return c.json({ error: 'اسم النطاق الفرعي غير صالح أو محجوز' }, 400);
  }
  const exists = await c.env.DB.prepare('SELECT id FROM sites WHERE subdomain = ?').bind(sub).first();
  if (exists) return c.json({ error: 'هذا النطاق الفرعي مستخدم بالفعل' }, 409);

  const id = crypto.randomUUID();
  const title = (body.title || sub).trim().slice(0, 80);
  const category = body.category || 'store';
  const heroTitle = `مرحباً بكم في ${title}`;

  await c.env.DB.prepare(
    'INSERT INTO sites (id, owner_id, subdomain, title, category, hero_title, hero_sub) VALUES (?, ?, ?, ?, ?, ?, ?)'
  )
    .bind(id, user.sub, sub, title, category, heroTitle, 'نقدم لكم أفضل الخدمات والمنتجات بجودة عالية.')
    .run();

  const site = await c.env.DB.prepare('SELECT * FROM sites WHERE id = ?').bind(id).first<SiteRecord>();
  return c.json({ site }, 201);
});

// Update site (strict owner_id check)
app.put('/api/sites/:id', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const body = await c.req.json<Partial<SiteRecord>>();

  const res = await c.env.DB.prepare(
    'UPDATE sites SET title = ?, whatsapp = ?, hero_title = ?, hero_sub = ?, about_text = ?, theme_json = ? WHERE id = ? AND owner_id = ?'
  )
    .bind(
      body.title || '',
      body.whatsapp || '',
      body.hero_title || '',
      body.hero_sub || '',
      body.about_text || '',
      body.theme_json || '{"color":"emerald","mode":"light","dir":"rtl"}',
      siteId,
      user.sub
    )
    .run();

  if (!res.meta.changes) return c.json({ error: 'Not found' }, 404);
  const site = await c.env.DB.prepare('SELECT * FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first<SiteRecord>();
  return c.json({ site });
});

// Items CRUD (strict ownership check)
app.get('/api/sites/:id/items', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const own = await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first();
  if (!own) return c.json({ error: 'Not found' }, 404);

  const { results } = await c.env.DB.prepare('SELECT * FROM site_items WHERE site_id = ? ORDER BY sort_order ASC, created_at DESC')
    .bind(siteId)
    .all<SiteItemRecord>();
  return c.json({ items: results });
});

app.post('/api/sites/:id/items', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const own = await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first();
  if (!own) return c.json({ error: 'Not found' }, 404);

  const body = await c.req.json<{ name?: string; price?: string; badge?: string; description?: string }>();
  if (!body.name) return c.json({ error: 'Missing item name' }, 400);

  const itemId = crypto.randomUUID();
  await c.env.DB.prepare('INSERT INTO site_items (id, site_id, name, price, badge, description) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(itemId, siteId, body.name, body.price || '', body.badge || '', body.description || '')
    .run();

  return c.json({ ok: true, id: itemId }, 201);
});

app.delete('/api/sites/:id/items/:itemId', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const itemId = c.req.param('itemId');
  const own = await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first();
  if (!own) return c.json({ error: 'Not found' }, 404);

  await c.env.DB.prepare('DELETE FROM site_items WHERE id = ? AND site_id = ?').bind(itemId, siteId).run();
  return c.json({ ok: true });
});

// Leads list
app.get('/api/sites/:id/leads', async (c) => {
  const user = c.get('user');
  const siteId = c.req.param('id');
  const own = await c.env.DB.prepare('SELECT id FROM sites WHERE id = ? AND owner_id = ?').bind(siteId, user.sub).first();
  if (!own) return c.json({ error: 'Not found' }, 404);

  const { results } = await c.env.DB.prepare('SELECT * FROM site_leads WHERE site_id = ? ORDER BY created_at DESC LIMIT 100')
    .bind(siteId)
    .all();
  return c.json({ leads: results });
});

// Wildcard Subdomain & Landing Page Router
app.get('*', async (c) => {
  const rootDomain = c.env.ROOT_DOMAIN || 'elkafi.app';
  const sub = extractSubdomain(c.req.header('host'), rootDomain);

  if (!sub) {
    return c.html(renderLandingAndDashboardHtml(rootDomain));
  }

  const site = await c.env.DB.prepare('SELECT * FROM sites WHERE subdomain = ? AND is_active = 1')
    .bind(sub)
    .first<SiteRecord>();

  if (!site) {
    return c.html(
      `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>الموقع غير موجود</title><script src="https://cdn.tailwindcss.com/3.4.17"></script></head><body class="bg-slate-50 min-h-screen flex items-center justify-center p-6"><div class="bg-white border border-slate-200 rounded-2xl p-8 max-w-md text-center space-y-3"><h1 class="text-xl font-bold text-slate-900">هذا النطاق الفرعي متاح للتسجيل!</h1><p class="text-sm text-slate-600">لم يتم إنشاء موقع على <strong>${sub}.${rootDomain}</strong> بعد.</p><a href="https://${rootDomain}" class="inline-block bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl">احجز هذا النطاق الآن</a></div></body></html>`,
      404
    );
  }

  const { results: items } = await c.env.DB.prepare(
    'SELECT id, name, price, badge, description FROM site_items WHERE site_id = ? ORDER BY sort_order ASC, created_at DESC'
  )
    .bind(site.id)
    .all<SiteItemRecord>();

  return c.html(renderTenantSiteHtml(site, items, rootDomain));
});

export default app;
