-- Sparkly Space customer service reviews.
-- Public submissions are always pending; only the server-side admin can publish them.

create table if not exists public.service_reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 100),
  customer_email text,
  service_type text not null check (char_length(trim(service_type)) between 2 and 120),
  service_date date,
  overall_rating smallint not null check (overall_rating between 1 and 5),
  cleaning_quality_rating smallint check (cleaning_quality_rating between 1 and 5),
  punctuality_rating smallint check (punctuality_rating between 1 and 5),
  professionalism_rating smallint check (professionalism_rating between 1 and 5),
  would_recommend boolean not null default true,
  review_text text not null check (char_length(trim(review_text)) between 10 and 2000),
  permission_to_publish boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'published', 'hidden')),
  source text not null default 'website' check (source in ('website', 'whatsapp', 'email')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_reviews_status_created_idx
  on public.service_reviews (status, created_at desc);
create index if not exists service_reviews_rating_idx
  on public.service_reviews (overall_rating);

alter table public.service_reviews enable row level security;

grant insert, select on public.service_reviews to anon, authenticated;
grant all on public.service_reviews to service_role;

drop policy if exists "Anyone can submit a pending service review" on public.service_reviews;
create policy "Anyone can submit a pending service review"
  on public.service_reviews for insert to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Public can read published service reviews" on public.service_reviews;
create policy "Public can read published service reviews"
  on public.service_reviews for select to anon, authenticated
  using (status = 'published' and permission_to_publish = true);

drop policy if exists "Service role manages all service reviews" on public.service_reviews;
create policy "Service role manages all service reviews"
  on public.service_reviews for all to service_role
  using (true) with check (true);

create or replace function public.set_service_reviews_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists service_reviews_updated_at on public.service_reviews;
create trigger service_reviews_updated_at
  before update on public.service_reviews
  for each row execute function public.set_service_reviews_updated_at();
