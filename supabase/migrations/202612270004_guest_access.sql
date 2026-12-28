begin;

alter table public.guests
    drop constraint if exists guests_event_id_normalized_name_key;

create policy "Guests read available events"
on public.events
for select
to authenticated
using (
    is_active = true
    and is_deleted = false
    and (select auth.uid()) is not null
);

create policy "Guests register their own identity"
on public.guests
for insert
to authenticated
with check (
    auth_user_id = (select auth.uid())
    and uploaded_count = 0
    and status = 'empty'
    and exists (
        select 1
        from public.events e
        where e.id = guests.event_id
          and e.is_active = true
          and e.is_deleted = false
          and e.max_photos_per_guest = guests.max_allowed
    )
);

commit;
