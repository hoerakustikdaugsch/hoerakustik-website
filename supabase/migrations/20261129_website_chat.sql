-- =============================================================
-- Website-Chat Hörakustik Daugsch (Live-Chat + KI-Assistent)
-- Neue, eigenständige Tabellen mit Präfix web_chat_ – berühren
-- keine bestehenden Portal-Tabellen.
-- Zugriff für Website-Besucher NUR über die Edge Function
-- "website-chat" (Service-Role). Angemeldete Portal-Nutzer
-- (Mitarbeiter) dürfen lesen und antworten.
-- =============================================================

create table if not exists public.web_chat_conversations (
  id uuid primary key default gen_random_uuid(),
  token uuid not null default gen_random_uuid(),   -- geheimer Schlüssel des Besuchers für seine Unterhaltung
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  status text not null default 'offen' check (status in ('offen', 'beantwortet', 'geschlossen')),
  page text,
  visitor_name text,
  visitor_contact text
);

create table if not exists public.web_chat_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.web_chat_conversations (id) on delete cascade,
  sender text not null check (sender in ('besucher', 'guido', 'ki')),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index if not exists web_chat_messages_conv_idx on public.web_chat_messages (conversation_id, id);

create table if not exists public.web_chat_callbacks (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 3 and 60),
  note text check (char_length(note) <= 1000),
  conversation_id uuid references public.web_chat_conversations (id) on delete set null,
  erledigt boolean not null default false
);

-- Row Level Security: anonyme Zugriffe sind komplett gesperrt.
alter table public.web_chat_conversations enable row level security;
alter table public.web_chat_messages enable row level security;
alter table public.web_chat_callbacks enable row level security;

-- Mitarbeiter (angemeldete Portal-Nutzer) dürfen lesen und bearbeiten.
create policy "Mitarbeiter lesen Unterhaltungen" on public.web_chat_conversations
  for select to authenticated using (true);
create policy "Mitarbeiter aktualisieren Unterhaltungen" on public.web_chat_conversations
  for update to authenticated using (true) with check (true);

create policy "Mitarbeiter lesen Nachrichten" on public.web_chat_messages
  for select to authenticated using (true);
create policy "Mitarbeiter antworten" on public.web_chat_messages
  for insert to authenticated with check (sender = 'guido');

create policy "Mitarbeiter lesen Rückrufe" on public.web_chat_callbacks
  for select to authenticated using (true);
create policy "Mitarbeiter erledigen Rückrufe" on public.web_chat_callbacks
  for update to authenticated using (true) with check (true);

-- Echtzeit-Updates fürs Portal (neue Nachrichten sofort sehen)
alter publication supabase_realtime add table public.web_chat_messages;
alter publication supabase_realtime add table public.web_chat_conversations;
