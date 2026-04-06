-- Lobby snapshot + 5-arg create_battle + list_lobby_battles.
-- If lot_games_battles does not exist yet, this file also creates it (same as 20260406170000)
-- so you can run ONLY this migration in the SQL editor when 061700 was skipped.

-- =============================================================================
-- Base: battles + duel results + RPCs (skip if already from 06170000)
-- =============================================================================

create table if not exists public.lot_games_battles (
  id uuid primary key default gen_random_uuid(),
  ws_room text not null unique,
  relay_url text not null,
  host_install_id text not null,
  host_display_name text not null,
  guest_install_id text,
  guest_display_name text,
  status text not null default 'waiting' check (status in ('waiting', 'matched', 'done')),
  host_secret uuid not null default gen_random_uuid(),
  winner_install_id text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_heartbeat timestamptz not null default now()
);

alter table public.lot_games_battles
  add column if not exists battlefield_idx int not null default 0;

create index if not exists lot_games_battles_waiting_idx
  on public.lot_games_battles (status, expires_at desc)
  where status = 'waiting';

alter table public.lot_games_battles enable row level security;

create table if not exists public.lot_games_duel_results (
  id uuid primary key default gen_random_uuid(),
  winner_install_id text not null,
  loser_install_id text not null,
  winner_name text,
  loser_name text,
  duration_sec double precision not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists lot_games_duel_results_install_idx
  on public.lot_games_duel_results (winner_install_id, created_at desc);

create index if not exists lot_games_duel_results_loser_idx
  on public.lot_games_duel_results (loser_install_id, created_at desc);

alter table public.lot_games_duel_results enable row level security;

create or replace function public.lot_games_join_battle(
  _battle_id uuid,
  _guest_install_id text,
  _guest_display_name text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.lot_games_battles%rowtype;
begin
  if _guest_install_id is null or char_length(_guest_install_id) < 4 then
    raise exception 'invalid guest';
  end if;

  update public.lot_games_battles b
  set
    guest_install_id = _guest_install_id,
    guest_display_name = left(trim(coalesce(_guest_display_name, 'Pilot')), 64),
    status = 'matched',
    last_heartbeat = now(),
    expires_at = greatest(b.expires_at, now() + interval '30 minutes')
  where b.id = _battle_id
    and b.status = 'waiting'
    and b.guest_install_id is null
    and b.expires_at > now()
    and b.host_install_id is distinct from _guest_install_id
  returning * into r;

  if r.id is null then
    return null;
  end if;

  return jsonb_build_object(
    'id', r.id,
    'ws_room', r.ws_room,
    'relay_url', r.relay_url,
    'host_display_name', r.host_display_name
  );
end;
$$;

grant execute on function public.lot_games_join_battle(uuid, text, text) to anon, authenticated;

create or replace function public.lot_games_list_open_battles(_limit int default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare j jsonb;
begin
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', x.id,
        'ws_room', x.ws_room,
        'relay_url', x.relay_url,
        'host_display_name', x.host_display_name,
        'created_at', x.created_at
      )
      order by x.created_at desc
    ),
    '[]'::jsonb
  )
  into j
  from (
    select *
    from public.lot_games_battles b
    where b.status = 'waiting'
      and b.expires_at > now()
      and b.last_heartbeat > now() - interval '15 minutes'
    order by b.created_at desc
    limit least(coalesce(_limit, 30), 50)
  ) x;
  return j;
end;
$$;

grant execute on function public.lot_games_list_open_battles(int) to anon, authenticated;

