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


create policy
"Trainer can read own injuries"
on public.injuries
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own injuries"
on public.injuries
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own injuries"
on public.injuries
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own injuries"
on public.injuries
for delete
to authenticated
using (
  auth.uid() = trainer_id
);