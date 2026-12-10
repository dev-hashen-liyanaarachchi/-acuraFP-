-- ============================================================================
-- acuraFP — Supabase Database & Storage Setup Script
-- Run this entire script inside your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Portfolio Floor Plans Table
create table if not exists public.floor_plans (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (
    category in ('2D Floor Plan', '3D Floor Plan', 'Site Plan', 'Commercial', 'Sketch Redraw')
  ),
  country text not null default 'United Kingdom',
  area text default '',
  style text default '',
  description text default '',
  image_url text not null,
  storage_path text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Editable Site Media Table (Hero, About, Services Showcase Images)
create table if not exists public.site_media (
  key text primary key,
  label text not null,
  image_url text not null,
  storage_path text,
  updated_at timestamptz not null default now()
);

-- 3. Contact Inquiries Table
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  country text default '',
  service_type text default '',
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.floor_plans enable row level security;
alter table public.site_media enable row level security;
alter table public.contact_inquiries enable row level security;

-- Policies for floor_plans (Public can view; Authenticated Admin can manage)
drop policy if exists "Public can view floor plans" on public.floor_plans;
create policy "Public can view floor plans"
  on public.floor_plans for select
  using (true);

drop policy if exists "Authenticated admin can insert floor plans" on public.floor_plans;
create policy "Authenticated admin can insert floor plans"
  on public.floor_plans for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update floor plans" on public.floor_plans;
create policy "Authenticated admin can update floor plans"
  on public.floor_plans for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete floor plans" on public.floor_plans;
create policy "Authenticated admin can delete floor plans"
  on public.floor_plans for delete
  to authenticated
  using (true);

-- Policies for site_media (Public can view; Authenticated Admin can manage)
drop policy if exists "Public can view site media" on public.site_media;
create policy "Public can view site media"
  on public.site_media for select
  using (true);

drop policy if exists "Authenticated admin can upsert site media" on public.site_media;
create policy "Authenticated admin can upsert site media"
  on public.site_media for all
  to authenticated
  using (true)
  with check (true);

-- Policies for contact_inquiries (Public can submit; Authenticated Admin can view & manage)
drop policy if exists "Public can submit contact inquiries" on public.contact_inquiries;
create policy "Public can submit contact inquiries"
  on public.contact_inquiries for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated admin can read inquiries" on public.contact_inquiries;
create policy "Authenticated admin can read inquiries"
  on public.contact_inquiries for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admin can update inquiries" on public.contact_inquiries;
create policy "Authenticated admin can update inquiries"
  on public.contact_inquiries for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete inquiries" on public.contact_inquiries;
create policy "Authenticated admin can delete inquiries"
  on public.contact_inquiries for delete
  to authenticated
  using (true);

-- ============================================================================
-- 4. Supabase Storage Bucket for Uploaded Floor Plan & Website Images
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('acurafp-media', 'acurafp-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can read acurafp-media" on storage.objects;
create policy "Public can read acurafp-media"
  on storage.objects for select
  using (bucket_id = 'acurafp-media');

drop policy if exists "Authenticated admin can upload acurafp-media" on storage.objects;
create policy "Authenticated admin can upload acurafp-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'acurafp-media');

drop policy if exists "Authenticated admin can update acurafp-media" on storage.objects;
create policy "Authenticated admin can update acurafp-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'acurafp-media');

drop policy if exists "Authenticated admin can delete acurafp-media" on storage.objects;
create policy "Authenticated admin can delete acurafp-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'acurafp-media');
