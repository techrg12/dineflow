-- Dineflow ka database. Supabase dashboard > SQL Editor mein ye poori file paste karke Run dabao.
-- Dobara chalane par bhi koi data delete nahi hota.

-- 1. Menu aur settings: key = 'menu' ya 'settings', data = wahi JSON jo lib/data/ mein hai
create table if not exists site_content (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Table bookings
create table if not exists reservations (
  id bigint generated always as identity primary key,
  ref text not null unique,
  name text not null,
  email text not null,
  phone text not null,
  guests int not null check (guests > 0),
  date date not null,
  time text not null,
  occasion text not null default '',
  notes text not null default '',
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);
create index if not exists reservations_date on reservations (date, time);

-- 3. Contact form ke messages
create table if not exists messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Kisne kitni baar koshish ki (login aur forms ki limit ke liye)
create table if not exists rate_limits (
  key text primary key,
  count int not null,
  reset_at timestamptz not null
);

-- Table book karo. Jagah na ho to false.
-- Lock isliye: do log ek saath aakhri table book karein to sirf ek ko mile.
create or replace function book_table(
  p_ref text, p_name text, p_email text, p_phone text, p_guests int,
  p_date date, p_time text, p_occasion text, p_notes text, p_limit int
) returns boolean language plpgsql set search_path = public as $$
declare
  booked int;
begin
  perform pg_advisory_xact_lock(hashtext(p_date::text || p_time));

  select coalesce(sum(guests), 0) into booked
  from reservations
  where date = p_date and time = p_time and status = 'confirmed';

  if booked + p_guests > p_limit then
    return false;
  end if;

  insert into reservations (ref, name, email, phone, guests, date, time, occasion, notes)
  values (p_ref, p_name, p_email, p_phone, p_guests, p_date, p_time, p_occasion, p_notes);
  return true;
end;
$$;

-- Ek koshish gino. Limit ke andar ho to true, limit paar ho to false.
create or replace function count_attempt(p_key text, p_max int, p_minutes int)
returns boolean language plpgsql set search_path = public as $$
declare
  total int;
begin
  delete from rate_limits where reset_at < now(); -- purani ginti saaf

  insert into rate_limits as r (key, count, reset_at)
  values (p_key, 1, now() + make_interval(mins => p_minutes))
  on conflict (key) do update set count = r.count + 1
  returning count into total;

  return total <= p_max;
end;
$$;

-- Security: tables sirf hamare server ki secret key se khulein, browser se kabhi nahi
alter table site_content enable row level security;
alter table reservations enable row level security;
alter table messages enable row level security;
alter table rate_limits enable row level security;

revoke all on site_content, reservations, messages, rate_limits from anon, authenticated;
grant select, insert, update, delete on site_content, reservations, messages, rate_limits to service_role;

revoke execute on function book_table(text, text, text, text, int, date, text, text, text, int) from public, anon, authenticated;
revoke execute on function count_attempt(text, int, int) from public, anon, authenticated;
grant execute on function book_table(text, text, text, text, int, date, text, text, text, int) to service_role;
grant execute on function count_attempt(text, int, int) to service_role;

-- Dishes ki photos ka folder. Photo sab dekh sakte hain, upload sirf admin panel karta hai.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('dishes', 'dishes', true, 4194304, array['image/jpeg'])
on conflict (id) do nothing;
