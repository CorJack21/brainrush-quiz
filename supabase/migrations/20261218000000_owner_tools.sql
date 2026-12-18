create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique
    check (username ~ '^[a-zA-Z0-9_]{3,20}$'),
  coins bigint not null default 1250
    check (coins >= 0 and coins <= 9007199254740991),
  crate_credits integer not null default 0
    check (crate_credits >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.kingkit_settings (
  id boolean primary key default true check (id),
  owner_free_boxes boolean not null default false
);

insert into public.kingkit_settings (id)
values (true)
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.kingkit_settings enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (username) on public.profiles to authenticated;
grant select on public.profiles to service_role;

drop policy if exists "Players can read their own profile" on public.profiles;
create policy "Players can read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Players can update their own username" on public.profiles;
create policy "Players can update their own username"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

revoke all on public.kingkit_settings from anon, authenticated;

create or replace function public.kingkit_create_profile()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  requested_username text;
begin
  requested_username := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
  if requested_username !~ '^[a-zA-Z0-9_]{3,20}$' then
    requested_username := 'player_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;

  insert into public.profiles (id, username)
  values (new.id, requested_username)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists kingkit_auth_user_created on auth.users;
create trigger kingkit_auth_user_created
  after insert on auth.users
  for each row execute procedure public.kingkit_create_profile();

create or replace function public.kingkit_admin_add_coins(
  target_username text,
  coin_amount bigint
)
returns table (username text, coins bigint)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if coin_amount < 1 or coin_amount > 1000000 then
    raise exception 'Coin amount must be between 1 and 1000000';
  end if;

  return query
  update public.profiles as p
  set coins = p.coins + coin_amount
  where lower(p.username) = lower(target_username)
    and p.coins <= 9007199254740991 - coin_amount
  returning p.username, p.coins;
end;
$$;

create or replace function public.kingkit_admin_grant_crate(
  target_username text
)
returns table (username text, crate_credits integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  return query
  update public.profiles as p
  set crate_credits = p.crate_credits + 1
  where lower(p.username) = lower(target_username)
    and p.crate_credits < 2147483647
  returning p.username, p.crate_credits;
end;
$$;

create or replace function public.kingkit_admin_enable_owner_free_boxes()
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  update public.kingkit_settings
  set owner_free_boxes = true
  where id = true;
  return found;
end;
$$;

revoke all on function public.kingkit_create_profile() from public, anon, authenticated;
revoke all on function public.kingkit_admin_add_coins(text, bigint) from public, anon, authenticated;
revoke all on function public.kingkit_admin_grant_crate(text) from public, anon, authenticated;
revoke all on function public.kingkit_admin_enable_owner_free_boxes() from public, anon, authenticated;
grant execute on function public.kingkit_admin_add_coins(text, bigint) to service_role;
grant execute on function public.kingkit_admin_grant_crate(text) to service_role;
grant execute on function public.kingkit_admin_enable_owner_free_boxes() to service_role;
