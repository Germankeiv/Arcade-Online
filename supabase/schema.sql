-- GermanKeiv Online: minimal room-code foundation for Supabase
-- Run this whole file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.arcade_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  host_name text not null,
  game text not null default 'imposter',
  is_private boolean not null default false,
  status text not null default 'waiting' check (status in ('waiting','playing','closed')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '8 hours'
);

alter table public.arcade_rooms enable row level security;
revoke all on public.arcade_rooms from anon, authenticated;
grant select on public.arcade_rooms to anon, authenticated;

create or replace function public.create_arcade_room(p_name text, p_game text default 'imposter', p_private boolean default false)
returns public.arcade_rooms
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_room public.arcade_rooms;
  v_code text;
  v_attempt int := 0;
begin
  if length(trim(coalesce(p_name,''))) < 1 or length(p_name) > 18 then
    raise exception 'Choose a player name between 1 and 18 characters';
  end if;
  if p_game not in ('imposter','this-or-that','charades','most-likely','skyfall','cafe') then
    raise exception 'Unknown game';
  end if;
  loop
    v_code := upper(substr(encode(gen_random_bytes(5),'hex'),1,6));
    begin
      insert into public.arcade_rooms(code,host_name,game,is_private)
      values(v_code,trim(p_name),p_game,coalesce(p_private,false))
      returning * into v_room;
      return v_room;
    exception when unique_violation then
      v_attempt := v_attempt + 1;
      if v_attempt > 8 then raise exception 'Could not create a room. Try again.'; end if;
    end;
  end loop;
end;
$$;

create or replace function public.join_arcade_room(p_code text, p_name text)
returns public.arcade_rooms
language plpgsql
security definer
set search_path = public
as $$
declare v_room public.arcade_rooms;
begin
  if length(trim(coalesce(p_name,''))) < 1 or length(p_name) > 18 then
    raise exception 'Choose a player name between 1 and 18 characters';
  end if;
  select * into v_room from public.arcade_rooms
  where code = upper(trim(p_code)) and status = 'waiting' and expires_at > now() and is_private = false;
  if not found then raise exception 'Room not found, private, or no longer accepting players'; end if;
  return v_room;
end;
$$;

grant execute on function public.create_arcade_room(text,text,boolean) to anon, authenticated;
grant execute on function public.join_arcade_room(text,text) to anon, authenticated;

-- Remove stale rooms periodically with Supabase Cron if enabled:
-- select cron.schedule('clean-old-arcade-rooms','15 * * * *',
--   $$delete from public.arcade_rooms where expires_at < now() or status = 'closed'$$);
