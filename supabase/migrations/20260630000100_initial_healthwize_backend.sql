create extension if not exists pgcrypto;

create type public.goal_intent as enum ('prevent', 'manage', 'learn');
create type public.goal_intensity as enum ('light', 'steady', 'deep');
create type public.research_status as enum ('queued', 'running', 'complete', 'failed');
create type public.recommendation_category as enum ('Food', 'Vitamin', 'Amino acid', 'Habit');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'HealthWize Member',
  email text,
  provider text not null default 'Email',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bio_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  age text not null default '',
  sex text not null default '',
  height text not null default '',
  weight text not null default '',
  blood_type text not null default '',
  allergies text not null default '',
  medications text not null default '',
  family_history text not null default '',
  diabetes boolean not null default false,
  high_blood_pressure boolean not null default false,
  high_cholesterol boolean not null default false,
  asthma boolean not null default false,
  kidney_disease boolean not null default false,
  heart_disease boolean not null default false,
  other_conditions text not null default '',
  lifestyle_notes text not null default '',
  natural_language_bio text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

create table public.health_tabs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null,
  issue text not null,
  intent public.goal_intent not null default 'manage',
  intensity public.goal_intensity not null default 'steady',
  is_preset boolean not null default false,
  preset_key text,
  research_sources text[] not null default '{}',
  evidence_filters text[] not null default '{}',
  selected boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.research_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  health_tab_id uuid references public.health_tabs(id) on delete cascade,
  query text not null,
  status public.research_status not null default 'queued',
  source_counts jsonb not null default '{}'::jsonb,
  total_sources integer not null default 0,
  retrieved_at timestamptz,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.citations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  research_run_id uuid not null references public.research_runs(id) on delete cascade,
  title text not null,
  url text,
  source text not null,
  source_type text not null default 'scholarly',
  published_at text,
  doi text,
  pmid text,
  pmcid text,
  abstract text,
  quality_score numeric not null default 0,
  created_at timestamptz not null default now()
);

create table public.recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  health_tab_id uuid references public.health_tabs(id) on delete cascade,
  research_run_id uuid references public.research_runs(id) on delete set null,
  title text not null,
  category public.recommendation_category not null default 'Habit',
  summary text not null,
  amount text not null default '',
  best_form text not null default '',
  evidence_level text not null default 'education',
  confidence integer not null default 0 check (confidence between 0 and 100),
  source_count integer not null default 0,
  risks text[] not null default '{}',
  benefits text[] not null default '{}',
  avoid_if text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.saved_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, recommendation_id)
);

create index health_tabs_user_idx on public.health_tabs(user_id);
create index research_runs_user_idx on public.research_runs(user_id);
create index research_runs_tab_idx on public.research_runs(health_tab_id);
create index citations_run_idx on public.citations(research_run_id);
create index recommendations_tab_idx on public.recommendations(health_tab_id);
create index saved_items_user_idx on public.saved_items(user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

create trigger bio_profiles_updated_at before update on public.bio_profiles
for each row execute function public.set_updated_at();

create trigger health_tabs_updated_at before update on public.health_tabs
for each row execute function public.set_updated_at();

create trigger research_runs_updated_at before update on public.research_runs
for each row execute function public.set_updated_at();

create trigger recommendations_updated_at before update on public.recommendations
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, email, provider)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.raw_user_meta_data ->> 'name', 'HealthWize Member'),
    new.email,
    coalesce(new.raw_app_meta_data ->> 'provider', 'Email')
  )
  on conflict (id) do nothing;

  insert into public.bio_profiles (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.bio_profiles enable row level security;
alter table public.health_tabs enable row level security;
alter table public.research_runs enable row level security;
alter table public.citations enable row level security;
alter table public.recommendations enable row level security;
alter table public.saved_items enable row level security;

create policy "Users can read own profile" on public.profiles
for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users can manage own bio" on public.bio_profiles
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own tabs" on public.health_tabs
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can read own research runs" on public.research_runs
for select using (auth.uid() = user_id);

create policy "Users can create own research runs" on public.research_runs
for insert with check (auth.uid() = user_id);

create policy "Users can update own research runs" on public.research_runs
for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can read own citations" on public.citations
for select using (auth.uid() = user_id);

create policy "Users can create own citations" on public.citations
for insert with check (auth.uid() = user_id);

create policy "Users can manage own recommendations" on public.recommendations
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own saved items" on public.saved_items
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
