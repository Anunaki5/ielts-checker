-- ─────────────────────────────────────────────────────────────────────────────
-- IELTSAce Database Schema
-- Run this in Supabase SQL Editor to set up the database
-- ─────────────────────────────────────────────────────────────────────────────

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Profiles ─────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  target_band numeric(3,1) default 7.0,
  essays_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Essays ────────────────────────────────────────────────────────────────────
create table if not exists public.essays (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null default 'Untitled Essay',
  task_type text not null check (task_type in ('task1', 'task2')),
  prompt text default '',
  content text not null,
  word_count integer default 0,
  status text not null default 'draft' check (status in ('draft', 'submitted', 'analyzed')),
  band_score numeric(3,1),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.essays enable row level security;

create policy "Users can manage own essays"
  on public.essays for all
  using (auth.uid() = user_id);

create index idx_essays_user_id on public.essays(user_id);
create index idx_essays_created_at on public.essays(created_at desc);

-- ── Essay Feedback ────────────────────────────────────────────────────────────
create table if not exists public.essay_feedback (
  id uuid default uuid_generate_v4() primary key,
  essay_id uuid references public.essays(id) on delete cascade not null unique,
  task_achievement numeric(3,1) not null,
  coherence_cohesion numeric(3,1) not null,
  lexical_resource numeric(3,1) not null,
  grammatical_range numeric(3,1) not null,
  overall_band numeric(3,1) not null,
  ta_feedback text default '',
  cc_feedback text default '',
  lr_feedback text default '',
  gr_feedback text default '',
  grammar_errors jsonb default '[]'::jsonb,
  vocabulary_analysis jsonb default '{}'::jsonb,
  readability_data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table public.essay_feedback enable row level security;

create policy "Users can view feedback for own essays"
  on public.essay_feedback for select
  using (
    exists (
      select 1 from public.essays
      where essays.id = essay_feedback.essay_id
      and essays.user_id = auth.uid()
    )
  );

create policy "Users can insert feedback for own essays"
  on public.essay_feedback for insert
  with check (
    exists (
      select 1 from public.essays
      where essays.id = essay_id
      and essays.user_id = auth.uid()
    )
  );

create index idx_feedback_essay_id on public.essay_feedback(essay_id);

-- ── Blog Posts ────────────────────────────────────────────────────────────────
create table if not exists public.blog_posts (
  id uuid default uuid_generate_v4() primary key,
  slug text unique not null,
  title text not null,
  excerpt text default '',
  content text default '',
  category text default 'tips',
  tags text[] default '{}',
  author text default 'IELTSAce Team',
  cover_image text,
  published boolean default false,
  views integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Blog posts are publicly readable
alter table public.blog_posts enable row level security;

create policy "Blog posts are publicly readable"
  on public.blog_posts for select
  using (published = true);

-- ── Newsletter Subscribers ─────────────────────────────────────────────────────
create table if not exists public.newsletter_subscribers (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  subscribed_at timestamptz default now()
);

alter table public.newsletter_subscribers enable row level security;

create policy "Anyone can subscribe"
  on public.newsletter_subscribers for insert
  with check (true);

-- ── Updated_at trigger ────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_essays_updated_at
  before update on public.essays
  for each row execute procedure public.set_updated_at();

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- ── Sample data for testing ───────────────────────────────────────────────────
-- (Optional) Insert a test admin user's blog posts
-- You can uncomment and run these after creating your admin account

/*
insert into public.blog_posts (slug, title, excerpt, content, category, tags, author, published)
values (
  'welcome-to-ieltsace',
  'Welcome to IELTSAce — Your Free IELTS Writing Checker',
  'Discover how IELTSAce can help you achieve your target IELTS band score.',
  'Welcome to IELTSAce...',
  'tips',
  array['IELTS', 'Writing', 'Free Tool'],
  'IELTSAce Team',
  true
);
*/
