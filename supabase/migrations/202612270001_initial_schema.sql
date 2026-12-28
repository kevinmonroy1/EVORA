begin;

create table public.events (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    name text not null,
    couple_names text not null,
    date date,
    venue text,
    cover_image_url text,
    welcome_message text,
    status text not null default 'draft'
        check (status in ('draft', 'active', 'closed')),
    template_style text not null default 'classic',
    is_active boolean not null default false,
    is_deleted boolean not null default false,
    max_photos_per_guest integer not null default 10
        check (max_photos_per_guest between 1 and 20),
    shared_gallery_enabled boolean not null default false,
    drive_folder_id text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    check (slug ~ '^[a-z0-9-]{3,100}$')
);

create table public.guests (
    id uuid primary key default gen_random_uuid(),
    event_id uuid not null
        references public.events(id) on delete cascade,
    display_name text not null,
    normalized_name text not null,
    uploaded_count integer not null default 0
        check (uploaded_count >= 0),
    max_allowed integer not null
        check (max_allowed between 1 and 20),
    status text not null default 'empty'
        check (status in (
            'empty',
            'incomplete',
            'complete',
            'blocked'
        )),
    last_activity_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (event_id, normalized_name),
    unique (id, event_id)
);

create table public.photos (
    id uuid primary key default gen_random_uuid(),
    event_id uuid not null
        references public.events(id) on delete cascade,
    guest_id uuid not null,
    original_filename text not null,
    stored_filename text not null,
    mime_type text,
    extension text,
    size_bytes bigint
        check (size_bytes between 1 and 10485760),
    storage_bucket text,
    storage_path text unique,
    public_url text,
    upload_status text not null default 'uploaded'
        check (upload_status in (
            'pending',
            'uploaded',
            'failed'
        )),
    uploaded_at timestamptz default now(),
    created_at timestamptz not null default now(),
    foreign key (guest_id, event_id)
        references public.guests(id, event_id)
        on delete cascade
);

create index idx_guests_event
    on public.guests(event_id);

create index idx_guests_event_status
    on public.guests(event_id, status);

create index idx_photos_event_status
    on public.photos(event_id, upload_status, uploaded_at desc);

create index idx_photos_guest
    on public.photos(guest_id);

alter table public.events enable row level security;
alter table public.guests enable row level security;
alter table public.photos enable row level security;

commit;
