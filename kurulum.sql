create table admins (user_id uuid primary key references auth.users on delete cascade);
alter table admins enable row level security;
create function is_admin() returns boolean language sql security definer set search_path = public
as $$ select exists(select 1 from admins where user_id = auth.uid()) $$;

create table products (name text not null, category text, price numeric not null default 0, old_price numeric, stock int default 0, specs text, image text);
create table services (title text not null, description text, icon text);
create table posts (title text not null, category text, excerpt text, content text, author text, image text);
create table brands (name text not null, url text, logo text);
create table faqs (question text not null, answer text);

do $$ declare t text; begin
  foreach t in array array['products','services','posts','brands','faqs'] loop
    execute format('alter table %I add id bigint generated always as identity primary key, add created_at timestamptz default now()', t);
    execute format('alter table %I enable row level security', t);
    execute format('create policy oku on %I for select using (true)', t);
    execute format('create policy yonet on %I for all using (is_admin()) with check (is_admin())', t);
    execute format('grant select on %I to anon, authenticated', t);
    execute format('grant insert, update, delete on %I to authenticated', t);
  end loop;
end $$;

insert into storage.buckets (id, name, public) values ('images','images',true);
create policy gorsel_yonet on storage.objects for all
using (bucket_id = 'images' and public.is_admin()) with check (bucket_id = 'images' and public.is_admin());
