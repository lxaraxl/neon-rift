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
