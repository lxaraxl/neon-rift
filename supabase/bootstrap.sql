-- Neon Rift initial database setup for a fresh Supabase project.
-- Paste into the SQL Editor and run once.
begin;

-- 20261128000100_neon_accounts.sql
create table public.neon_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (
    char_length(nickname) between 3 and 20
    and nickname = btrim(nickname)
    and nickname !~ '[<>[:cntrl:]]'
  ),
  avatar text not null default '' check (avatar ~ '^[a-z]{0,16}$'),
  accent text not null default 'violet' check (accent in ('violet','cyan','amber'))
);
create unique index neon_nickname_ci on public.neon_profiles(lower(nickname));
alter table public.neon_profiles enable row level security;
revoke all on public.neon_profiles from anon, authenticated;
grant select, insert, update (avatar, accent) on public.neon_profiles to authenticated;
create policy neon_profile_read on public.neon_profiles for select to authenticated using (auth.uid() = id);
create policy neon_profile_create on public.neon_profiles for insert to authenticated with check (auth.uid() = id);
create policy neon_profile_edit on public.neon_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create table public.neon_progress (
  id uuid primary key references public.neon_profiles(id) on delete cascade,
  data jsonb not null,
  revision bigint not null,
  updated_at timestamptz not null default now()
);
alter table public.neon_progress enable row level security;
revoke all on public.neon_progress from anon, authenticated;
grant select on public.neon_progress to authenticated;
create policy neon_progress_read on public.neon_progress for select to authenticated using (auth.uid() = id);

create function public.neon_save_progress(payload jsonb, expected_revision bigint)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved bigint;
  owner_id uuid := auth.uid();
begin
  if owner_id is null or not exists(select 1 from public.neon_profiles where id=owner_id) then
    raise exception 'Authentication required' using errcode='42501';
  end if;
  if jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text)>524288 then
    raise exception 'Invalid progress' using errcode='22023';
  end if;
  if expected_revision=0 then
    insert into public.neon_progress(id,data,revision)
      values(owner_id,payload,1) on conflict(id) do nothing returning revision into saved;
  else
    update public.neon_progress set data=payload, revision=revision+1, updated_at=now()
      where id=owner_id and revision=expected_revision returning revision into saved;
  end if;
  if saved is null then raise exception 'Progress version changed' using errcode='40001'; end if;
  return saved;
end;
$$;
revoke all on function public.neon_save_progress(jsonb,bigint) from public, anon;
grant execute on function public.neon_save_progress(jsonb,bigint) to authenticated;

-- 20261129000100_neon_clans.sql
create table public.neon_clans (
  owner_id uuid primary key references public.neon_profiles(id) on delete cascade default auth.uid(),
  name text not null check (
    char_length(name) between 3 and 24
    and name = btrim(name)
    and name !~ '[<>[:cntrl:]]'
  ),
  crest text not null check (crest in ('rift', 'comet', 'flare'))
);

create unique index neon_clan_name_ci on public.neon_clans(lower(name));
alter table public.neon_clans enable row level security;
revoke all on public.neon_clans from anon, authenticated;
grant select, insert (name, crest) on public.neon_clans to authenticated;
create policy neon_clan_owner_read on public.neon_clans for select to authenticated
  using (auth.uid() = owner_id);
create policy neon_clan_owner_create on public.neon_clans for insert to authenticated
  with check (auth.uid() = owner_id);

-- 20261129000200_neon_clan_bosses.sql
create table public.neon_clan_members (
  player_id uuid primary key references public.neon_profiles(id) on delete cascade,
  clan_id uuid not null references public.neon_clans(owner_id) on delete cascade
);
create index neon_clan_members_clan on public.neon_clan_members(clan_id);
alter table public.neon_clans add column invite_code uuid not null default gen_random_uuid() unique;
insert into public.neon_clan_members(player_id,clan_id)
  select owner_id, owner_id from public.neon_clans;

create function public.neon_clan_add_owner() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.neon_clan_members(player_id,clan_id) values(new.owner_id,new.owner_id);
  return new;
end;
$$;
revoke all on function public.neon_clan_add_owner() from public;
create trigger neon_clan_add_owner after insert on public.neon_clans
  for each row execute function public.neon_clan_add_owner();

create table public.neon_clan_boss_catalog (
  stage integer primary key,
  max_hp integer not null check(max_hp > 0),
  damage_limit integer not null check(damage_limit > 0 and damage_limit <= max_hp),
  rewards jsonb not null
);
insert into public.neon_clan_boss_catalog values
  (1, 7200, 5400, '{"guildCoins":300,"gold":30000}'),
  (2, 18000, 13000, '{"guildCoins":450,"gold":65000,"cores":3}'),
  (3, 36000, 24000, '{"guildCoins":750,"gold":120000,"tickets":5}');

