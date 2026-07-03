create type public.daily_health_source_type as enum ('bio', 'plan', 'article', 'default');

create table public.daily_health_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null default '',
  target_amount numeric not null default 1,
  target_unit text not null default 'task',
  completed_amount numeric not null default 0,
  is_completed boolean not null default false,
  source_type public.daily_health_source_type not null default 'default',
  source_reference_id text,
  date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, date, title, source_type, source_reference_id)
);

create table public.daily_health_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  completed_items integer not null default 0 check (completed_items >= 0),
  total_items integer not null default 0 check (total_items >= 0),
  completion_percentage integer not null default 0 check (completion_percentage between 0 and 100),
  is_successful boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, date)
);

create table public.user_health_streaks (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_successful_date date,
  total_successful_days integer not null default 0 check (total_successful_days >= 0),
  successful_dates date[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index daily_health_items_user_date_idx on public.daily_health_items(user_id, date);
create index daily_health_checkins_user_date_idx on public.daily_health_checkins(user_id, date);

create trigger daily_health_items_updated_at before update on public.daily_health_items
for each row execute function public.set_updated_at();

create trigger daily_health_checkins_updated_at before update on public.daily_health_checkins
for each row execute function public.set_updated_at();

create trigger user_health_streaks_updated_at before update on public.user_health_streaks
for each row execute function public.set_updated_at();

alter table public.daily_health_items enable row level security;
alter table public.daily_health_checkins enable row level security;
alter table public.user_health_streaks enable row level security;

create policy "Users can manage own daily health items" on public.daily_health_items
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own daily health checkins" on public.daily_health_checkins
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own health streak" on public.user_health_streaks
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
