-- Acceso al esquema
grant usage on schema public
to authenticated;


-- ============================================================
-- BLOQUEAR ACCESO ANÓNIMO
-- ============================================================

revoke all
on public.clients
from anon;

revoke all
on public.injuries
from anon;

revoke all
on public.training_classes
from anon;

revoke all
on public.class_clients
from anon;

revoke all
on public.training_sessions
from anon;

revoke all
on public.session_exercises
from anon;

revoke all
on public.exercise_overrides
from anon;


-- ============================================================
-- PERMISOS PARA USUARIOS AUTENTICADOS
-- ============================================================

grant select, insert, update, delete
on public.clients
to authenticated;

grant select, insert, update, delete
on public.injuries
to authenticated;

grant select, insert, update, delete
on public.training_classes
to authenticated;

grant select, insert, update, delete
on public.class_clients
to authenticated;

grant select, insert, update, delete
on public.training_sessions
to authenticated;

grant select, insert, update, delete
on public.session_exercises
to authenticated;

grant select, insert, update, delete
on public.exercise_overrides
to authenticated;

grant select, insert, update, delete
on public.exercises
to authenticated;


-- Permiso para los IDs autogenerados
grant usage, select
on all sequences in schema public
to authenticated;