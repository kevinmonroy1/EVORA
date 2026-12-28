begin;

create or replace function public.get_public_event(event_slug text)
returns table (
    id uuid,
    slug text,
    name text,
    couple_names text,
    welcome_message text,
    status text,
    is_active boolean,
    max_photos_per_guest integer,
    shared_gallery_enabled boolean
)
language sql
stable
security definer
set search_path = ''
as $$
    select
        e.id,
        e.slug,
        e.name,
        e.couple_names,
        e.welcome_message,
        e.status,
        e.is_active,
        e.max_photos_per_guest,
        e.shared_gallery_enabled
    from public.events e
    where e.slug = event_slug
      and e.is_deleted = false
      and e.status <> 'draft';
$$;

revoke all on function public.get_public_event(text) from public;

grant execute on function public.get_public_event(text)
to anon, authenticated;

drop policy if exists "Guests read available events"
on public.events;

-- Validar el registro sin exponer la tabla de eventos
create or replace function public.can_register_guest(
    target_event_id uuid,
    requested_limit integer
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.events e
        where e.id = target_event_id
          and e.is_active = true
          and e.is_deleted = false
          and e.max_photos_per_guest = requested_limit
    );
$$;

revoke all on function public.can_register_guest(uuid, integer)
from public;

grant execute on function public.can_register_guest(uuid, integer)
to authenticated;

drop policy if exists "Guests register their own identity"
on public.guests;

create policy "Guests register their own identity"
on public.guests
for insert
to authenticated
with check (
    auth_user_id = (select auth.uid())
    and uploaded_count = 0
    and status = 'empty'
    and public.can_register_guest(event_id, max_allowed)
);

commit;
