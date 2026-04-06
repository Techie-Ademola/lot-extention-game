-- Full pilot stats, settings, achievements + global run history / leaderboard (RPC-only writes).

alter table public.lot_games_pilots
  add column if not exists runs int not null default 0,
  add column if not exists wins int not null default 0,
  add column if not exists total_tags bigint not null default 0,
  add column if not exists total_heat bigint not null default 0,
  add column if not exists achievements jsonb not null default '[]'::jsonb,
  add column if not exists settings jsonb;

alter table public.lot_games_pilots
  drop constraint if exists lot_games_pilots_runs_wins_chk;

alter table public.lot_games_pilots
  add constraint lot_games_pilots_runs_wins_chk
  check (runs >= 0 and wins >= 0 and wins <= runs);

create table if not exists public.lot_games_runs (
  id uuid primary key default gen_random_uuid(),
  install_id text not null,
  display_name text not null,
  won boolean not null,
  tags int not null,
  total int not null,
  heat int not null,
  time_seconds double precision not null,
  created_at timestamptz not null default now()
);

create index if not exists lot_games_runs_score_idx
  on public.lot_games_runs (tags desc, heat desc, time_seconds asc nulls last);

create index if not exists lot_games_runs_created_idx
  on public.lot_games_runs (created_at desc);

alter table public.lot_games_runs enable row level security;

-- Full upsert for profile (called from game after missions / settings changes).
create or replace function public.lot_games_sync_pilot(
  _install_id text,
  _display_name text,
  _character_id text,
  _runs int,
  _wins int,
  _total_tags bigint,
  _total_heat bigint,
  _achievements jsonb,
  _settings jsonb default null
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
  if _runs < 0 or _wins < 0 or _wins > _runs then
    raise exception 'invalid runs/wins';
  end if;

  insert into public.lot_games_pilots (
    install_id,
    display_name,
    character_id,
    runs,
    wins,
    total_tags,
    total_heat,
    achievements,
    settings,
    updated_at
  )
  values (
    _install_id,
    left(trim(_display_name), 64),
    case
      when _character_id is null or trim(_character_id) = '' then null
      else left(trim(_character_id), 32)
    end,
    _runs,
    _wins,
    greatest(_total_tags, 0::bigint),
    greatest(_total_heat, 0::bigint),
    coalesce(_achievements, '[]'::jsonb),
    _settings,
    now()
  )
  on conflict (install_id) do update
    set
      display_name = excluded.display_name,
      character_id = coalesce(excluded.character_id, public.lot_games_pilots.character_id),
      runs = excluded.runs,
      wins = excluded.wins,
      total_tags = excluded.total_tags,
      total_heat = excluded.total_heat,
      achievements = excluded.achievements,
      settings = coalesce(excluded.settings, public.lot_games_pilots.settings),
      updated_at = now();
end;
$$;

grant execute on function public.lot_games_sync_pilot(text, text, text, int, int, bigint, bigint, jsonb, jsonb) to anon, authenticated;

-- Name + skin only; does not reset runs/wins (legacy / first-touch).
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

create or replace function public.lot_games_get_pilot(_install_id text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare j jsonb;
begin
  if _install_id is null or char_length(_install_id) < 4 then
    return null;
  end if;
  select to_jsonb(p) into j
  from public.lot_games_pilots p
  where p.install_id = _install_id
  limit 1;
  return j;
end;
$$;

grant execute on function public.lot_games_get_pilot(text) to anon, authenticated;

create or replace function public.lot_games_record_run(
  _install_id text,
  _display_name text,
  _won boolean,
  _tags int,
  _total int,
  _heat int,
  _time_seconds double precision
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if _install_id is null or char_length(_install_id) < 4 then
    raise exception 'invalid install_id';
  end if;
  if _display_name is null or char_length(trim(_display_name)) < 1 then
    raise exception 'invalid display_name';
  end if;

  insert into public.lot_games_runs (
    install_id,
    display_name,
    won,
    tags,
    total,
    heat,
    time_seconds
  )
  values (
    _install_id,
    left(trim(_display_name), 64),
    coalesce(_won, false),
    greatest(coalesce(_tags, 0), 0),
    greatest(coalesce(_total, 0), 0),
    greatest(coalesce(_heat, 0), 0),
    greatest(coalesce(_time_seconds, 0.0), 0.0)
  );
end;
$$;

grant execute on function public.lot_games_record_run(text, text, boolean, int, int, int, double precision) to anon, authenticated;

create or replace function public.lot_games_leaderboard_runs(_limit int default 50)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (
      select jsonb_agg(s.row_json order by s.rn)
      from (
        select row_number() over (
          order by r.tags desc, r.heat desc, r.time_seconds asc nulls last
        ) as rn,
          jsonb_build_object(
            'display_name', r.display_name,
            'won', r.won,
            'tags', r.tags,
            'total', r.total,
            'heat', r.heat,
            'time_seconds', r.time_seconds,
            'created_at', r.created_at
          ) as row_json
        from public.lot_games_runs r
        limit least(coalesce(_limit, 50), 100)
      ) s
    ),
    '[]'::jsonb
  );
$$;

grant execute on function public.lot_games_leaderboard_runs(int) to anon, authenticated;
