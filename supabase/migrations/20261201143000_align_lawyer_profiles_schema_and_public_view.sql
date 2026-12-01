-- Migration: align lawyer_profiles with the MAHAMAT registration flow
-- and add the public_lawyers view for the public directory.
--
-- Changes vs the initial schema:
--   * add bar_organization, review_note, consent_at, reviewed_at
--   * rename bar_number -> bar_card_number (مصطلح موحّد)
--   * rename experience_years -> years_experience
--   * email is no longer required (it lives in auth.users)
--   * bio limited to 500 chars
--   * public_lawyers view: approved profiles, public columns only
--     (regular view — NOT security definer; RLS + column grants apply)

alter table public.lawyer_profiles add column if not exists bar_organization text;
alter table public.lawyer_profiles add column if not exists review_note text;
alter table public.lawyer_profiles add column if not exists consent_at timestamptz;
alter table public.lawyer_profiles add column if not exists reviewed_at timestamptz;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'lawyer_profiles' and column_name = 'bar_number'
  ) then
    alter table public.lawyer_profiles rename column bar_number to bar_card_number;
  end if;
end $$;

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'lawyer_profiles' and column_name = 'experience_years'
  ) then
    alter table public.lawyer_profiles rename column experience_years to years_experience;
  end if;
end $$;

alter table public.lawyer_profiles alter column email drop not null;

-- Re-apply constraints idempotently
alter table public.lawyer_profiles drop constraint if exists lawyer_profiles_bio_check;
alter table public.lawyer_profiles
  add constraint lawyer_profiles_bio_check check (bio is null or char_length(bio) <= 500);

-- Keep anon column grants aligned with the renamed columns
revoke all on public.lawyer_profiles from anon;
grant select (full_name, wilaya, specialty, years_experience, bio)
  on public.lawyer_profiles to anon;

-- Public directory view: approved profiles, public columns only.
-- A plain view — it executes with the caller's rights, so anon is still
-- constrained by the RLS policy (approved only) and the column grants above.
create or replace view public.public_lawyers as
select id, full_name, wilaya, specialty, years_experience, bio
from public.lawyer_profiles
where status = 'approved';

revoke all on public.public_lawyers from anon, authenticated;
grant select on public.public_lawyers to anon, authenticated;
