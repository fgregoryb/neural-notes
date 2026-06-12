-- 002_kind_and_seed.sql
alter table connections
  add column kind text not null default 'link'
  check (kind in ('link','tension'));
