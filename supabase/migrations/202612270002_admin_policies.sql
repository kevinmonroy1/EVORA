begin;

create or replace function public.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
    select coalesce(
        (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin',
        false
    );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Administracion de eventos
create policy "Administrators manage events"
on public.events
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Administracion de invitados
create policy "Administrators manage guests"
on public.guests
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Administracion de fotografias
create policy "Administrators manage photos"
on public.photos
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

revoke all on table
    public.events,
    public.guests,
    public.photos
from anon;

grant select, insert, update, delete on table
    public.events,
    public.guests,
    public.photos
to authenticated;

commit;
