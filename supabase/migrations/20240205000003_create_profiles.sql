-- Create Profiles Table to extend auth.users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  role text check (role in ('hq_admin', 'site_manager', 'safety_manager', 'worker')) default 'worker',
  preferred_lang text default 'en',
  full_name text,
  avatar_url text,
  current_site_id uuid, -- Can link to a site
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(full_name) >= 3)
);

-- Enable RLS
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Sites Table (Verification/Creation)
create table if not exists public.sites (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text,
  created_at timestamp with time zone default now()
);

-- RLS for Sites
alter table public.sites enable row level security;
create policy "Sites are viewable by everyone" on public.sites for select using (true);
