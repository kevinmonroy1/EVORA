begin;

alter table public.guests
    add column auth_user_id uuid
    references auth.users(id) on delete set null;

create unique index idx_guests_event_auth_user
    on public.guests(event_id, auth_user_id)
    where auth_user_id is not null;

create policy "Guests read their own records"
on public.guests
for select
to authenticated
using (
    auth_user_id = (select auth.uid())
);

create policy "Guests read their own photos"
on public.photos
for select
to authenticated
using (
    exists (
        select 1
        from public.guests g
        where g.id = photos.guest_id
          and g.event_id = photos.event_id
          and g.auth_user_id = (select auth.uid())
          and g.status <> 'blocked'
    )
);

commit;
