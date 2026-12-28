create type public.app_role as enum ('owner', 'learner');
create type public.case_status as enum ('draft', 'in_review', 'approved', 'rejected', 'archived');
create type public.user_track as enum ('student', 'professional');
create type public.difficulty_level as enum ('basic', 'intermediate', 'advanced');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  track public.user_track not null default 'student',
  preferred_level public.difficulty_level not null default 'basic',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'learner',
  created_at timestamptz not null default now()
);

create table public.diagnostic_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_es text not null,
  description text,
  active boolean not null default true
);

create table public.clinical_cases (
  id uuid primary key default gen_random_uuid(),
  case_code text not null unique,
  title text not null,
  category_id uuid references public.diagnostic_categories(id),
  difficulty public.difficulty_level not null default 'basic',
  status public.case_status not null default 'draft',
  case_type text not null default 'daily' check (case_type in ('daily','long_form','practice')),
  fictional_notice text not null default 'Caso ficticio con fines educativos.',
  case_content jsonb not null default '{}'::jsonb,
  answer_key jsonb not null default '{}'::jsonb,
  references_json jsonb not null default '[]'::jsonb,
  created_by uuid,
  reviewed_by uuid,
  approved_by uuid,
  approved_at timestamptz,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'approved' or (approved_by is not null and approved_at is not null))
);

create table public.case_classification_mappings (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.clinical_cases(id) on delete cascade,
  system_name text not null check (system_name in ('DSM-5-TR','CIE-10-OMS','CIE-10-ARG','CIE-11')),
  official_name text,
  code text,
  mapping_type text not null default 'related' check (mapping_type in ('equivalent','broader','narrower','related','no_direct_equivalent')),
  educational_summary text,
  source_reference text,
  verified boolean not null default false,
  unique(case_id, system_name)
);

create table public.case_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  case_id uuid not null references public.clinical_cases(id),
  attempt_number integer not null default 1,
  answer_text text,
  answer_concept_id text,
  clues_revealed integer not null default 1 check (clues_revealed between 1 and 6),
  is_correct boolean,
  reasoning_text text,
  created_at timestamptz not null default now()
);

create table public.learning_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  category_id uuid references public.diagnostic_categories(id),
  event_type text not null,
  score numeric,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.case_reviews (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.clinical_cases(id) on delete cascade,
  reviewer_id uuid not null,
  decision text not null check (decision in ('approved','changes_requested','rejected')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.daily_case_schedule (
  practice_date date not null,
  slot smallint not null check (slot in (1,2)),
  case_id uuid not null references public.clinical_cases(id),
  primary key(practice_date, slot),
  unique(practice_date, case_id)
);

create index clinical_cases_category_id_idx on public.clinical_cases (category_id);
create index clinical_cases_status_idx on public.clinical_cases (status);
create index case_attempts_user_id_idx on public.case_attempts (user_id, created_at desc);
create index case_attempts_case_id_idx on public.case_attempts (case_id);
create index learning_events_user_id_idx on public.learning_events (user_id, created_at desc);
create index learning_events_category_id_idx on public.learning_events (category_id);
create index case_reviews_case_id_idx on public.case_reviews (case_id);
create index daily_case_schedule_case_id_idx on public.daily_case_schedule (case_id);

grant select, update on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select on public.diagnostic_categories to authenticated;
grant select, insert, update, delete on public.clinical_cases to authenticated;
grant select, insert, update, delete on public.case_classification_mappings to authenticated;
grant select, insert on public.case_attempts to authenticated;
grant select, insert on public.learning_events to authenticated;
grant select, insert, update, delete on public.case_reviews to authenticated;
grant select, insert, update, delete on public.daily_case_schedule to authenticated;
grant all on public.profiles, public.user_roles, public.diagnostic_categories, public.clinical_cases,
  public.case_classification_mappings, public.case_attempts, public.learning_events,
  public.case_reviews, public.daily_case_schedule to service_role;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.diagnostic_categories enable row level security;
alter table public.clinical_cases enable row level security;
alter table public.case_classification_mappings enable row level security;
alter table public.case_attempts enable row level security;
alter table public.learning_events enable row level security;
alter table public.case_reviews enable row level security;
alter table public.daily_case_schedule enable row level security;

create or replace function public.is_owner()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'owner'
  );
$$;
revoke execute on function public.is_owner() from public, anon;
grant execute on function public.is_owner() to authenticated, service_role;

create policy "profiles_read_own" on public.profiles
for select to authenticated using (id = (select auth.uid()) or (select public.is_owner()));
create policy "profiles_update_own" on public.profiles
for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "roles_read_own_or_owner" on public.user_roles
for select to authenticated using (user_id = (select auth.uid()) or (select public.is_owner()));

create policy "categories_read_authenticated" on public.diagnostic_categories
for select to authenticated using (active = true or (select public.is_owner()));

create policy "cases_read_approved_or_owner" on public.clinical_cases
for select to authenticated using (status = 'approved' or (select public.is_owner()));
create policy "cases_owner_insert" on public.clinical_cases
for insert to authenticated with check ((select public.is_owner()));
create policy "cases_owner_update" on public.clinical_cases
for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "cases_owner_delete" on public.clinical_cases
for delete to authenticated using ((select public.is_owner()));

create policy "mappings_read_approved_case_or_owner" on public.case_classification_mappings
for select to authenticated using (
  (select public.is_owner()) or exists (
    select 1 from public.clinical_cases c
    where c.id = case_id and c.status = 'approved'
  )
);
create policy "mappings_owner_insert" on public.case_classification_mappings
for insert to authenticated with check ((select public.is_owner()));
create policy "mappings_owner_update" on public.case_classification_mappings
for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "mappings_owner_delete" on public.case_classification_mappings
for delete to authenticated using ((select public.is_owner()));

create policy "attempts_own_read" on public.case_attempts
for select to authenticated using (user_id = (select auth.uid()) or (select public.is_owner()));
create policy "attempts_own_insert" on public.case_attempts
for insert to authenticated with check (user_id = (select auth.uid()));
create policy "events_own_read" on public.learning_events
for select to authenticated using (user_id = (select auth.uid()) or (select public.is_owner()));
create policy "events_own_insert" on public.learning_events
for insert to authenticated with check (user_id = (select auth.uid()));

create policy "reviews_owner_only" on public.case_reviews
for all to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));

create policy "schedule_read_authenticated" on public.daily_case_schedule
for select to authenticated using (
  (select public.is_owner()) or exists (
    select 1 from public.clinical_cases c
    where c.id = case_id and c.status = 'approved'
  )
);
create policy "schedule_owner_insert" on public.daily_case_schedule
for insert to authenticated with check ((select public.is_owner()));
create policy "schedule_owner_update" on public.daily_case_schedule
for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));
create policy "schedule_owner_delete" on public.daily_case_schedule
for delete to authenticated using ((select public.is_owner()));
