-- Road to the Stadium – shared leaderboard
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to run more than once.

create table if not exists public.scores (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  player_id   uuid not null,                       -- random id kept in the player's browser
  nickname    text not null check (char_length(btrim(nickname)) between 1 and 20),
  points      integer not null check (points between 0 and 5000),
  correct     integer not null check (correct between 0 and 5),
  rounds      integer not null default 5 check (rounds between 1 and 5),
  league      text not null default 'il' check (char_length(league) <= 10),
  -- a score can't be higher than the guesses allow (1,000 per right club, 150 per right country)
  check (correct <= rounds),
  check (points <= correct * 1000 + (rounds - correct) * 150)
);

create index if not exists scores_points_idx on public.scores (points desc, created_at asc);
create index if not exists scores_created_idx on public.scores (created_at desc);

-- Row level security: anyone can read the table and add a score,
-- nobody can change or delete scores through the public key.
alter table public.scores enable row level security;

drop policy if exists "read scores" on public.scores;
create policy "read scores" on public.scores
  for select to anon, authenticated using (true);

drop policy if exists "add score" on public.scores;
create policy "add score" on public.scores
  for insert to anon, authenticated
  with check (created_at > now() - interval '5 minutes' and created_at <= now() + interval '1 minute');

grant select, insert on public.scores to anon, authenticated;
