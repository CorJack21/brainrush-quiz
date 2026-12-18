create table if not exists public.kingkit_coin_rewards (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  reward_day date not null default (now() at time zone 'utc')::date,
  coins_earned integer not null default 0 check (coins_earned >= 0),
  primary key (profile_id, reward_day)
);

alter table public.kingkit_coin_rewards enable row level security;
revoke all on public.kingkit_coin_rewards from anon, authenticated;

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
    requested_username := 'player_' || substr(replace(new.id::text, '-', ''), 1, 12);
  end if;

  insert into public.profiles (id, username)
  values (new.id, requested_username)
  on conflict (id) do nothing;
exception
  when unique_violation then
    requested_username := 'player_' || substr(replace(new.id::text, '-', ''), 1, 12);
    insert into public.profiles (id, username)
    values (new.id, requested_username)
    on conflict (id) do nothing;

  return new;
end;
$$;

create or replace function public.kingkit_spend_coins(coin_amount bigint)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  remaining bigint;
begin
  if auth.uid() is null or coin_amount < 1 or coin_amount > 1000000 then
    raise exception 'Invalid coin purchase';
  end if;
  update public.profiles as p
  set coins = p.coins - coin_amount
  where p.id = auth.uid() and p.coins >= coin_amount
  returning p.coins into remaining;
  if not found then
    raise exception 'Not enough coins';
  end if;
  return remaining;
end;
$$;

create or replace function public.kingkit_award_game_coins(coin_amount integer)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  remaining bigint;
  today_utc date := (now() at time zone 'utc')::date;
begin
  if auth.uid() is null or coin_amount < 1 or coin_amount > 100 then
    raise exception 'Invalid game reward';
  end if;

  insert into public.kingkit_coin_rewards (profile_id, reward_day, coins_earned)
  values (auth.uid(), today_utc, coin_amount)
  on conflict (profile_id, reward_day)
  do update set coins_earned = public.kingkit_coin_rewards.coins_earned + excluded.coins_earned
  where public.kingkit_coin_rewards.coins_earned + excluded.coins_earned <= 1000;

  if not found then
    raise exception 'Daily game coin limit reached';
  end if;

  update public.profiles as p
  set coins = p.coins + coin_amount
  where p.id = auth.uid()
    and p.coins <= 9007199254740991 - coin_amount
  returning p.coins into remaining;
  if not found then
    raise exception 'Coin balance is at the limit';
  end if;
  return remaining;
end;
$$;

create or replace function public.kingkit_redeem_crate_credit()
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  remaining integer;
begin
  if auth.uid() is null then
    raise exception 'Sign in to redeem a crate credit';
  end if;
  update public.profiles as p
  set crate_credits = p.crate_credits - 1
  where p.id = auth.uid() and p.crate_credits > 0
  returning p.crate_credits into remaining;
  if not found then
    raise exception 'No crate credits available';
  end if;
  return remaining;
end;
$$;

revoke all on function public.kingkit_spend_coins(bigint) from public, anon, authenticated;
revoke all on function public.kingkit_award_game_coins(integer) from public, anon, authenticated;
revoke all on function public.kingkit_redeem_crate_credit() from public, anon, authenticated;
grant execute on function public.kingkit_spend_coins(bigint) to authenticated;
grant execute on function public.kingkit_award_game_coins(integer) to authenticated;
grant execute on function public.kingkit_redeem_crate_credit() to authenticated;