create or replace function public.lot_games_battle_host_heartbeat(_battle_id uuid, _secret uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.lot_games_battles
  set
    last_heartbeat = now(),
    expires_at = now() + interval '45 minutes'
  where id = _battle_id
    and host_secret = _secret
    and status in ('waiting', 'matched');
end;
$$;

grant execute on function public.lot_games_battle_host_heartbeat(uuid, uuid) to anon, authenticated;

create or replace function public.lot_games_battle_mark_done(_battle_id uuid, _secret uuid, _winner_install_id text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.lot_games_battles
  set
    status = 'done',
    winner_install_id = left(trim(coalesce(_winner_install_id, '')), 128),
    expires_at = now()
  where id = _battle_id
    and host_secret = _secret;
end;
$$;

grant execute on function public.lot_games_battle_mark_done(uuid, uuid, text) to anon, authenticated;

create or replace function public.lot_games_record_duel(
  _winner_install_id text,
  _loser_install_id text,
  _winner_name text,
  _loser_name text,
  _duration_sec double precision
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if _winner_install_id is null or _loser_install_id is null then
    raise exception 'invalid';
  end if;

  insert into public.lot_games_duel_results (
    winner_install_id,
    loser_install_id,
    winner_name,
    loser_name,
    duration_sec
  )
  values (
    left(_winner_install_id, 128),
    left(_loser_install_id, 128),
    left(trim(coalesce(_winner_name, '')), 64),
    left(trim(coalesce(_loser_name, '')), 64),
    greatest(coalesce(_duration_sec, 0.0), 0.0)
  );
end;
$$;

grant execute on function public.lot_games_record_duel(text, text, text, text, double precision) to anon, authenticated;

create or replace function public.lot_games_my_duel_history(_install_id text, _limit int default 20)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare j jsonb;
begin
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'won', d.winner_install_id = _install_id,
        'opponent_name', case
          when d.winner_install_id = _install_id then d.loser_name
          else d.winner_name
        end,
        'duration_sec', d.duration_sec,
        'created_at', d.created_at
      )
      order by d.created_at desc
    ),
    '[]'::jsonb
  )
  into j
  from (
    select *
    from public.lot_games_duel_results r
    where r.winner_install_id = _install_id
       or r.loser_install_id = _install_id
    order by r.created_at desc
    limit least(coalesce(_limit, 20), 50)
  ) d;
  return j;
end;
$$;

grant execute on function public.lot_games_my_duel_history(text, int) to anon, authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'lot_games_battles'
  ) then
    alter publication supabase_realtime add table public.lot_games_battles;
  end if;
end$$;

-- =============================================================================
-- Lobby snapshot (no host_secret) + 5-arg create_battle + list_lobby_battles
-- =============================================================================

create table if not exists public.lot_games_battle_lobby_snapshot (
  battle_id uuid primary key references public.lot_games_battles (id) on delete cascade,
  host_display_name text not null,
  guest_display_name text,
  status text not null,
  battlefield_idx int not null default 0,
  host_install_id text not null,
  updated_at timestamptz not null default now()
);

create index if not exists lot_games_battle_lobby_snapshot_updated_idx
  on public.lot_games_battle_lobby_snapshot (updated_at desc);

alter table public.lot_games_battle_lobby_snapshot enable row level security;

drop policy if exists "lobby_snapshot_read_all" on public.lot_games_battle_lobby_snapshot;
create policy "lobby_snapshot_read_all"
  on public.lot_games_battle_lobby_snapshot
  for select
  to anon, authenticated
  using (true);

create or replace function public.lot_games_sync_battle_lobby_snapshot()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'DELETE' then
    delete from public.lot_games_battle_lobby_snapshot where battle_id = old.id;
    return old;
  end if;
  if new.status = 'done' or new.expires_at <= now() then
    delete from public.lot_games_battle_lobby_snapshot where battle_id = new.id;
    return new;
  end if;
  if new.status in ('waiting', 'matched') then
    insert into public.lot_games_battle_lobby_snapshot (
      battle_id,
      host_display_name,
      guest_display_name,
      status,
      battlefield_idx,
      host_install_id,
      updated_at
    )
    values (
      new.id,
      new.host_display_name,
      new.guest_display_name,
      new.status,
      least(greatest(coalesce(new.battlefield_idx, 0), 0), 2),
      new.host_install_id,
      now()
    )
    on conflict (battle_id) do update set
      host_display_name = excluded.host_display_name,
      guest_display_name = excluded.guest_display_name,
      status = excluded.status,
      battlefield_idx = excluded.battlefield_idx,
      host_install_id = excluded.host_install_id,
      updated_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists lot_games_battles_lobby_sync on public.lot_games_battles;
