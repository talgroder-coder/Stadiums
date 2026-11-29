-- Suggestion box. Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Safe to run again.
-- Players can only ADD suggestions. Nobody can read them with the public key,
-- except through get_suggestions() with the private admin code.

create table if not exists public.suggestions (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  player_id   uuid,
  name        text check (name is null or char_length(name) <= 20),
  message     text not null check (char_length(btrim(message)) between 2 and 1000),
  stage       smallint check (stage between 1 and 5),
  lang        text check (lang is null or char_length(lang) <= 5),
  countries   text check (countries is null or char_length(countries) <= 10),
  fan_club    text check (fan_club is null or char_length(fan_club) <= 30)
);

alter table public.suggestions enable row level security;

drop policy if exists "anyone can add a suggestion" on public.suggestions;
create policy "anyone can add a suggestion" on public.suggestions
  for insert to anon, authenticated
  with check (created_at > now() - interval '5 minutes');

grant insert on public.suggestions to anon, authenticated;
revoke select, update, delete on public.suggestions from anon, authenticated;

-- Read suggestions with the private admin code (only its SHA-256 hash is stored here).
create or replace function public.get_suggestions(code text, since timestamptz default '-infinity')
returns setof public.suggestions
language sql
security definer
set search_path = public
as $$
  select * from public.suggestions
  where encode(sha256(convert_to(code, 'UTF8')), 'hex') = '6f4333ed5e5d6202a75ae31c0b6b20ff4c71a9a19b9a55225663ca571aaf82db'
    and created_at >= since
  order by created_at desc
  limit 500;
$$;

revoke all on function public.get_suggestions(text, timestamptz) from public;
grant execute on function public.get_suggestions(text, timestamptz) to anon, authenticated;
