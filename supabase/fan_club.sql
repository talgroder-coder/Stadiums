-- Adds the player's club to leaderboard scores (shown in the full-time top 5).
-- Paste into Supabase → SQL Editor → New query → Run. Safe to run more than once.
alter table public.scores add column if not exists fan_club text check (fan_club is null or char_length(fan_club) <= 30);
