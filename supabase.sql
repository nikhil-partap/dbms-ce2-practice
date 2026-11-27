-- Run once in the Supabase SQL editor. One row per user holds that user's progress.
create table if not exists public.dbms_progress (
  username   text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.dbms_progress enable row level security;

grant select, insert, update on public.dbms_progress to anon;

-- The site may read progress, and may create or update only the two known users. No deletes.
create policy "read progress" on public.dbms_progress
  for select to anon using (true);
create policy "create known users" on public.dbms_progress
  for insert to anon with check (username in ('Nikhil', 'Divya'));
create policy "update known users" on public.dbms_progress
  for update to anon using (username in ('Nikhil', 'Divya')) with check (username in ('Nikhil', 'Divya'));
