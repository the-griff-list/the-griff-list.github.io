-- Automatic Show Promotion — V1
-- Additive migration. Does not alter existing tables or policies.
begin;

create table if not exists public.grifflist_shows (
  id uuid primary key default gen_random_uuid(),
  venue_name text not null check (char_length(trim(venue_name)) between 1 and 120),
  event_date date not null,
  start_time time,
  city text not null default 'Charlottetown, PEI' check (char_length(city) <= 120),
  event_title text not null default 'Live Music with Griffen Arsenault' check (char_length(event_title) between 1 and 140),
  details text not null default '' check (char_length(details) <= 1000),
  admission text not null default '' check (char_length(admission) <= 160),
  status text not null default 'draft' check (status in ('draft','published','cancelled')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists grifflist_shows_public_date_idx
  on public.grifflist_shows (event_date asc)
  where status = 'published';

alter table public.grifflist_shows enable row level security;

drop policy if exists "Public can view published Griff List shows" on public.grifflist_shows;
create policy "Public can view published Griff List shows"
  on public.grifflist_shows for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Griff List admin manages shows" on public.grifflist_shows;
create policy "Griff List admin manages shows"
  on public.grifflist_shows for all to authenticated
  using (auth.uid() = '7c4c9232-2c28-47f3-a00a-a371ed23cef5'::uuid)
  with check (auth.uid() = '7c4c9232-2c28-47f3-a00a-a371ed23cef5'::uuid);

grant select on public.grifflist_shows to anon, authenticated;
grant insert, update, delete on public.grifflist_shows to authenticated;

-- Seed the user's next confirmed performance. The NOT EXISTS guard makes this safe
-- to re-run without creating duplicate event rows.
insert into public.grifflist_shows
  (venue_name, event_date, start_time, city, event_title, details, admission, status)
select
  'Hunter''s Ale House',
  date '2026-12-17',
  time '22:00',
  'Charlottetown, PEI',
  'Live Music with Griffen Arsenault',
  'Live music with Griffen Arsenault. Come out for a night of rock favourites and song requests.',
  '',
  'published'
where not exists (
  select 1 from public.grifflist_shows
  where lower(venue_name) = lower('Hunter''s Ale House')
    and event_date = date '2026-12-17'
    and start_time = time '22:00'
);

commit;
