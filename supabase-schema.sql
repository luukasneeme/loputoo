create table if not exists public.saved_choices (
  user_id uuid not null references auth.users (id) on delete cascade,
  choice_id text not null check (
    choice_id in (
      'informatics',
      'robotics',
      'psychology',
      'design',
      'medicine',
      'law',
      'education',
      'environment',
      'communication',
      'data-science',
      'architecture',
      'veterinary',
      'social-work',
      'tourism',
      'business'
    )
  ),
  created_at timestamptz not null default now(),
  primary key (user_id, choice_id)
);

alter table public.saved_choices enable row level security;

revoke all on table public.saved_choices from anon, public;
grant select, insert, delete on table public.saved_choices to authenticated;

drop policy if exists "Users can read their own saved choices" on public.saved_choices;
create policy "Users can read their own saved choices"
  on public.saved_choices
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can add their own saved choices" on public.saved_choices;
create policy "Users can add their own saved choices"
  on public.saved_choices
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove their own saved choices" on public.saved_choices;
create policy "Users can remove their own saved choices"
  on public.saved_choices
  for delete
  to authenticated
  using (auth.uid() = user_id);
