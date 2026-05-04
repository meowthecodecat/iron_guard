import { createClient } from '@supabase/supabase-js'

/*
-- Run this in Supabase SQL editor:
create table sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  day_key text not null,         -- 'monday', 'tuesday', etc.
  completed_exercises text[],    -- array of exercise names checked off
  completed_at timestamptz default now(),
  week_start date not null       -- monday of the current week
);

create table exercise_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  exercise_name text not null,
  sets_done int,
  notes text,
  logged_at timestamptz default now()
);

-- RPG layer (voir prompt IRON GUARD RPG)
create table player_profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users unique,
  username text default 'FIGHTER',
  total_xp int default 0,
  current_level int default 1,
  current_streak int default 0,
  longest_streak int default 0,
  last_session_date date,
  created_at timestamptz default now()
);

create table player_achievements (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  achievement_key text not null,
  unlocked_at timestamptz default now(),
  unique(user_id, achievement_key)
);

create table boss_fights (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users,
  boss_key text not null,
  week_start date not null,
  sessions_completed int not null,
  result text check (result in ('victory', 'defeat')),
  fought_at timestamptz default now()
);

-- --- RLS (obligatoire si tu vois des 403 sur /rest/v1/...) ---
-- alter table player_profiles enable row level security;
-- create policy "player_profiles_select" on player_profiles for select using (auth.uid() = user_id);
-- create policy "player_profiles_insert" on player_profiles for insert with check (auth.uid() = user_id);
-- create policy "player_profiles_update" on player_profiles for update using (auth.uid() = user_id);

-- alter table player_achievements enable row level security;
-- create policy "pa_select" on player_achievements for select using (auth.uid() = user_id);
-- create policy "pa_insert" on player_achievements for insert with check (auth.uid() = user_id);

-- alter table boss_fights enable row level security;
-- create policy "bf_select" on boss_fights for select using (auth.uid() = user_id);
-- create policy "bf_insert" on boss_fights for insert with check (auth.uid() = user_id);

-- alter table sessions enable row level security;
-- create policy "sessions_select" on sessions for select using (auth.uid() = user_id);
-- create policy "sessions_insert" on sessions for insert with check (auth.uid() = user_id);
-- create policy "sessions_update" on sessions for update using (auth.uid() = user_id);
*/

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

/** Un seul client par onglet (évite plusieurs GoTrueClient après HMR / imports dupliqués). */
const g = globalThis
const singletonKey = '__IRON_GUARD_SUPABASE_CLIENT__'

export const supabase =
  g[singletonKey] ??
  (g[singletonKey] = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }))
