create extension if not exists vector;

create table notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null default '',
  content text not null default '',
  tags text[] not null default '{}',
  context text not null default 'personal' check (context in ('work','personal','reading','other')),
  source text not null default 'manual' check (source in ('manual','clip','voice')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table connections (
  id uuid primary key default gen_random_uuid(),
  note_a_id uuid references notes(id) on delete cascade not null,
  note_b_id uuid references notes(id) on delete cascade not null,
  strength integer not null check (strength between 0 and 100),
  explanation text not null default '',
  created_at timestamptz not null default now()
);

create table clusters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  color text not null default '#818cf8',
  note_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

-- RLS
alter table notes enable row level security;
alter table connections enable row level security;
alter table clusters enable row level security;

create policy "notes: owner access" on notes
  for all using (auth.uid() = user_id);

create policy "connections: owner access via both notes" on connections
  for all using (
    exists (select 1 from notes where id = note_a_id and user_id = auth.uid())
    and exists (select 1 from notes where id = note_b_id and user_id = auth.uid())
  );

create policy "clusters: owner access" on clusters
  for all using (auth.uid() = user_id);

-- Auto-update updated_at
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger notes_updated_at before update on notes
  for each row execute procedure update_updated_at();

-- Indexes
create index notes_user_id_idx on notes(user_id);
create index connections_note_a_idx on connections(note_a_id);
create index connections_note_b_idx on connections(note_b_id);
create index clusters_user_id_idx on clusters(user_id);
