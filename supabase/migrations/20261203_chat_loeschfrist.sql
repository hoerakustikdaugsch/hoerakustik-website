-- Automatische Löschung von Chat-Daten nach 90 Tagen (siehe Datenschutzerklärung, Abschnitt 5).
-- Läuft täglich um 03:15 Uhr (UTC) per pg_cron.
-- Unterhaltungen: 90 Tage nach der letzten Nachricht (Nachrichten werden per ON DELETE CASCADE mitgelöscht).
-- Rückrufwünsche: 90 Tage nach Eingang.

create extension if not exists pg_cron;

create or replace function public.web_chat_loeschen()
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.web_chat_conversations where last_message_at < now() - interval '90 days';
  delete from public.web_chat_callbacks where created_at < now() - interval '90 days';
$$;

revoke all on function public.web_chat_loeschen() from public, anon, authenticated;

-- vorhandenen Job gleichen Namens ersetzen
select cron.unschedule(jobid) from cron.job where jobname = 'web-chat-loeschfrist';
select cron.schedule('web-chat-loeschfrist', '15 3 * * *', 'select public.web_chat_loeschen();');
