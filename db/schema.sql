-- The whole database. Run once in Neon's SQL editor when setting up a new project.

-- Lets the overlap rule below compare text (category) and time ranges together
create extension if not exists btree_gist;

create table if not exists bookings (
  id         bigint generated always as identity primary key,
  category   text not null,
  service    text not null,
  starts_at  timestamptz not null,
  ends_at    timestamptz not null,
  name       text not null,
  email      text not null,
  phone      text not null,
  status     text not null default 'pending'
             check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  -- One booking at a time per category; cancelled ones free their slot (error 23P01 when broken)
  constraint no_overlap exclude using gist
    (category with =, tstzrange(starts_at, ends_at) with &&)
    where (status <> 'cancelled')
);
