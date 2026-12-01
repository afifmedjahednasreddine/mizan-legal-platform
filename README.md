# Avocat DZ — منصة قانونية جزائرية (نسخة تجريبية)

منصة ثابتة (HTML/CSS/JS بدون أطر) لاستكشاف دليل محامين ومسودات عقود استرشادية، مع تسجيل ملفات المحامين المهنية عبر Supabase.

## Supabase — التكامل والمهاجرات

يرتبط المستودع بمشروع Supabase عبر **تكامل GitHub الرسمي** مع تفعيل **Deploy to production**: كل دمج في `main` يطبّق المهاجرات الجديدة على قاعدة الإنتاج وينشر الموقع على GitHub Pages في آنٍ واحد — لذلك لا تُدمج أي تغييرات قبل اكتمال الاختبارات والمراجعة.

### بنية المجلد

```
supabase/
├── config.toml      # إعدادات عامة فقط — بلا أسرار إطلاقاً
├── migrations/      # مهاجرات مرتبة: YYYYMMDDHHMMSS_name.sql
└── seed.sql         # بيانات خيالية معلّمة «توضيحية» فقط
```

### ضبط التكامل

- في إعدادات التكامل داخل لوحة Supabase: **Working directory = `.`** (جذر المستودع، لأن `supabase/` موجود في الجذر).
- فعّل Deploy to production على فرع `main` فقط.

### قواعد المهاجرات المعتمدة

1. كل مهاجرة تعمل داخل معاملة واحدة؛ ممنوع `create index concurrently`.
2. كل الأوامر قابلة لإعادة التنفيذ (`if not exists`، `drop policy if exists`).
3. لا تُعدَّل مهاجرة طُبّقت سابقاً — التصحيح يكون بمهاجرة جديدة.
4. ممنوع وضع بريد حقيقي أو بيانات حقيقية في المهاجرات أو `seed.sql`.
5. قراءة الزوار للملفات المعتمدة فقط عبر سياسة RLS + صلاحيات أعمدة (`grant select (cols)`، بدون views من نوع security definer).

### كيف تتأكد من تطبيق المهاجرات؟

بعد الدمج في `main`: **Supabase Dashboard → مشروعك → Database → Migrations** — يجب أن تظهر المهاجرات الجديدة بحالة نجاح. في حال الفشل، يظهر الخطأ في سجل التكامل (GitHub integration logs) ضمن نفس الصفحة.

### إعدادات Auth لا يطبّقها التكامل

التكامل يطبّق **المهاجرات فقط**. يجب ضبط ما يلي يدوياً في **Authentication → Settings**:

- **Site URL**: رابط الموقع على GitHub Pages.
- **Redirect URLs**: روابط إعادة التوجيه المسموحة.
- **Confirm email**: تفعيل/تعطيل تأكيد البريد حسب سياسة المنصة.

### إضافة أول مدير (يدوياً)

لا تُضاف حسابات المدراء في المهاجرات أو الـ seed. بعد إنشاء حسابك من **Authentication → Users**، نفّذ في **SQL Editor**:

```sql
insert into public.admins (user_id)
values ('<USER-UUID>');  -- UUID من صفحة المستخدم في Authentication
```

### التراجع عن مهاجرة (Rollback)

لا يوجد تراجع تلقائي. أنشئ **مهاجرة تصحيحية جديدة** باسم لاحق زمنياً تعكس التغيير، مثال:

```sql
-- 20261202090000_revert_lawyer_profiles.sql
drop policy if exists lawyer_profiles_public_read_approved on public.lawyer_profiles;
-- ... ثم أوامر الإسقاط/التعديل العكسية ...
```

ثم افتح PR وراجِعه كالمعتاد قبل الدمج.

## التطوير محلياً

الموقع ملفات ثابتة: افتح `index.html` مباشرة أو شغّل خادماً بسيطاً (`python3 -m http.server`). للتجربة المحلية على قاعدة بيانات: `supabase start` ثم `supabase db reset` (يتطلب Supabase CLI وDocker).
