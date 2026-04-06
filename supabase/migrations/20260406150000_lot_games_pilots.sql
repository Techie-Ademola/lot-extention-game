-- Pilot display names (first registration from the game profile gate).
-- Written via RPC only; table is not exposed to anon DML.

create table if not exists public.lot_games_pilots (
  install_id text primary key,
  display_name text not null,
  character_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists lot_games_pilots_updated_idx on public.lot_games_pilots (updated_at desc);

alter table public.lot_games_pilots enable row level security;

-- No SELECT/INSERT/UPDATE policies for anon — use lot_games_register_pilot below.

create or replace function public.lot_games_register_pilot(
  _install_id text,
  _display_name text,
  _character_id text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if _install_id is null or char_length(_install_id) < 4 or char_length(_install_id) > 128 then
    raise exception 'invalid install_id';
  end if;
  if _display_name is null or char_length(trim(_display_name)) < 1 or char_length(_display_name) > 64 then
    raise exception 'invalid display_name';
  end if;

  insert into public.lot_games_pilots (install_id, display_name, character_id, updated_at)
  values (
    _install_id,
    left(trim(_display_name), 64),
    case
      when _character_id is null or trim(_character_id) = '' then null
      else left(trim(_character_id), 32)
    end,
    now()
  )
  on conflict (install_id) do update
    set
      display_name = excluded.display_name,
      character_id = coalesce(excluded.character_id, public.lot_games_pilots.character_id),
      updated_at = now();
end;
$$;

grant execute on function public.lot_games_register_pilot(text, text, text) to anon, authenticated;
