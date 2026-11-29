-- Correct the E.164 phone constraint to match a literal plus sign.
alter table public.waitlist_signups
  drop constraint waitlist_signups_whatsapp_e164_check;

alter table public.waitlist_signups
  add constraint waitlist_signups_whatsapp_e164_check
  check (whatsapp ~ '^\+254[17][0-9]{8}$');
