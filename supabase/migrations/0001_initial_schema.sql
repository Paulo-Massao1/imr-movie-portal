-- Author: Paulo Massao
-- Date: November 27, 2026
-- This migration creates the database required by the IMR Movie Portal.
-- Its input is the validated title, actor list, and release year for each movie.
-- It processes database access through row-level security policies.
-- Its output is a public movie database that supports the required CRUD operations.

create table public.movies (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  actors text[] not null check (cardinality(actors) > 0),
  release_year integer not null check (release_year between 1888 and 2100)
);

alter table public.movies enable row level security;

create policy "Anyone can view movies"
on public.movies for select
to anon
using (true);

create policy "Anyone can add movies"
on public.movies for insert
to anon
with check (true);

create policy "Anyone can edit movies"
on public.movies for update
to anon
using (true)
with check (true);

create policy "Anyone can delete movies"
on public.movies for delete
to anon
using (true);

grant select, insert, update, delete on public.movies to anon;
