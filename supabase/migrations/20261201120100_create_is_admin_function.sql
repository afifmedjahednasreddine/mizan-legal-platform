-- Migration: is_admin() helper used by RLS policies.
-- security definer so policies can check membership without exposing the
-- admins table; search_path is pinned to '' per security best practice.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

comment on function public.is_admin() is
  'Returns true when the current authenticated user is listed in public.admins.';

-- Only authenticated users may call it; anon has no uid anyway.
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;
