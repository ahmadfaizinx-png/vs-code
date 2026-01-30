-- Supabase schema for Web Karya KIR (posts + profiles)

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  is_member boolean default false,
  contact text,
  instagram text,
  created_at timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references profiles(id) on delete set null,
  title text,
  content text,
  category text,
  media_url text,
  likes int default 0,
  comments jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);
