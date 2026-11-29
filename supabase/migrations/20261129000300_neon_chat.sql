create table public.neon_chat_messages (
  id bigint generated always as identity primary key,
  author_id uuid not null references public.neon_profiles(id) on delete cascade,
  clan_id uuid references public.neon_clans(owner_id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 280),
  sent_at timestamptz not null default now()
);

create index neon_chat_recent on public.neon_chat_messages(clan_id, id desc);
create index neon_chat_author_last on public.neon_chat_messages(author_id, sent_at desc);
alter table public.neon_chat_messages enable row level security;
revoke all on public.neon_chat_messages from public, anon, authenticated;

create function public.neon_chat_list(channel text)
returns table (id bigint, author text, body text, sent_at timestamptz, own boolean)
language plpgsql stable security definer set search_path = pg_catalog as $$
declare
  player uuid := auth.uid();
  room uuid;
begin
  if player is null then raise exception 'CHAT_AUTH_REQUIRED'; end if;
  if channel is null or channel not in ('world','clan') then raise exception 'CHAT_CHANNEL'; end if;
  if not exists(select 1 from public.neon_profiles where neon_profiles.id=player) then
    raise exception 'CHAT_AUTH_REQUIRED';
  end if;
  if channel='clan' then
    select m.clan_id into room from public.neon_clan_members m where m.player_id=player;
    if room is null then raise exception 'CHAT_CLAN_REQUIRED'; end if;
  end if;
  return query
    select m.id, p.nickname, m.body, m.sent_at, m.author_id=player
    from public.neon_chat_messages m
    join public.neon_profiles p on p.id=m.author_id
    where m.clan_id is not distinct from room
    order by m.id desc limit 60;
end;
$$;

create function public.neon_chat_send(channel text, text_body text)
returns bigint
language plpgsql volatile security definer set search_path = pg_catalog as $$
declare
  player uuid := auth.uid();
  room uuid;
  clean text := trim(text_body);
  message_id bigint;
begin
  if player is null then raise exception 'CHAT_AUTH_REQUIRED'; end if;
  if channel is null or channel not in ('world','clan') then raise exception 'CHAT_CHANNEL'; end if;
  if clean is null or char_length(clean) not between 1 and 280 then raise exception 'CHAT_LENGTH'; end if;
  perform 1 from public.neon_profiles p where p.id=player for update;
  if not found then raise exception 'CHAT_AUTH_REQUIRED'; end if;
  if channel='clan' then
    select m.clan_id into room from public.neon_clan_members m where m.player_id=player;
    if room is null then raise exception 'CHAT_CLAN_REQUIRED'; end if;
  end if;
  if exists(select 1 from public.neon_chat_messages m
    where m.author_id=player and m.sent_at>clock_timestamp()-interval '3 seconds') then
    raise exception 'CHAT_RATE_LIMIT';
  end if;
  insert into public.neon_chat_messages(author_id,clan_id,body) values(player,room,clean)
    returning id into message_id;
  return message_id;
end;
$$;

revoke all on function public.neon_chat_list(text), public.neon_chat_send(text,text) from public, anon;
grant execute on function public.neon_chat_list(text), public.neon_chat_send(text,text) to authenticated;
