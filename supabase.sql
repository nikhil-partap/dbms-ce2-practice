-- Progress storage behind one shared PIN. The site never touches the tables directly: it calls
-- progress_open / progress_put, which check the PIN on the server. Profiles are rows of dbms_progress, added by hand.
-- The first PIN ever sent becomes the PIN. To reset it:  update public.dbms_gate set pin_hash = null, fails = 0, locked_until = null;

create table if not exists public.dbms_progress (
  username   text primary key,
  data       jsonb not null default '{"q":{},"days":{}}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.dbms_gate (
  id int primary key default 1 check (id = 1),
  pin_hash text, fails int not null default 0, locked_until timestamptz
);
insert into public.dbms_gate (id) values (1) on conflict do nothing;
alter table public.dbms_progress enable row level security;
alter table public.dbms_gate enable row level security;

-- 'ok' or 'wrong'. 5 wrong tries lock the site for 10 minutes (a locked site also answers 'wrong').
create or replace function public.gate_check(p_pin text) returns text
language plpgsql security definer set search_path = public as $$
declare g public.dbms_gate%rowtype; h text;
begin
  select * into g from public.dbms_gate where id = 1 for update;
  if p_pin is null or length(p_pin) < 4 or length(p_pin) > 64 then return 'wrong'; end if;
  if g.locked_until is not null and g.locked_until > now() then return 'wrong'; end if;
  h := encode(sha256(convert_to('gate:' || p_pin, 'UTF8')), 'hex');
  if g.pin_hash is null then update public.dbms_gate set pin_hash = h, fails = 0, locked_until = null; return 'ok'; end if;
  if g.pin_hash = h then update public.dbms_gate set fails = 0, locked_until = null; return 'ok'; end if;
  update public.dbms_gate
    set fails = case when fails >= 4 then 0 else fails + 1 end,
        locked_until = case when fails >= 4 then now() + interval '10 minutes' else null end;
  return 'wrong';
end $$;

-- All profiles and their progress, as { name: progress }.
create or replace function public.progress_open(p_pin text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if public.gate_check(p_pin) <> 'ok' then return jsonb_build_object('status', 'wrong'); end if;
  return jsonb_build_object('status', 'ok', 'users', (select coalesce(jsonb_object_agg(username, data), '{}'::jsonb) from public.dbms_progress));
end $$;

create or replace function public.progress_put(p_pin text, p_user text, p_data jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if public.gate_check(p_pin) <> 'ok' then return jsonb_build_object('status', 'wrong'); end if;
  if pg_column_size(p_data) > 500000 then return jsonb_build_object('status', 'big'); end if;
  update public.dbms_progress set data = p_data, updated_at = now() where username = p_user;
  return jsonb_build_object('status', 'ok');
end $$;

revoke all on function public.gate_check(text), public.progress_open(text), public.progress_put(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.progress_open(text), public.progress_put(text, text, jsonb) to anon;

-- Run this last part only once the site code that uses the functions is live: it closes direct access to the table.
-- revoke all on public.dbms_progress, public.dbms_gate from anon, authenticated;
-- drop policy if exists "read progress" on public.dbms_progress;
-- drop policy if exists "create known users" on public.dbms_progress;
-- drop policy if exists "update known users" on public.dbms_progress;
