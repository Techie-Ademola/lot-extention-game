-- lot-games: public multiplayer lobby discovery + Supabase Realtime (IDE notifications)
--
-- Apply in Supabase: SQL Editor → run this file, or `supabase db push`.
-- After migrate: Dashboard → Database → Replication → enable for `lot_games_lobbies`
--   (or rely on: alter publication supabase_realtime add table ... below).
--
-- Extension settings (VS Code / Cursor):
--   lotgames.supabaseUrl      → https://<project-ref>.supabase.co
--   lotgames.supabaseAnonKey  → Project Settings → API → anon public key
--
-- Game traffic still uses your WebSocket relay (e.g. npm run mp-relay); this table
-- only advertises room_code + relay_url so other installs can see and join.

create table if not exists public.lot_games_lobbies (
  id uuid primary key default gen_random_uuid(),
  room_code text not null,
  relay_url text not null,
  host_display_name text not null,
  host_install_id text not null,
  host_secret uuid not null default gen_random_uuid(),
  notes text,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_heartbeat timestamptz not null default now()
);

create index if not exists lot_games_lobbies_open_idx
  on public.lot_games_lobbies (status, expires_at desc)
  where status = 'open';

alter table public.lot_games_lobbies enable row level security;

drop policy if exists "lot_games_lobbies_select_open" on public.lot_games_lobbies;
create policy "lot_games_lobbies_select_open"
  on public.lot_games_lobbies for select
  to anon, authenticated
  using (
    status = 'open'
    and expires_at > now()
    and last_heartbeat > now() - interval '12 minutes'
  );

drop policy if exists "lot_games_lobbies_insert_any" on public.lot_games_lobbies;
create policy "lot_games_lobbies_insert_any"
  on public.lot_games_lobbies for insert
  to anon, authenticated
  with check (
    char_length(room_code) between 4 and 16
    and char_length(relay_url) between 8 and 512
    and char_length(host_display_name) between 1 and 48
    and char_length(host_install_id) between 4 and 128
    and expires_at > now()
    and expires_at < now() + interval '24 hours'
    and status = 'open'
  );

-- Heartbeat / close: never expose host_secret via broad UPDATE policies; use RPC only.

create or replace function public.lot_games_lobby_heartbeat(_lobby_id uuid, _secret uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.lot_games_lobbies
  set
    last_heartbeat = now(),
    expires_at = now() + interval '20 minutes'
  where id = _lobby_id
    and host_secret = _secret
    and status = 'open';
end;
$$;

grant execute on function public.lot_games_lobby_heartbeat(uuid, uuid) to anon, authenticated;

create or replace function public.lot_games_lobby_close(_lobby_id uuid, _secret uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.lot_games_lobbies
  set
    status = 'closed',
    expires_at = now()
  where id = _lobby_id
    and host_secret = _secret;
end;
$$;

grant execute on function public.lot_games_lobby_close(uuid, uuid) to anon, authenticated;

-- Realtime: subscribers with the anon key receive INSERT events for rows they can SELECT.
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'lot_games_lobbies'
  ) then
    alter publication supabase_realtime add table public.lot_games_lobbies;
  end if;
end$$;
