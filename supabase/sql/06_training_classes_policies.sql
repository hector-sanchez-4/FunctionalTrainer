-- ============================================================
-- TRAINING CLASSES
-- ============================================================

drop policy if exists
"Trainer can read own classes"
on public.training_classes;

drop policy if exists
"Trainer can create own classes"
on public.training_classes;

drop policy if exists
"Trainer can update own classes"
on public.training_classes;

drop policy if exists
"Trainer can delete own classes"
on public.training_classes;


create policy
"Trainer can read own classes"
on public.training_classes
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own classes"
on public.training_classes
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own classes"
on public.training_classes
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own classes"
on public.training_classes
for delete
to authenticated
using (
  auth.uid() = trainer_id
);



-- ============================================================
-- CLASS CLIENTS
-- ============================================================

drop policy if exists
"Trainer can read own class clients"
on public.class_clients;

drop policy if exists
"Trainer can create own class clients"
on public.class_clients;

drop policy if exists
"Trainer can delete own class clients"
on public.class_clients;


create policy
"Trainer can read own class clients"
on public.class_clients
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own class clients"
on public.class_clients
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own class clients"
on public.class_clients
for delete
to authenticated
using (
  auth.uid() = trainer_id
);



-- ============================================================
-- TRAINING SESSIONS
-- ============================================================

drop policy if exists
"Trainer can read own sessions"
on public.training_sessions;

drop policy if exists
"Trainer can create own sessions"
on public.training_sessions;

drop policy if exists
"Trainer can update own sessions"
on public.training_sessions;

drop policy if exists
"Trainer can delete own sessions"
on public.training_sessions;


create policy
"Trainer can read own sessions"
on public.training_sessions
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own sessions"
on public.training_sessions
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own sessions"
on public.training_sessions
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own sessions"
on public.training_sessions
for delete
to authenticated
using (
  auth.uid() = trainer_id
);



-- ============================================================
-- SESSION EXERCISES
-- ============================================================

drop policy if exists
"Trainer can read own session exercises"
on public.session_exercises;

drop policy if exists
"Trainer can create own session exercises"
on public.session_exercises;

drop policy if exists
"Trainer can update own session exercises"
on public.session_exercises;

drop policy if exists
"Trainer can delete own session exercises"
on public.session_exercises;


create policy
"Trainer can read own session exercises"
on public.session_exercises
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own session exercises"
on public.session_exercises
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own session exercises"
on public.session_exercises
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own session exercises"
on public.session_exercises
for delete
to authenticated
using (
  auth.uid() = trainer_id
);



-- ============================================================
-- EXERCISE OVERRIDES
-- ============================================================

drop policy if exists
"Trainer can read own overrides"
on public.exercise_overrides;

drop policy if exists
"Trainer can create own overrides"
on public.exercise_overrides;

drop policy if exists
"Trainer can update own overrides"
on public.exercise_overrides;

drop policy if exists
"Trainer can delete own overrides"
on public.exercise_overrides;


create policy
"Trainer can read own overrides"
on public.exercise_overrides
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own overrides"
on public.exercise_overrides
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own overrides"
on public.exercise_overrides
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own overrides"
on public.exercise_overrides
for delete
to authenticated
using (
  auth.uid() = trainer_id
);