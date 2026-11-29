-- Initial SchoolRide waitlist table migration.
create table public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  whatsapp text not null unique,
  estate text not null default '',
  school text not null default '',
  role text not null default 'parent',
  consented_at timestamptz not null default now(),
  submitted_at timestamptz not null default now(),
  constraint waitlist_signups_whatsapp_e164_check
    check (whatsapp ~ '^\\+254[17][0-9]{8}$'),
  constraint waitlist_signups_role_check
    check (role in ('parent', 'driver', 'school'))
);

alter table public.waitlist_signups enable row level security;
revoke all on table public.waitlist_signups from anon, authenticated;
grant insert on table public.waitlist_signups to service_role;
