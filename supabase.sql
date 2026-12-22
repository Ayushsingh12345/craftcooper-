create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  price numeric not null check (price >= 0),
  image_url text,
  created_at timestamptz not null default now()
);
create table public.enquiries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 80),
  phone text not null check (char_length(phone) <= 15),
  message text not null check (char_length(message) <= 500),
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
alter table public.enquiries enable row level security;
grant select on public.products to anon;
grant insert on public.enquiries to anon;
create policy "anyone can view products" on public.products for select to anon using (true);
create policy "anyone can send enquiry" on public.enquiries for insert to anon with check (true);
