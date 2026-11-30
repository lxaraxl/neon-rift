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
