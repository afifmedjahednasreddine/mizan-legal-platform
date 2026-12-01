-- ============================================================================
-- MAHAMAT | منصة المحامات — المخطط الكامل (مرجع)
-- ملف توثيقي للإعداد اليدوي. التطبيق الفعلي على الإنتاج يتم عبر المهاجرات
-- المرتبة في supabase/migrations/ (لا تُعدَّل مهاجرة طُبّقت سابقاً).
-- نفّذ هذا الملف مرة واحدة فقط على مشروع جديد فارغ.
-- ============================================================================

-- ---------- الجداول ----------

create table if not exists public.lawyer_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 3 and 120),
  email text check (email is null or email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  wilaya text not null,
  bar_organization text,
  bar_card_number text,
  specialty text not null,
  years_experience integer not null default 0 check (years_experience between 0 and 60),
  bio text check (bio is null or char_length(bio) <= 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text,
  consent_at timestamptz,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------- الدوال ----------

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists lawyer_profiles_set_updated_at on public.lawyer_profiles;
create trigger lawyer_profiles_set_updated_at
  before update on public.lawyer_profiles
  for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

-- ---------- RLS ----------

alter table public.lawyer_profiles enable row level security;
alter table public.admins enable row level security;

drop policy if exists lawyer_profiles_public_read_approved on public.lawyer_profiles;
create policy lawyer_profiles_public_read_approved
  on public.lawyer_profiles for select to anon
  using (status = 'approved');

drop policy if exists lawyer_profiles_owner_read on public.lawyer_profiles;
create policy lawyer_profiles_owner_read
  on public.lawyer_profiles for select to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists lawyer_profiles_owner_insert on public.lawyer_profiles;
create policy lawyer_profiles_owner_insert
  on public.lawyer_profiles for insert to authenticated
  with check (auth.uid() = user_id and status = 'pending');

-- المحامي يعدّل ملفه ما دام pending ولا يستطيع تغيير status
drop policy if exists lawyer_profiles_owner_update_pending on public.lawyer_profiles;
create policy lawyer_profiles_owner_update_pending
  on public.lawyer_profiles for update to authenticated
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status = 'pending');

drop policy if exists lawyer_profiles_admin_all on public.lawyer_profiles;
create policy lawyer_profiles_admin_all
  on public.lawyer_profiles for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists admins_self_read on public.admins;
create policy admins_self_read
  on public.admins for select to authenticated
  using (auth.uid() = user_id);

-- ---------- الصلاحيات ----------

revoke all on public.lawyer_profiles from anon, authenticated;
revoke all on public.admins from anon, authenticated;
grant select (full_name, wilaya, specialty, years_experience, bio)
  on public.lawyer_profiles to anon;
grant select, insert, update on public.lawyer_profiles to authenticated;
grant select on public.admins to authenticated;

-- ---------- دليل الجمهور (view عادي — ليس security definer) ----------

create or replace view public.public_lawyers as
select id, full_name, wilaya, specialty, years_experience, bio
from public.lawyer_profiles
where status = 'approved';

revoke all on public.public_lawyers from anon, authenticated;
grant select on public.public_lawyers to anon, authenticated;
