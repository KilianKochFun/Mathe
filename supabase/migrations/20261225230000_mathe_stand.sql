-- Lernstand der Mathe-Seite. Liegt im selben Supabase-Projekt wie die
-- Mandarin-Seite, damit dieselben Konten gelten; berührt deren Tabellen nicht.
-- Eine Zeile je Teilaufgabe („benford-1:a“). stufe null = nicht im Stapel.
-- `zeit` ist der Zeitpunkt der letzten Änderung auf dem Gerät: Der neuere gewinnt.
--
-- Einspielen (im Ordner der Mandarin-Seite, dort liegt der Zugang):
--   node scripts/migrate.mjs ../Mathe/supabase/migrations/20261225230000_mathe_stand.sql
-- Ein zweiter Lauf macht nichts kaputt.

create table if not exists public.mathe_stand (
  user_id  uuid        not null references auth.users(id) on delete cascade,
  teil     text        not null check (char_length(teil) between 1 and 120),
  stufe    smallint    check (stufe between 0 and 20),
  faellig  timestamptz,
  geloest  timestamptz,
  zeit     timestamptz not null,
  primary key (user_id, teil)
);

alter table public.mathe_stand enable row level security;
drop policy if exists "eigener mathe-stand" on public.mathe_stand;
create policy "eigener mathe-stand" on public.mathe_stand
  for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

revoke all on public.mathe_stand from anon;
grant select, insert, update, delete on public.mathe_stand to authenticated;
