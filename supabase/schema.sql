-- Run in the Supabase SQL editor. Only the authenticated owner can access a row.
create table if not exists public.student_progress (
  student_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{"level":null,"tour":false,"runs":{},"awards":{}}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.student_progress enable row level security;
create policy "Read own progress" on public.student_progress for select to authenticated using ((select auth.uid()) = student_id);
create policy "Insert own progress" on public.student_progress for insert to authenticated with check ((select auth.uid()) = student_id);
create policy "Update own progress" on public.student_progress for update to authenticated using ((select auth.uid()) = student_id) with check ((select auth.uid()) = student_id);
grant select, insert, update on public.student_progress to authenticated;
