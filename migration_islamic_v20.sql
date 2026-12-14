-- Al-Kafi Islamic Platform Migration (v20 - Global Muslim Audience)
CREATE TABLE IF NOT EXISTS islamic_lessons (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  scholar TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'قرآن وتفسير',
  media_url TEXT DEFAULT '',
  summary TEXT NOT NULL,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO islamic_lessons (id, title, scholar, category, media_url, summary) VALUES
  ('lesson-1', 'تفسير سورة الفاتحة ومقاصدها الإيمانية', 'فضيلة الشيخ د. عبد الله السالم', 'قرآن وتفسير', '', 'وقفة تدبرية مع أم الكتاب وبيان معاني الهداية والاستعانة في حياة المسلم اليومية.'),
  ('lesson-2', 'فقه الطهارة والوضوء: الفرائض والسنن والمبطلات', 'د. محمد الأمين الشنقيطي', 'فقه وعبادات', '', 'شرح ميسر ومقارن لأحكام الطهارة والوضوء بأسلوب عملي واضح يناسب كل مسلم.'),
  ('lesson-3', 'مفاتيح الخشوع في الصلاة وتدبر الأذكار', 'الشيخ أحمد بن عمر', 'سيرة وتزكية', '', 'خطوات عملية لاستحضار القلب في الصلاة وفهم معاني التسبيح والتكبير والتحميد.'),
  ('lesson-4', 'شرح الأربعين النووية: حديث إنما الأعمال بالنيات', 'د. صالح بن عبد العزيز', 'حديث شريف', '', 'تأصيل نبوي لركيزة الإخلاص في العبادات والمعاملات وبناء نية المسلم الصادقة.');
