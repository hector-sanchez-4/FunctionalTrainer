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


create policy
"Trainer can read own clients"
on public.clients
for select
to authenticated
using (
  auth.uid() = trainer_id
);


create policy
"Trainer can create own clients"
on public.clients
for insert
to authenticated
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can update own clients"
on public.clients
for update
to authenticated
using (
  auth.uid() = trainer_id
)
with check (
  auth.uid() = trainer_id
);


create policy
"Trainer can delete own clients"
on public.clients
for delete
to authenticated
using (
  auth.uid() = trainer_id
);