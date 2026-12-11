-- Classify each published edition as part of the regular schedule or the occasional Special Issues series.
-- Existing records are preserved and remain regular editions by default.
alter table public.issues
  add column if not exists edition_type text not null default 'standard';

alter table public.issues
  drop constraint if exists issues_edition_type_check;

alter table public.issues
  add constraint issues_edition_type_check
  check (edition_type in ('standard', 'special'));

create index if not exists issues_edition_type_status_date_idx
  on public.issues (edition_type, status, publication_date desc);
