
-- =====================================
-- SLOVODZVIN DATABASE
-- =====================================

create extension if not exists pgcrypto;

-- Профілі користувачів
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'teacher'
    check (role in ('teacher', 'admin')),
  created_at timestamptz default now()
);

-- Перевірка адміністратора
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
    and role = 'admin'
  );
$$;

-- Автоматичне створення профілю
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Статті та новини
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  excerpt text default '',
  content text default '',
  cover_url text default '',
  status text not null default 'draft'
    check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Навчальні матеріали
create table public.materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  category text default '',
  file_name text not null,
  file_path text not null,
  file_type text not null,
  created_at timestamptz default now()
);

-- Інтерактивні тести
create table public.tests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  questions jsonb not null default '[]'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Фотогалерея
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  image_path text not null,
  created_at timestamptz default now()
);

-- Сторінки сайту
create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  content text default '',
  updated_at timestamptz default now()
);

-- =====================================
-- ROW LEVEL SECURITY
-- =====================================

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.materials enable row level security;
alter table public.tests enable row level security;
alter table public.gallery enable row level security;
alter table public.pages enable row level security;

-- Профілі: користувач бачить свій профіль
create policy "Read own profile"
on public.profiles for select
to authenticated
using (id = (select auth.uid()) or public.is_admin());

-- Адміністратор керує профілями
create policy "Admin manages profiles"
on public.profiles for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Статті: усі читають опубліковані
create policy "Read published posts"
on public.posts for select
to anon, authenticated
using (status = 'published' or public.is_admin());

create policy "Admin manages posts"
on public.posts for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Матеріали
create policy "Read materials"
on public.materials for select
to anon, authenticated
using (true);

create policy "Admin manages materials"
on public.materials for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Тести
create policy "Read published tests"
on public.tests for select
to anon, authenticated
using (status = 'published' or public.is_admin());

create policy "Admin manages tests"
on public.tests for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Галерея
create policy "Read gallery"
on public.gallery for select
to anon, authenticated
using (true);

create policy "Admin manages gallery"
on public.gallery for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Сторінки
create policy "Read pages"
on public.pages for select
to anon, authenticated
using (true);

create policy "Admin manages pages"
on public.pages for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
