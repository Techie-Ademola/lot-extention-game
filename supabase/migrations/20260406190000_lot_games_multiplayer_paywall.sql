-- Multiplayer paywall: entitlement + unlock requests (receipt as base64).
-- After applying: run  SELECT value FROM public.lot_games_internal_config WHERE key = 'multiplayer_admin_secret';
-- Use that secret when calling lot_games_admin_approve_multiplayer_unlock from SQL or REST.

create table if not exists public.lot_games_entitlements (
  install_id text primary key,
  multiplayer_unlocked boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.lot_games_entitlements enable row level security;

create table if not exists public.lot_games_unlock_requests (
  id uuid primary key default gen_random_uuid(),
  install_id text not null,
  display_name text,
  amount numeric(12, 2) not null,
  currency text not null default 'NGN',
  payer_note text,
  receipt_base64 text not null,
  receipt_mime text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists lot_games_unlock_requests_install_status_idx
  on public.lot_games_unlock_requests (install_id, status);

alter table public.lot_games_unlock_requests enable row level security;

create table if not exists public.lot_games_internal_config (
  key text primary key,
  value text not null
);

alter table public.lot_games_internal_config enable row level security;

insert into public.lot_games_internal_config (key, value)
values ('multiplayer_admin_secret', encode(gen_random_bytes(32), 'hex'))
on conflict (key) do nothing;

create or replace function public.lot_games_get_multiplayer_entitlement(_install_id text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  u boolean := false;
  p boolean := false;
begin
  if _install_id is null or char_length(trim(_install_id)) < 4 then
    return jsonb_build_object('unlocked', false, 'pending_review', false);
  end if;

  select coalesce(e.multiplayer_unlocked, false)
  into u
  from public.lot_games_entitlements e
  where e.install_id = _install_id;

  if not found then
    u := false;
  end if;

  select exists (
    select 1
    from public.lot_games_unlock_requests r
    where r.install_id = _install_id
      and r.status = 'pending'
  )
  into p;

  return jsonb_build_object('unlocked', u, 'pending_review', p);
end;
$$;

grant execute on function public.lot_games_get_multiplayer_entitlement(text) to anon, authenticated;

create or replace function public.lot_games_submit_multiplayer_unlock_proof(
  _install_id text,
  _display_name text,
  _amount numeric,
  _payer_note text,
  _receipt_base64 text,
  _receipt_mime text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
  amt numeric(12, 2);
  mime text;
  b64 text;
  max_len int := 3500000;
begin
  if _install_id is null or char_length(trim(_install_id)) < 4 then
    raise exception 'invalid install';
  end if;

  if exists (
    select 1
    from public.lot_games_entitlements e
    where e.install_id = _install_id
      and e.multiplayer_unlocked = true
  ) then
    return jsonb_build_object('ok', true, 'already_unlocked', true);
  end if;

  if exists (
    select 1
    from public.lot_games_unlock_requests r
    where r.install_id = _install_id
      and r.status = 'pending'
  ) then
    return jsonb_build_object('ok', false, 'error', 'pending_review');
  end if;

  amt := round(coalesce(_amount, 0)::numeric, 2);
  if amt <= 0 then
    raise exception 'invalid amount';
  end if;

  b64 := trim(coalesce(_receipt_base64, ''));
  if char_length(b64) < 80 or char_length(b64) > max_len then
    raise exception 'invalid receipt';
  end if;

  mime := lower(left(trim(coalesce(_receipt_mime, '')), 64));
  if mime not in (
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/jpg',
    'application/pdf'
  ) then
    raise exception 'invalid mime';
  end if;

  insert into public.lot_games_unlock_requests (
    install_id,
    display_name,
    amount,
    currency,
    payer_note,
    receipt_base64,
    receipt_mime,
    status
  )
  values (
    left(trim(_install_id), 128),
    left(trim(coalesce(_display_name, '')), 64),
    amt,
    'NGN',
    left(trim(coalesce(_payer_note, '')), 500),
    b64,
    mime,
    'pending'
  )
  returning id into new_id;

  return jsonb_build_object('ok', true, 'request_id', new_id);
end;
$$;

grant execute on function public.lot_games_submit_multiplayer_unlock_proof(text, text, numeric, text, text, text) to anon, authenticated;

create or replace function public.lot_games_admin_approve_multiplayer_unlock(_request_id uuid, _secret text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sk text;
  r public.lot_games_unlock_requests%rowtype;
begin
  select c.value
  into sk
  from public.lot_games_internal_config c
  where c.key = 'multiplayer_admin_secret';

  if sk is null or trim(coalesce(_secret, '')) = '' or sk <> _secret then
    raise exception 'unauthorized';
  end if;

  select *
  into r
  from public.lot_games_unlock_requests
  where id = _request_id
    and status = 'pending';

  if r.id is null then
    return jsonb_build_object('ok', false, 'reason', 'not_found_or_not_pending');
  end if;

  update public.lot_games_unlock_requests
  set
    status = 'approved',
    reviewed_at = now()
  where id = _request_id;

  insert into public.lot_games_entitlements (install_id, multiplayer_unlocked, updated_at)
  values (r.install_id, true, now())
  on conflict (install_id) do update set
    multiplayer_unlocked = excluded.multiplayer_unlocked,
    updated_at = excluded.updated_at;

  return jsonb_build_object('ok', true, 'install_id', r.install_id);
end;
$$;

grant execute on function public.lot_games_admin_approve_multiplayer_unlock(uuid, text) to anon, authenticated;

create or replace function public.lot_games_admin_reject_multiplayer_unlock(_request_id uuid, _secret text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sk text;
  n int;
begin
  select c.value
  into sk
  from public.lot_games_internal_config c
  where c.key = 'multiplayer_admin_secret';

  if sk is null or trim(coalesce(_secret, '')) = '' or sk <> _secret then
    raise exception 'unauthorized';
  end if;

  update public.lot_games_unlock_requests
  set
    status = 'rejected',
    reviewed_at = now()
  where id = _request_id
    and status = 'pending';

  get diagnostics n = row_count;
  return jsonb_build_object('ok', n > 0);
end;
$$;

grant execute on function public.lot_games_admin_reject_multiplayer_unlock(uuid, text) to anon, authenticated;
