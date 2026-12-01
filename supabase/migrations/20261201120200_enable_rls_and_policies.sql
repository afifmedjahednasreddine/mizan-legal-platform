-- Migration: enable RLS, define policies, and restrict column-level access.
--
-- Access model:
--   anon (visitors) : read APPROVED profiles only, and only public columns
--                     (full_name, wilaya, specialty, experience_years, bio)
--                     via GRANT ... SELECT (cols). No security-definer views.
--   authenticated   : read own full profile; insert own (status='pending');
--                     update own while pending (non-status fields only).
--   admins          : full read; update status; delete.
--
-- Policies are dropped-then-created so the migration is re-runnable.

alter table public.lawyer_profiles enable row level security;
alter table public.admins enable row level security;

-- ---------- lawyer_profiles policies ----------

drop policy if exists lawyer_profiles_public_read_approved on public.lawyer_profiles;
create policy lawyer_profiles_public_read_approved
  on public.lawyer_profiles for select
  to anon
  using (status = 'approved');

drop policy if exists lawyer_profiles_owner_read on public.lawyer_profiles;
create policy lawyer_profiles_owner_read
  on public.lawyer_profiles for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists lawyer_profiles_owner_insert on public.lawyer_profiles;
create policy lawyer_profiles_owner_insert
  on public.lawyer_profiles for insert
  to authenticated
  with check (auth.uid() = user_id and status = 'pending');

drop policy if exists lawyer_profiles_owner_update_pending on public.lawyer_profiles;
create policy lawyer_profiles_owner_update_pending
  on public.lawyer_profiles for update
  to authenticated
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status = 'pending');

drop policy if exists lawyer_profiles_admin_all on public.lawyer_profiles;
create policy lawyer_profiles_admin_all
  on public.lawyer_profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------- admins table policies ----------
-- Readable only by the admin themself (used by the dashboard to check role);
-- no insert/update/delete via API — admins are added manually via SQL.

drop policy if exists admins_self_read on public.admins;
create policy admins_self_read
  on public.admins for select
  to authenticated
  using (auth.uid() = user_id);

-- ---------- privileges ----------
-- Start from a clean slate, then grant exactly what each role needs.

revoke all on public.lawyer_profiles from anon, authenticated;
revoke all on public.admins from anon, authenticated;

-- Visitors: approved rows only (RLS) and public columns only (column grants).
grant select (full_name, wilaya, specialty, experience_years, bio)
  on public.lawyer_profiles to anon;

-- Signed-in lawyers: full row access, subject to the policies above.
grant select, insert, update on public.lawyer_profiles to authenticated;

-- Role self-check.
grant select on public.admins to authenticated;