create table public.neon_clan_boss_progress (
  clan_id uuid primary key references public.neon_clans(owner_id) on delete cascade,
  stage integer not null,
  hp integer not null check(hp >= 0)
);
create table public.neon_clan_boss_attempts (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.neon_profiles(id) on delete cascade,
  clan_id uuid not null references public.neon_clans(owner_id) on delete cascade,
  stage integer not null references public.neon_clan_boss_catalog(stage),
  started_at timestamptz not null default now(),
  battle_hp integer not null check(battle_hp > 0),
  mode text not null check(mode in ('challenge','raid')),
  raid_damage integer,
  damage integer,
  applied integer,
  cleared boolean
);
create index neon_clan_boss_daily on public.neon_clan_boss_attempts(player_id,started_at desc);
create index neon_clan_boss_contributors on public.neon_clan_boss_attempts(clan_id,stage,player_id);
create table public.neon_clan_boss_awards (
  clan_id uuid not null references public.neon_clans(owner_id) on delete cascade,
  stage integer not null references public.neon_clan_boss_catalog(stage),
  player_id uuid not null references public.neon_profiles(id) on delete cascade,
  primary key(clan_id,stage,player_id)
);
create index neon_clan_boss_awards_player on public.neon_clan_boss_awards(player_id);

alter table public.neon_clan_members enable row level security;
alter table public.neon_clan_boss_catalog enable row level security;
alter table public.neon_clan_boss_progress enable row level security;
alter table public.neon_clan_boss_attempts enable row level security;
alter table public.neon_clan_boss_awards enable row level security;
revoke all on public.neon_clan_members, public.neon_clan_boss_catalog, public.neon_clan_boss_progress,
  public.neon_clan_boss_attempts, public.neon_clan_boss_awards from public, anon, authenticated;

create function public.neon_clan_status() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  player uuid := auth.uid();
  clan public.neon_clans%rowtype;
  progress public.neon_clan_boss_progress%rowtype;
  used integer;
  best integer;
  pending text;
  roster jsonb;
  awards jsonb;
begin
  select c.* into clan from public.neon_clan_members m join public.neon_clans c on c.owner_id=m.clan_id
    where m.player_id=player;
  if not found then return null; end if;
  insert into public.neon_clan_boss_progress(clan_id,stage,hp)
    select clan.owner_id,stage,max_hp from public.neon_clan_boss_catalog where stage=1 on conflict do nothing;
  select * into progress from public.neon_clan_boss_progress where clan_id=clan.owner_id;
  select count(*) into used from public.neon_clan_boss_attempts
    where player_id=player and started_at>=date_trunc('day',now(),'UTC');
  select coalesce(max(damage),0) into best from public.neon_clan_boss_attempts
    where player_id=player and clan_id=clan.owner_id and stage=progress.stage and mode='challenge';
  select mode into pending from public.neon_clan_boss_attempts
    where player_id=player and clan_id=clan.owner_id and stage=progress.stage
      and damage is null and started_at>now()-interval '15 minutes'
    order by started_at desc limit 1;
  select jsonb_agg(jsonb_build_object('name',p.nickname,'leader',p.id=clan.owner_id) order by (p.id=clan.owner_id) desc,p.nickname)
    into roster from public.neon_clan_members m join public.neon_profiles p on p.id=m.player_id where m.clan_id=clan.owner_id;
  select jsonb_agg(jsonb_build_object('id',a.clan_id||':'||a.stage,'stage',a.stage,'items',c.rewards) order by a.stage)
    into awards from public.neon_clan_boss_awards a join public.neon_clan_boss_catalog c on c.stage=a.stage
    where a.player_id=player and a.clan_id=clan.owner_id;
  return jsonb_build_object('name',clan.name,'crest',clan.crest,'leader',clan.owner_id=player,
    'invite',case when clan.owner_id=player then clan.invite_code else null end,
    'stage',progress.stage,'hp',progress.hp,'tries',greatest(0,3-used),'best',best,'pending',pending,
    'members',coalesce(roster,'[]'),'awards',coalesce(awards,'[]'));
end;
$$;

