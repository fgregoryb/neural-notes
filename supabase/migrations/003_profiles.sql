create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name   text not null default '',
  avatar_url     text not null default '',
  language       text not null default 'pt-br',
  claude_api_key text not null default '',
  updated_at     timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "profiles: owner access" on profiles
  for all using (auth.uid() = id);

create trigger profiles_updated_at before update on profiles
  for each row execute procedure update_updated_at();
