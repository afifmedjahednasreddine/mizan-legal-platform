-- Seed data — FICTIONAL demo rows only (marked "توضيحية").
-- No real names, emails, phone numbers, or professional card numbers.
-- Admins are NEVER seeded; add them manually (see README).

insert into public.lawyer_profiles
  (user_id, full_name, email, phone, wilaya, bar_organization, bar_card_number, specialty, years_experience, bio, status)
values
  (null, 'ملف توضيحي — أ. سمير بوزيد (خيالي)', 'demo.lawyer1@example.invalid', null,
   '14 - تيارت', 'منظمة توضيحية خيالية', 'DEMO-0001', 'القانون المدني والعقود', 9,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'approved'),
  (null, 'ملف توضيحي — أ. ليلى مرابط (خيالية)', 'demo.lawyer2@example.invalid', null,
   '31 - وهران', 'منظمة توضيحية خيالية', 'DEMO-0002', 'قانون الأسرة والتركات', 6,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'approved'),
  (null, 'ملف توضيحي — أ. كمال حجاج (خيالي)', 'demo.lawyer3@example.invalid', null,
   '14 - تيارت', 'منظمة توضيحية خيالية', 'DEMO-0003', 'القانون التجاري والشركات', 12,
   'سيرة توضيحية خيالية لأغراض عرض الواجهة فقط.', 'pending')
on conflict do nothing;
