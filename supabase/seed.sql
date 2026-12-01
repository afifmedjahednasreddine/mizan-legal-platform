-- Seed data — FICTIONAL demo rows only (marked "توضيحية").
-- No real names, emails, phone numbers, or bar numbers. Do not add real data here.
-- Admins are NEVER seeded; add them manually (see README).

insert into public.lawyer_profiles
  (user_id, full_name, email, phone, wilaya, bar_number, specialty, experience_years, bio, status)
values
  (null, 'ملف توضيحي — أ. سمير بوزيد (خيالي)', 'demo.lawyer1@example.invalid', null,
   '16 - الجزائر العاصمة', 'DEMO-0001', 'القانون المدني والعقود', 9,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'approved'),
  (null, 'ملف توضيحي — أ. ليلى مرابط (خيالية)', 'demo.lawyer2@example.invalid', null,
   '31 - وهران', 'DEMO-0002', 'قانون الأسرة والتركات', 6,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'approved'),
  (null, 'ملف توضيحي — أ. كمال حجاج (خيالي)', 'demo.lawyer3@example.invalid', null,
   '25 - قسنطينة', 'DEMO-0003', 'القانون التجاري والشركات', 12,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'pending')
on conflict do nothing;