create function public.neon_clan_join(code uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  player uuid := auth.uid();
  destination uuid;
  membership uuid;
begin
  if not exists(select 1 from public.neon_profiles where id=player) then
    raise exception 'PROFILE_REQUIRED';
  end if;
  select owner_id into destination from public.neon_clans where invite_code=code;
  if not found then raise exception 'INVITE_NOT_FOUND'; end if;
  insert into public.neon_clan_members(player_id,clan_id) values(player,destination)
    on conflict(player_id) do nothing;
  select clan_id into membership from public.neon_clan_members where player_id=player;
  if membership<>destination then raise exception 'ALREADY_MEMBER'; end if;
  return public.neon_clan_status();
end;
$$;

create function public.neon_clan_begin(attempt_mode text, expected_stage integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  player uuid := auth.uid();
  member public.neon_clan_members%rowtype;
  progress public.neon_clan_boss_progress%rowtype;
  ticket public.neon_clan_boss_attempts%rowtype;
  raid integer;
begin
  if attempt_mode is null or attempt_mode not in ('challenge','raid') then raise exception 'INVALID_MODE'; end if;
  select * into member from public.neon_clan_members where player_id=player for update;
  if not found then raise exception 'CLAN_REQUIRED'; end if;
  perform public.neon_clan_status();
  select * into progress from public.neon_clan_boss_progress where clan_id=member.clan_id for update;
  if progress.stage is distinct from expected_stage or progress.hp=0 then raise exception 'STAGE_CHANGED'; end if;
  select * into ticket from public.neon_clan_boss_attempts
    where player_id=player and clan_id=member.clan_id and stage=progress.stage and damage is null
      and started_at>now()-interval '15 minutes'
    order by started_at desc limit 1;
  if found and ticket.mode<>attempt_mode then raise exception 'ATTEMPT_PENDING'; end if;
  if not found then
    if (select count(*) from public.neon_clan_boss_attempts where player_id=player and started_at>=date_trunc('day',now(),'UTC'))>=3
      then raise exception 'NO_ATTEMPTS'; end if;
    if attempt_mode='raid' then
      select greatest(1,floor(max(damage)*.75)::integer) into raid from public.neon_clan_boss_attempts
        where player_id=player and clan_id=member.clan_id and stage=progress.stage and mode='challenge' and damage>0
        having count(*)>0;
      if raid is null then raise exception 'RAID_LOCKED'; end if;
    end if;
    insert into public.neon_clan_boss_attempts(player_id,clan_id,stage,battle_hp,mode,raid_damage)
      values(player,member.clan_id,progress.stage,progress.hp,attempt_mode,raid)
      returning * into ticket;
  end if;
  return jsonb_build_object('id',ticket.id,'stage',ticket.stage,'hp',ticket.battle_hp,'mode',ticket.mode);
end;
$$;

create function public.neon_clan_finish(attempt_id uuid, reported_damage integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  player uuid := auth.uid();
  ticket public.neon_clan_boss_attempts%rowtype;
  progress public.neon_clan_boss_progress%rowtype;
  catalog public.neon_clan_boss_catalog%rowtype;
  next_hp integer;
begin
  select * into ticket from public.neon_clan_boss_attempts where id=attempt_id and player_id=player for update;
  if not found then raise exception 'ATTEMPT_NOT_FOUND'; end if;
  if ticket.damage is null then
    if ticket.started_at<=now()-interval '15 minutes' then raise exception 'ATTEMPT_EXPIRED'; end if;
    select * into catalog from public.neon_clan_boss_catalog where stage=ticket.stage;
    select * into progress from public.neon_clan_boss_progress where clan_id=ticket.clan_id for update;
    ticket.damage:=least(ticket.battle_hp,catalog.damage_limit,
      case when ticket.mode='raid' then ticket.raid_damage else greatest(0,coalesce(reported_damage,0)) end);
    ticket.applied:=case when progress.stage=ticket.stage then least(progress.hp,ticket.damage) else 0 end;
    ticket.cleared:=progress.stage=ticket.stage and progress.hp=ticket.applied;
    update public.neon_clan_boss_attempts set damage=ticket.damage, applied=ticket.applied, cleared=ticket.cleared
      where id=ticket.id;
    if ticket.cleared then
      select max_hp into next_hp from public.neon_clan_boss_catalog where stage=ticket.stage+1;
      update public.neon_clan_boss_progress set stage=ticket.stage+1,hp=coalesce(next_hp,0) where clan_id=ticket.clan_id;
      insert into public.neon_clan_boss_awards(clan_id,stage,player_id)
        select distinct clan_id,stage,player_id from public.neon_clan_boss_attempts
        where clan_id=ticket.clan_id and stage=ticket.stage and damage>0
        on conflict do nothing;
    elsif progress.stage>ticket.stage and ticket.damage>0 then
      -- An attempt reserved before the clear may finish afterward.
      insert into public.neon_clan_boss_awards values(ticket.clan_id,ticket.stage,player)
        on conflict do nothing;
    elsif ticket.applied>0 then
      update public.neon_clan_boss_progress set hp=progress.hp-ticket.applied where clan_id=ticket.clan_id;
    end if;
  end if;
  return jsonb_build_object('applied',ticket.applied,'cleared',ticket.cleared,'stage',ticket.stage,
    'state',public.neon_clan_status());
end;
$$;

revoke all on function public.neon_clan_status(), public.neon_clan_join(uuid), public.neon_clan_begin(text,integer),
  public.neon_clan_finish(uuid,integer) from public, anon;
grant execute on function public.neon_clan_status(), public.neon_clan_join(uuid), public.neon_clan_begin(text,integer),
  public.neon_clan_finish(uuid,integer) to authenticated;

-- 20261129000300_neon_chat.sql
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

-- 20261129000400_neon_admin_rewards.sql
-- Admin roles are provisioned by the database owner from the Supabase SQL editor.
create table public.neon_admins (
  player_id uuid primary key references public.neon_profiles(id) on delete cascade,
  added_at timestamptz not null default now()
);

create table public.neon_promo_codes (
  code text primary key check (code ~ '^[A-Z0-9][A-Z0-9-]{3,23}$'),
  items jsonb not null,
  max_uses integer not null check (max_uses between 1 and 100000),
  used integer not null default 0 check (used between 0 and max_uses),
  expires_at timestamptz not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  created_by uuid references public.neon_profiles(id) on delete set null
);

create table public.neon_reward_mail (
  id uuid primary key default gen_random_uuid(),
  recipient uuid not null references public.neon_profiles(id) on delete cascade,
  items jsonb not null,
  message text not null,
  created_at timestamptz not null default now(),
  claimed_at timestamptz,
  sent_by uuid references public.neon_profiles(id) on delete set null,
  promo_code text references public.neon_promo_codes(code),
  unique (promo_code, recipient)
);

create table public.neon_promo_rate (
  player_id uuid primary key references public.neon_profiles(id) on delete cascade,
  window_start timestamptz not null,
  attempts integer not null
);

create index neon_reward_mail_inbox on public.neon_reward_mail(recipient, created_at desc);
create index neon_reward_mail_pending on public.neon_reward_mail(recipient, id) where claimed_at is null;

create table public.neon_admin_log (
  id bigint generated always as identity primary key,
  actor uuid references public.neon_profiles(id) on delete set null,
  recipient uuid references public.neon_profiles(id) on delete set null,
  event text not null check (event in ('grant','promo_create','promo_enable','promo_disable')),
  details jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.neon_admins enable row level security;
alter table public.neon_promo_codes enable row level security;
alter table public.neon_reward_mail enable row level security;
alter table public.neon_promo_rate enable row level security;
alter table public.neon_admin_log enable row level security;
revoke all on public.neon_admins, public.neon_promo_codes, public.neon_reward_mail,
  public.neon_promo_rate, public.neon_admin_log
  from public, anon, authenticated;

create function public.neon_admin_actor() returns uuid
language plpgsql stable security definer set search_path = pg_catalog as $$
declare
  player uuid := auth.uid();
begin
  if player is null or not exists(select 1 from public.neon_admins a where a.player_id=player) then
    raise exception 'ADMIN_REQUIRED' using errcode='42501';
  end if;
  return player;
end;
$$;

create function public.neon_verify_reward(items jsonb) returns void
language plpgsql immutable set search_path = pg_catalog as $$
declare
  item record;
  amount numeric;
begin
  if jsonb_typeof(items) is distinct from 'object' or items='{}'::jsonb then
    raise exception 'INVALID_REWARD' using errcode='22023';
  end if;
  for item in select * from jsonb_each(items) loop
    if item.key not in ('gems','cores','gold','exp','tickets','awk','riftKeys')
       or jsonb_typeof(item.value) is distinct from 'number' then
      raise exception 'INVALID_REWARD' using errcode='22023';
    end if;
    amount := item.value::text::numeric;
    if amount<>trunc(amount) or amount<1 or
       amount>(case when item.key in ('gold','exp') then 100000000 else 100000 end) then
      raise exception 'INVALID_REWARD' using errcode='22023';
    end if;
  end loop;
end;
$$;

create function public.neon_admin_identity() returns jsonb
language plpgsql stable security definer set search_path = pg_catalog as $$
declare
  player uuid := public.neon_admin_actor();
begin
  return (select jsonb_build_object('id',p.id,'nickname',p.nickname)
    from public.neon_profiles p where p.id=player);
end;
$$;

create function public.neon_admin_players(search_term text)
returns table(id uuid, nickname text)
language plpgsql stable security definer set search_path = pg_catalog as $$
declare
  needle text := lower(btrim(search_term));
begin
  perform public.neon_admin_actor();
  if needle is null or length(needle) not between 2 and 36 then
    raise exception 'INVALID_SEARCH' using errcode='22023';
  end if;
  return query select p.id,p.nickname from public.neon_profiles p
     where strpos(lower(p.nickname),needle)>0 or p.id::text=needle
     order by (lower(p.nickname)=needle or p.id::text=needle) desc,p.nickname limit 20;
end;
$$;

create function public.neon_admin_grant(request_id uuid, player_id uuid, reward jsonb, note text)
returns uuid
language plpgsql security definer set search_path = pg_catalog as $$
declare
  actor uuid := public.neon_admin_actor();
  clean text := btrim(note);
  created uuid;
begin
  perform public.neon_verify_reward(reward);
  if clean is null or length(clean) not between 3 and 180 or clean ~ '[[:cntrl:]]' or request_id is null then
    raise exception 'INVALID_NOTE' using errcode='22023';
  end if;
  if not exists(select 1 from public.neon_profiles p where p.id=player_id) then
    raise exception 'PLAYER_NOT_FOUND' using errcode='22023';
  end if;
  insert into public.neon_reward_mail(id,recipient,items,message,sent_by)
    values(request_id,player_id,reward,clean,actor)
    on conflict(id) do nothing returning id into created;
  if created is not null then
    insert into public.neon_admin_log(actor,recipient,event,details)
      values(actor,player_id,'grant',jsonb_build_object('reward',reward,'note',clean,'mail',created));
  elsif not exists(select 1 from public.neon_reward_mail m where m.id=request_id and m.recipient=player_id
    and m.sent_by=actor and m.items=reward and m.message=clean and m.promo_code is null) then
    raise exception 'REQUEST_MISMATCH' using errcode='22023';
  end if;
  return request_id;
end;
$$;

create function public.neon_admin_create_promo(promo text, reward jsonb, uses integer, ends timestamptz)
returns text
language plpgsql security definer set search_path = pg_catalog as $$
declare
  actor uuid := public.neon_admin_actor();
  clean text := upper(btrim(promo));
  created text;
begin
  perform public.neon_verify_reward(reward);
  if clean is null or clean !~ '^[A-Z0-9][A-Z0-9-]{3,23}$' or clean='ALOE-KRYLO' then
    raise exception 'INVALID_PROMO' using errcode='22023';
  end if;
  if uses is null or uses not between 1 and 100000 or ends is null
     or ends<=now() or ends>now()+interval '1 year' then
    raise exception 'INVALID_PROMO_LIMIT' using errcode='22023';
  end if;
  insert into public.neon_promo_codes(code,items,max_uses,expires_at,created_by)
    values(clean,reward,uses,ends,actor)
    on conflict(code) do nothing returning code into created;
  if created is null then
    raise exception 'PROMO_EXISTS' using errcode='23505';
  end if;
  insert into public.neon_admin_log(actor,event,details)
    values(actor,'promo_create',jsonb_build_object('code',clean,'reward',reward,'uses',uses,'ends',ends));
  return created;
end;
$$;

create function public.neon_admin_toggle_promo(promo text, active boolean) returns void
language plpgsql security definer set search_path = pg_catalog as $$
declare
  actor uuid := public.neon_admin_actor();
  previous boolean;
begin
  select enabled into previous from public.neon_promo_codes where code=promo for update;
  if not found then raise exception 'PROMO_UNAVAILABLE' using errcode='22023'; end if;
  if active is null or previous=active then return; end if;
  if active and exists(select 1 from public.neon_promo_codes
    where code=promo and (expires_at<=now() or used>=max_uses)) then
    raise exception 'PROMO_UNAVAILABLE' using errcode='22023';
  end if;
  update public.neon_promo_codes set enabled=active where code=promo;
  insert into public.neon_admin_log(actor,event,details)
    values(actor,case when active then 'promo_enable' else 'promo_disable' end,jsonb_build_object('code',promo));
end;
$$;

create function public.neon_admin_promos()
returns table(code text, items jsonb, max_uses integer, used integer, expires_at timestamptz, enabled boolean)
language plpgsql stable security definer set search_path = pg_catalog as $$
begin
  perform public.neon_admin_actor();
  return query select p.code,p.items,p.max_uses,p.used,p.expires_at,p.enabled
  from public.neon_promo_codes p order by p.created_at desc,p.code limit 100;
end;
$$;

create function public.neon_admin_audit(before_id bigint default null)
returns table(id bigint, actor text, recipient text, event text, details jsonb, created_at timestamptz)
language plpgsql stable security definer set search_path = pg_catalog as $$
begin
  perform public.neon_admin_actor();
  return query select l.id,a.nickname,p.nickname,l.event,l.details,l.created_at
    from public.neon_admin_log l left join public.neon_profiles a on a.id=l.actor
    left join public.neon_profiles p on p.id=l.recipient
    where before_id is null or l.id<before_id order by l.id desc limit 50;
end;
$$;

create function public.neon_redeem_promo(promo text) returns jsonb
language plpgsql security definer set search_path = pg_catalog as $$
declare
  player uuid := auth.uid();
  clean text := upper(btrim(promo));
  campaign public.neon_promo_codes%rowtype;
  delivery uuid;
  tries integer;
begin
  if player is null or not exists(select 1 from public.neon_profiles p where p.id=player) then
    raise exception 'PROFILE_REQUIRED' using errcode='42501';
  end if;
  if clean is null or clean !~ '^[A-Z0-9][A-Z0-9-]{3,23}$' then
    return jsonb_build_object('error','PROMO_UNAVAILABLE');
  end if;
  insert into public.neon_promo_rate as rate(player_id,window_start,attempts)
    values(player,now(),1)
    on conflict(player_id) do update set
      attempts=case when rate.window_start<=now()-interval '1 minute' then 1 else least(16,rate.attempts+1) end,
      window_start=case when rate.window_start<=now()-interval '1 minute' then now() else rate.window_start end
    returning attempts into tries;
  if tries>15 then return jsonb_build_object('error','PROMO_RATE'); end if;
  select * into campaign from public.neon_promo_codes where code=clean for update;
  if not found then return jsonb_build_object('error','PROMO_UNAVAILABLE'); end if;
  if exists(select 1 from public.neon_reward_mail m where m.promo_code=clean and m.recipient=player) then
    return jsonb_build_object('error','PROMO_REDEEMED');
  end if;
  if not campaign.enabled or campaign.expires_at<=now() or campaign.used>=campaign.max_uses then
    return jsonb_build_object('error','PROMO_UNAVAILABLE');
  end if;
  insert into public.neon_reward_mail(recipient,items,message,promo_code)
    values(player,campaign.items,'Промокод '||clean,clean) returning id into delivery;
  update public.neon_promo_codes set used=used+1 where code=clean;
  return jsonb_build_object('id',delivery);
end;
$$;

create function public.neon_reward_inbox()
returns table(id uuid, items jsonb, message text, created_at timestamptz, claimed_at timestamptz)
language sql stable security definer set search_path = pg_catalog as $$
  select m.id,m.items,m.message,m.created_at,m.claimed_at from public.neon_reward_mail m
  where m.recipient=auth.uid()
  order by (m.claimed_at is null) desc,m.created_at desc,m.id limit 100;
$$;

create function public.neon_claim_reward_mail(mail_ids uuid[], payload jsonb, expected_revision bigint)
returns jsonb
language plpgsql security definer set search_path = pg_catalog as $$
declare
  player uuid := auth.uid();
  credits jsonb;
  entry record;
  balance jsonb;
  merged jsonb := payload;
  saved bigint;
begin
  if player is null or not exists(select 1 from public.neon_profiles p where p.id=player) then
    raise exception 'PROFILE_REQUIRED' using errcode='42501';
  end if;
  if mail_ids is null or cardinality(mail_ids) not between 1 and 100 then
    raise exception 'INVALID_MAIL' using errcode='22023';
  end if;
  if jsonb_typeof(payload) is distinct from 'object' or octet_length(payload::text)>524288
     or expected_revision is null or expected_revision<0 then
    raise exception 'Invalid progress' using errcode='22023';
  end if;

  -- Serialize mail claims for this account. The save revision also protects
  -- against concurrent autosaves and other devices.
  perform 1 from public.neon_profiles p where p.id=player for update;
  select jsonb_object_agg(k,total) into credits from (
    select item.key k,sum(item.value::text::numeric) total
    from public.neon_reward_mail m cross join lateral jsonb_each(m.items) item
    where m.recipient=player and m.id=any(mail_ids) and m.claimed_at is null
    group by item.key
  ) summed;
  if credits is null then raise exception 'MAIL_ALREADY_CLAIMED' using errcode='22023'; end if;
  for entry in select * from jsonb_each(credits) loop
    balance := coalesce(payload->entry.key,'0'::jsonb);
    if jsonb_typeof(balance) is distinct from 'number'
       or balance::text::numeric not between 0 and 9000000000000 then
      raise exception 'Invalid balance' using errcode='22023';
    end if;
    merged := jsonb_set(merged,array[entry.key],to_jsonb(balance::text::numeric+entry.value::text::numeric),true);
  end loop;

  if expected_revision=0 then
    insert into public.neon_progress(id,data,revision) values(player,merged,1)
      on conflict(id) do nothing returning revision into saved;
  else
    update public.neon_progress set data=merged,revision=revision+1,updated_at=now()
      where id=player and revision=expected_revision returning revision into saved;
  end if;
  if saved is null then raise exception 'Progress version changed' using errcode='40001'; end if;

  update public.neon_reward_mail set claimed_at=now()
    where recipient=player and id=any(mail_ids) and claimed_at is null;
  return jsonb_build_object('revision',saved,'credits',credits);
end;
$$;

revoke all on function public.neon_admin_actor(), public.neon_verify_reward(jsonb),
  public.neon_admin_identity(), public.neon_admin_players(text), public.neon_admin_grant(uuid,uuid,jsonb,text),
  public.neon_admin_create_promo(text,jsonb,integer,timestamptz), public.neon_admin_toggle_promo(text,boolean),
  public.neon_admin_promos(), public.neon_admin_audit(bigint), public.neon_redeem_promo(text),
  public.neon_reward_inbox(), public.neon_claim_reward_mail(uuid[],jsonb,bigint) from public, anon, authenticated;

grant execute on function public.neon_admin_identity(), public.neon_admin_players(text),
  public.neon_admin_grant(uuid,uuid,jsonb,text), public.neon_admin_create_promo(text,jsonb,integer,timestamptz),
  public.neon_admin_toggle_promo(text,boolean), public.neon_admin_promos(), public.neon_admin_audit(bigint),
  public.neon_redeem_promo(text), public.neon_reward_inbox(), public.neon_claim_reward_mail(uuid[],jsonb,bigint)
  to authenticated;

-- 20261130000100_neon_live_players.sql
alter table public.neon_clans add column if not exists open_join boolean not null default false;

create or replace function public.neon_clan_directory() returns jsonb
language sql stable security definer set search_path = '' as $$
  select case when exists(select 1 from public.neon_profiles where id=auth.uid()) then
    coalesce((select jsonb_agg(to_jsonb(c) order by c.name) from (
      select clan.owner_id as id,clan.name,clan.crest,
        (select count(*) from public.neon_clan_members m where m.clan_id=clan.owner_id) as members
      from public.neon_clans clan where clan.open_join order by clan.name limit 100
    ) c),'[]'::jsonb)
  else '[]'::jsonb end;
$$;

create or replace function public.neon_clan_set_open(is_open boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.neon_clans set open_join=is_open where owner_id=auth.uid();
  if not found then raise exception 'LEADER_REQUIRED'; end if;
end;
$$;

create or replace function public.neon_clan_join_mode() returns boolean
language sql stable security definer set search_path = '' as $$
  select c.open_join from public.neon_clans c
    join public.neon_clan_members m on m.clan_id=c.owner_id where m.player_id=auth.uid();
$$;

create or replace function public.neon_clan_join_open(destination uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare player uuid := auth.uid();
begin
  if not exists(select 1 from public.neon_profiles where id=player) then
    raise exception 'PROFILE_REQUIRED';
  end if;
  perform 1 from public.neon_clans where owner_id=destination and open_join for share;
  if not found then raise exception 'CLAN_CLOSED'; end if;
  insert into public.neon_clan_members(player_id,clan_id) values(player,destination)
    on conflict (player_id) do nothing;
  if not found then raise exception 'ALREADY_MEMBER'; end if;
  return public.neon_clan_status();
end;
$$;

-- Expose only heroes in the saved defence squad and their equipment ranks.
-- Never return the progress document, identity provider details or inventory.
create or replace function public.neon_arena_players() returns jsonb
language sql stable security definer set search_path = '' as $$
  with caller as (
    select p.id, p.nickname, p.avatar, pr.data from public.neon_profiles p
    left join public.neon_progress pr on pr.id=p.id where p.id=auth.uid()
  ), rated as (
    select p.id,p.nickname,p.avatar,pr.data,
      case when pr.data #>> '{arena,pts}' ~ '^[0-9]{1,8}$'
        then (pr.data #>> '{arena,pts}')::int else 1000 end as rating
    from public.neon_progress pr join public.neon_profiles p on p.id=pr.id
    where exists(select 1 from caller)
      and jsonb_typeof(pr.data->'team')='array'
      and jsonb_typeof(pr.data->'heroes')='object'
  ), opponents as (
    select r.id,r.nickname,r.avatar,r.rating, t.team
    from rated r cross join caller c
    cross join lateral (
      select jsonb_agg(jsonb_build_object('id',slot.hero,'lvl',h.stats->'lvl','star',h.stats->'star',
        'gear',jsonb_build_object('w',h.stats#>'{gear,w}','a',h.stats#>'{gear,a}',
          'h',h.stats#>'{gear,h}','b',h.stats#>'{gear,b}')) order by slot.position) as team
      from (
        select hero,min(position) as position
        from jsonb_array_elements_text(case when jsonb_typeof(r.data->'team')='array' then r.data->'team' else '[]'::jsonb end)
          with ordinality as picks(hero,position)
        where position<=5 and hero ~ '^[a-z]{1,16}$' group by hero
      ) slot cross join lateral (select r.data->'heroes'->slot.hero as stats) h
      where jsonb_typeof(h.stats)='object'
    ) t
    where r.id<>c.id and t.team is not null
    order by abs(r.rating-case when c.data #>> '{arena,pts}' ~ '^[0-9]{1,8}$'
      then (c.data #>> '{arena,pts}')::int else 1000 end),r.id
    limit 8
  ), leaders as (
    select nickname,avatar,rating,id=auth.uid() as me from rated
    order by rating desc,id limit 20
  )
  select jsonb_build_object(
    'opponents',coalesce((select jsonb_agg(to_jsonb(o)-'id') from opponents o),'[]'::jsonb),
    'leaders',coalesce((select jsonb_agg(to_jsonb(l) order by l.rating desc) from leaders l),'[]'::jsonb)
  );
$$;

revoke all on function public.neon_clan_directory(), public.neon_clan_set_open(boolean),
  public.neon_clan_join_mode(), public.neon_clan_join_open(uuid), public.neon_arena_players() from public, anon, authenticated;
grant execute on function public.neon_clan_directory(), public.neon_clan_set_open(boolean),
  public.neon_clan_join_mode(), public.neon_clan_join_open(uuid), public.neon_arena_players() to authenticated;

-- 20261130000200_neon_clan_design.sql
alter table public.neon_clans add column emblem text;
update public.neon_clans set emblem=crest;
alter table public.neon_clans
  add column shield_shape text not null default 'classic',
  add column emblem_color text not null default 'amethyst',
  add constraint neon_clan_emblem_check check (emblem in ('rift','comet','flare','dragon','moon','crown','sword','phoenix','wolf','lotus','eye','mountain')),
  add constraint neon_clan_shape_check check (shield_shape in ('classic','kite','round','diamond')),
  add constraint neon_clan_color_check check (emblem_color in ('amethyst','sapphire','jade','ruby','amber','ice','rose','obsidian'));

-- Legacy inserts omit emblem. Keep their original symbol as the display fallback.
create function public.neon_clan_overview() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  state jsonb := public.neon_clan_status();
  style jsonb;
begin
  if state is null then return null; end if;
  select jsonb_build_object('emblem',coalesce(c.emblem,c.crest),'shape',c.shield_shape,
    'color',c.emblem_color,'openJoin',c.open_join)
  into style
  from public.neon_clan_members m join public.neon_clans c on c.owner_id=m.clan_id
  where m.player_id=auth.uid();
  return state || style;
end;
$$;

create function public.neon_clan_create_designed(clan_name text, emblem_name text, shield_name text, color_name text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare player uuid := auth.uid();
begin
  perform 1 from public.neon_profiles where id=player for update;
  if not found then raise exception 'PROFILE_REQUIRED'; end if;
  if exists(select 1 from public.neon_clan_members where player_id=player) then
    raise exception 'ALREADY_MEMBER';
  end if;
  if emblem_name is null then raise exception 'CLAN_DESIGN_INVALID'; end if;
  insert into public.neon_clans(owner_id,name,crest,emblem,shield_shape,emblem_color)
  values(player,clan_name,case when emblem_name in ('rift','comet','flare') then emblem_name else 'rift' end,
    emblem_name,shield_name,color_name);
  return public.neon_clan_overview();
end;
$$;

create function public.neon_clan_update_design(emblem_name text, shield_name text, color_name text)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if emblem_name is null then raise exception 'CLAN_DESIGN_INVALID'; end if;
  update public.neon_clans set emblem=emblem_name,shield_shape=shield_name,emblem_color=color_name
  where owner_id=auth.uid();
  if not found then raise exception 'LEADER_REQUIRED'; end if;
  return public.neon_clan_overview();
end;
$$;

create or replace function public.neon_clan_directory() returns jsonb
language sql stable security definer set search_path = '' as $$
  select case when exists(select 1 from public.neon_profiles where id=auth.uid()) then
    coalesce((select jsonb_agg(to_jsonb(c) order by c.name) from (
      select clan.owner_id as id,clan.name,clan.crest,coalesce(clan.emblem,clan.crest) as emblem,
        clan.shield_shape as shape,clan.emblem_color as color,
        (select count(*) from public.neon_clan_members m where m.clan_id=clan.owner_id) as members
      from public.neon_clans clan where clan.open_join order by clan.name limit 100
    ) c),'[]'::jsonb)
  else '[]'::jsonb end;
$$;

revoke all on function public.neon_clan_overview(), public.neon_clan_create_designed(text,text,text,text),
  public.neon_clan_update_design(text,text,text) from public, anon, authenticated;
grant execute on function public.neon_clan_overview(), public.neon_clan_create_designed(text,text,text,text),
  public.neon_clan_update_design(text,text,text) to authenticated;

notify pgrst, 'reload schema';
commit;
