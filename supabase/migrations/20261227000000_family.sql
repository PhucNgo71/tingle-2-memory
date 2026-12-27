-- One row per parent account. It holds what the game needs to continue on another device:
-- each child's nickname, the colors of the wooden friend, and the trip.
create table if not exists public.family (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 200000),
  agreed_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.family enable row level security;
revoke all on public.family from anon, authenticated;
grant select, insert, update, delete on public.family to authenticated;

-- A signed-in parent can reach only their own row.
create policy "read own family" on public.family for select to authenticated using ((select auth.uid()) = id);
create policy "add own family" on public.family for insert to authenticated with check ((select auth.uid()) = id);
create policy "change own family" on public.family for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "delete own family" on public.family for delete to authenticated using ((select auth.uid()) = id);

create or replace function public.family_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); new.agreed_at := old.agreed_at; return new; end $$;
create or replace trigger family_touch before update on public.family for each row execute function public.family_touch();

-- "Delete the account" in the game. It removes the parent's sign-in, and the row above goes with it.
create or replace function public.delete_my_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
