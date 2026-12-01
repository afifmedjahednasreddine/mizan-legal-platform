-- Migration: create lawyer_profiles and admins tables
-- Runs inside a single transaction (managed by the migration runner);
-- therefore no CONCURRENTLY operations are used.

create table if not exists public.lawyer_profiles (
  id uuid primary key default gen_random_uuid(),
  -- Nullable so seeded demo rows can exist without auth users; the app sets it on real signups.
  user_id uuid unique references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 3 and 120),
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  wilaya text not null,
  bar_number text,
  specialty text not null,
  experience_years integer not null default 0 check (experience_years between 0 and 60),
  bio text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.lawyer_profiles is
  'Lawyer registration profiles. Status workflow: pending -> approved|rejected (admins only).';

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admins is
  'Platform administrators. Rows are added manually via SQL; never seeded.';

-- Keep updated_at fresh on row changes.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists lawyer_profiles_set_updated_at on public.lawyer_profiles;
create trigger lawyer_profiles_set_updated_at
  before update on public.lawyer_profiles
  for each row execute function public.set_updated_at();
