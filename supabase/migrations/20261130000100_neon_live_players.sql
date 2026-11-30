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
notify pgrst, 'reload schema';
