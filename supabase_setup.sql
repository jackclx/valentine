-- Run this in Supabase SQL Editor
create table if not exists valentines (
  slug text primary key,
  opening_message text not null,
  final_message text not null,
  photos jsonb not null,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security and allow public read/insert
alter table valentines enable row level security;

create policy "public read" on valentines
  for select
  using (true);

create policy "public insert" on valentines
  for insert
  with check (true);
