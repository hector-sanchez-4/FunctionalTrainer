drop policy if exists
"Users can read system and own exercises"
on public.exercises;

drop policy if exists
"Users can create own exercises"
on public.exercises;

drop policy if exists
"Users can update own exercises"
on public.exercises;

drop policy if exists
"Users can delete own exercises"
on public.exercises;


-- ============================================================
-- SELECT
-- ============================================================

create policy
"Users can read system and own exercises"
on public.exercises
for select
to authenticated
using (
  is_system = true
  or auth.uid() = trainer_id
);


-- ============================================================
-- INSERT
-- ============================================================

create policy
"Users can create own exercises"
on public.exercises
for insert
to authenticated
with check (
  auth.uid() = trainer_id
  and is_system = false
);


-- ============================================================
-- UPDATE
-- ============================================================

create policy
"Users can update own exercises"
on public.exercises
for update
to authenticated
using (
  auth.uid() = trainer_id
  and is_system = false
)
with check (
  auth.uid() = trainer_id
  and is_system = false
);


-- ============================================================
-- DELETE
-- ============================================================

create policy
"Users can delete own exercises"
on public.exercises
for delete
to authenticated
using (
  auth.uid() = trainer_id
  and is_system = false
);