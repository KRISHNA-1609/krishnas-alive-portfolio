create table if not exists public.ai_insights_rate_limits (
  client_hash text primary key check (client_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

alter table public.ai_insights_rate_limits enable row level security;
revoke all on table public.ai_insights_rate_limits from public, anon, authenticated;
grant all on table public.ai_insights_rate_limits to service_role;

create or replace function public.take_ai_insights_rate_limit(
  p_client_hash text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
begin
  if p_client_hash !~ '^[0-9a-f]{64}$' or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate limit parameters.';
  end if;

  insert into public.ai_insights_rate_limits as current_limit (
    client_hash,
    window_started_at,
    request_count
  )
  values (p_client_hash, now(), 1)
  on conflict (client_hash) do update
  set
    window_started_at = case
      when current_limit.window_started_at <= now() - make_interval(secs => p_window_seconds)
        then now()
      else current_limit.window_started_at
    end,
    request_count = case
      when current_limit.window_started_at <= now() - make_interval(secs => p_window_seconds)
        then 1
      else current_limit.request_count + 1
    end
  returning request_count into v_count;

  delete from public.ai_insights_rate_limits
  where window_started_at < now() - interval '1 day';

  return v_count <= p_limit;
end;
$$;

revoke all on function public.take_ai_insights_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.take_ai_insights_rate_limit(text, integer, integer)
  to service_role;
