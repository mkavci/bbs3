create table if not exists admins(user_id uuid primary key references auth.users on delete cascade);
alter table admins enable row level security;
create or replace function is_admin() returns boolean language sql security definer set search_path=public as $$select exists(select 1 from admins where user_id=auth.uid())$$;
create table site_settings(id int primary key default 1, data jsonb not null default '{}');
create table home_sections(id bigint generated always as identity primary key, sort int default 99, active boolean default true, type text default 'text', title text, subtitle text, body text, image text, cta_text text, cta_url text, btn_style text, items jsonb default '[]');
create table menus(id bigint generated always as identity primary key, sort int default 99, active boolean default true, location text default 'header', label text, url text);
create table pages(id bigint generated always as identity primary key, sort int default 99, active boolean default true, slug text unique, title text, seo text, content text);
create table services(id bigint generated always as identity primary key, sort int default 99, active boolean default true, title text, icon text, image text, features text, price text, duration text, btn_text text, btn_url text);
create table products(id bigint generated always as identity primary key, sort int default 99, active boolean default true, title text, category text, badge text, image text, price text, description text, btn_text text, btn_url text);
create table posts(id bigint generated always as identity primary key, sort int default 99, active boolean default true, title text, category text, read_time text, date date default current_date, image text, summary text, content text);
create table appointments(id bigint generated always as identity primary key, created_at timestamptz default now(), name text not null check(length(name)<100), phone text not null check(length(phone)<30), plate text check(length(plate)<20), message text check(length(message)<1000), status text not null default 'Bekliyor' check(status in('Bekliyor','Onaylandı','Tamamlandı')));
do $$ declare t text; begin
 foreach t in array array['site_settings','home_sections','menus','pages','services','products','posts','appointments'] loop
  execute format('alter table %I enable row level security',t);
  execute format('create policy admin_all on %I for all to authenticated using(is_admin()) with check(is_admin())',t);
  if t not in('appointments','site_settings') then execute format('create policy public_read on %I for select using(active)',t); end if;
 end loop; end $$;
create policy public_read on site_settings for select using(true);
create policy public_insert on appointments for insert to anon,authenticated with check(status='Bekliyor');
insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy media_admin on storage.objects for all to authenticated using(bucket_id='media' and is_admin()) with check(bucket_id='media' and is_admin());
