-- Rexie Books website: signup list and anonymous mailbag comments.
--
-- Run once in the client's Supabase project (SQL Editor, or `supabase db push`).
-- Visitors can ADD rows to both tables through the website. Nobody can read,
-- change or delete rows through the website; the client reads them in the
-- Supabase dashboard (Table Editor).

-- People who signed up for updates.
create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  first_name text not null check (char_length(btrim(first_name)) between 1 and 60),
  email text not null check (
    char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  created_at timestamptz not null default now()
);

-- One row per address, whatever its capitalisation.
create unique index if not exists subscribers_email_key on public.subscribers (lower(email));

-- Anonymous comments from the mailbag. No name, email or other identifying data is stored.
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;
alter table public.comments enable row level security;

-- Website visitors may insert, and nothing else (no select/update/delete policy exists).
drop policy if exists "Visitors can sign up" on public.subscribers;
create policy "Visitors can sign up" on public.subscribers
  for insert to anon, authenticated with check (true);

drop policy if exists "Visitors can leave a comment" on public.comments;
create policy "Visitors can leave a comment" on public.comments
  for insert to anon, authenticated with check (true);

grant insert on public.subscribers to anon, authenticated;
grant insert on public.comments to anon, authenticated;