create trigger lot_games_battles_lobby_sync
  after insert or update or delete on public.lot_games_battles
  for each row
  execute function public.lot_games_sync_battle_lobby_snapshot();

insert into public.lot_games_battle_lobby_snapshot (
  battle_id,
  host_display_name,
  guest_display_name,
  status,
  battlefield_idx,
  host_install_id,
  updated_at
)
select
  b.id,
  b.host_display_name,
  b.guest_display_name,
  b.status,
  least(greatest(coalesce(b.battlefield_idx, 0), 0), 2),
  b.host_install_id,
  now()
from public.lot_games_battles b
where b.status in ('waiting', 'matched')
  and b.expires_at > now()
on conflict (battle_id) do update set
  host_display_name = excluded.host_display_name,
  guest_display_name = excluded.guest_display_name,
  status = excluded.status,
  battlefield_idx = excluded.battlefield_idx,
  host_install_id = excluded.host_install_id,
  updated_at = now();

drop function if exists public.lot_games_create_battle(text, text, text, text);

create or replace function public.lot_games_create_battle(
  _relay_url text,
  _host_install_id text,
  _host_display_name text,
  _ws_room text,
  _battlefield_idx int default 0
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
  sec uuid;
  room text;
  bf int;
begin
  if _relay_url is null or char_length(trim(_relay_url)) < 8 or char_length(_relay_url) > 512 then
    raise exception 'invalid relay_url';
  end if;
  if _host_install_id is null or char_length(_host_install_id) < 4 or char_length(_host_install_id) > 128 then
    raise exception 'invalid host_install_id';
  end if;
  if _host_display_name is null or char_length(trim(_host_display_name)) < 1 then
    raise exception 'invalid host_display_name';
  end if;

  room := upper(left(trim(_ws_room), 16));
  if room is null or char_length(room) < 6 then
    raise exception 'invalid ws_room';
  end if;

  bf := least(greatest(coalesce(_battlefield_idx, 0), 0), 2);

  insert into public.lot_games_battles (
    ws_room,
    relay_url,
    host_install_id,
    host_display_name,
    battlefield_idx,
    status,
    expires_at,
    last_heartbeat
  )
  values (
    room,
    left(trim(_relay_url), 512),
    _host_install_id,
    left(trim(_host_display_name), 64),
    bf,
    'waiting',
    now() + interval '45 minutes',
    now()
  )
  returning id, host_secret into new_id, sec;

  return jsonb_build_object(
    'id', new_id,
    'host_secret', sec,
    'ws_room', room
  );
end;
$$;

grant execute on function public.lot_games_create_battle(text, text, text, text, int) to anon, authenticated;

create or replace function public.lot_games_list_lobby_battles(_install_id text, _limit int default 40)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  j jsonb;
begin
  if _install_id is null or char_length(_install_id) < 2 then
    return '[]'::jsonb;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', x.battle_id,
        'host_display_name', x.host_display_name,
        'guest_display_name', x.guest_display_name,
        'status', x.status,
        'battlefield_idx', x.battlefield_idx,
        'joinable',
          x.status = 'waiting'
          and x.guest_install_id is null
          and x.host_install_id is distinct from _install_id,
        'you_are_host', x.host_install_id = _install_id
      )
      order by x.updated_at desc
    ),
    '[]'::jsonb
  )
  into j
  from (
    select
      s.battle_id,
      s.host_display_name,
      s.guest_display_name,
      s.status,
      s.battlefield_idx,
      s.host_install_id,
      b.guest_install_id,
      s.updated_at
    from public.lot_games_battle_lobby_snapshot s
    inner join public.lot_games_battles b on b.id = s.battle_id
    where b.expires_at > now()
      and b.last_heartbeat > now() - interval '20 minutes'
    order by s.updated_at desc
    limit least(coalesce(_limit, 40), 60)
  ) x;

  return j;
end;
$$;

grant execute on function public.lot_games_list_lobby_battles(text, int) to anon, authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'lot_games_battle_lobby_snapshot'
  ) then
    alter publication supabase_realtime add table public.lot_games_battle_lobby_snapshot;
  end if;
end$$;
