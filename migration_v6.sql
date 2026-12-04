-- نفّذ هذا الملف في Cloudflare D1 Console لتفعيل المدونة وإعدادات Google Search Console وSEO/GEO
CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  keywords TEXT NOT NULL DEFAULT '',
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_blog_published ON blog_posts(is_published, created_at DESC);

INSERT OR IGNORE INTO platform_settings (key, value) VALUES
  ('google_site_verification', '');

INSERT OR IGNORE INTO blog_posts (id, slug, title, excerpt, content, keywords, is_published) VALUES
  (
    'post-1',
    'create-online-store-mauritania-free',
    'كيف تنشئ متجراً إلكترونياً في موريتانيا بنطاق مجاني خلال دقائق',
    'دليل عملي لإنشاء متجر أو موقع احترافي في موريتانيا عبر منصة الكافي بنطاق فرعي مجاني وربط مباشر بواتساب.',
    'أصبح امتلاك موقع إلكتروني خاص خطوة أساسية لأي تاجر أو عيادة أو مطعم في موريتانيا.\n\nعبر منصة الكافي SaaS يمكنك حجز نطاق فرعي مجاني بصيغة name.elkafi.app في ثوانٍ، واختيار تصميم احترافي، وإضافة منتجاتك مع الأسعار بالأوقية (MRU)، واستقبال الطلبات مباشرة على واتساب ولوحة التحكم.\n\nابدأ بالخطة المجانية لتجربة الفكرة، ثم رقِّ إلى باقة Pro لتفعيل سلة الطلبات وطرق الدفع المحلية وربط دومينك الخاص.',
    'متجر إلكتروني موريتانيا, الكافي SaaS, إنشاء موقع مجاني نواكشوط',
    1
  ),
  (
    'post-2',
    'bankily-sedad-masrvi-ecommerce-mauritania',
    'تفعيل الدفع عبر بنكيلي وسداد ومصرفي في متجرك الإلكتروني',
    'كيف تنظّم طلبات الزبائن في نواكشوط وتتيح لهم اختيار وسيلة الدفع الموريتانية المفضلة عند الطلب.',
    'يعتمد أغلب المشترين في موريتانيا على تطبيقات الدفع البنكية السريعة مثل بنكيلي (Bankily) وسداد (Sedad) ومصرفي (Masrvi) إلى جانب الدفع عند الاستلام.\n\nفي باقة Pro من منصة الكافي، يختار الزبون وسيلة الدفع المناسبة مباشرة داخل سلة الطلبات، فتصل تفاصيل السلة ووسيلة الدفع المختارة فوراً إلى صندوق طلبات التاجر لتسهيل المطابقة والتوصيل.',
    'بنكيلي, سداد, مصرفي, التجارة الإلكترونية في موريتانيا',
    1
  ),
  (
    'post-3',
    'whatsapp-ai-sales-mauritania',
    'كيف تضاعف مبيعاتك باستخدام الذكاء الاصطناعي وواتساب',
    'استفد من Cloudflare Workers AI في كتابة أوصاف جذابة لمنتجاتك وترجمة موقعك بين العربية والفرنسية.',
    'كتابة وصف مقنع للمنتجات وترجمة الموقع للعربية والفرنسية يجذبان شريحة أوسع من الزبائن في السوق الموريتاني.\n\nتوفر منصة الكافي أدوات ذكاء اصطناعي مدمجة تولّد عناوين الموقع والمنتجات تلقائياً وتترجمها بضغطة زر، مع روابط واتساب مباشرة لكل منتج لتحويل الزائر إلى مشترٍ فعلي.',
    'الذكاء الاصطناعي للتجارة, مبيعات واتساب, تسويق رقمي موريتانيا',
    1
  );
