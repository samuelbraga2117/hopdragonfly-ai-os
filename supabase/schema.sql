-- HopDragonfly database schema
-- Run this in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query).

-- ============================================================
-- assessments: one row per completed AI Business Assessment.
-- The AI-generated recommendations are stored as JSONB so the
-- shape can evolve without schema migrations.
-- ============================================================
create table if not exists public.assessments (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,

  -- form fields
  business_name    text not null,
  industry         text not null,
  country          text not null,
  employee_count   text not null,
  monthly_revenue  text not null,
  biggest_problem  text not null,
  current_tools    text not null,
  desired_outcome  text not null,

  -- placeholder AI output today; real AI output later. Same column either way.
  recommendations  jsonb not null default '{}'::jsonb,

  created_at       timestamptz not null default now()
);

create index if not exists assessments_user_id_idx
  on public.assessments (user_id, created_at desc);

-- ============================================================
-- Row Level Security: users can only see and create their own
-- assessments. Without these policies the table is inaccessible
-- to the anon/authenticated roles — deny by default.
-- ============================================================
alter table public.assessments enable row level security;

create policy "Users can view own assessments"
  on public.assessments for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can create own assessments"
  on public.assessments for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete own assessments"
  on public.assessments for delete
  to authenticated
  using (auth.uid() = user_id);
