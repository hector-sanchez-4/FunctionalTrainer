-- ============================================================
-- CLIENTS
-- ============================================================

drop policy if exists
"Trainer can read own clients"
on public.clients;

drop policy if exists
"Trainer can create own clients"
on public.clients;

drop policy if exists
"Trainer can update own clients"
on public.clients;

drop policy if exists
"Trainer can delete own clients"
on public.clients;


-- ============================================================
-- INJURIES
-- ============================================================

drop policy if exists
"Trainer can read own injuries"
on public.injuries;

drop policy if exists
"Trainer can create own injuries"
on public.injuries;

drop policy if exists
"Trainer can update own injuries"
on public.injuries;

drop policy if exists
"Trainer can delete own injuries"
on public.injuries;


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


-- ============================================================
-- EXERCISES
-- ============================================================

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