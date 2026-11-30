alter table public.neon_clan_members add column role text not null default 'member' check(role in ('member','deputy','elder'));
create or replace function public.neon_clan_overview() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare state jsonb := public.neon_clan_status(); style jsonb; roster jsonb; room uuid; my_role text;
begin
 if state is null then return null; end if;
 select m.clan_id,case when m.player_id=m.clan_id then 'leader' else m.role end,
 jsonb_build_object('emblem',coalesce(c.emblem,c.crest),'shape',c.shield_shape,'color',c.emblem_color,'openJoin',c.open_join)
 into room,my_role,style from public.neon_clan_members m join public.neon_clans c on c.owner_id=m.clan_id where m.player_id=auth.uid();
 select jsonb_agg(jsonb_build_object('id',m.player_id,'name',p.nickname,'leader',m.player_id=room,'role',case when m.player_id=room then 'leader' else m.role end) order by (m.player_id=room) desc,p.nickname)
 into roster from public.neon_clan_members m join public.neon_profiles p on p.id=m.player_id where m.clan_id=room;
 return state || style || jsonb_build_object('role',my_role,'members',coalesce(roster,'[]'));
end; $$;
create function public.neon_clan_set_role(target uuid,new_role text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
 if new_role is null or new_role not in ('member','deputy','elder') or target=auth.uid() then raise exception 'INVALID_ROLE'; end if;
 update public.neon_clan_members set role=new_role where player_id=target and clan_id=auth.uid() and player_id<>clan_id;
 if not found then raise exception 'LEADER_REQUIRED'; end if;
 return public.neon_clan_overview();
end; $$;
create function public.neon_clan_kick(target uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare actor public.neon_clan_members%rowtype;
begin
 select * into actor from public.neon_clan_members where player_id=auth.uid() for update;
 if not found or (actor.player_id<>actor.clan_id and actor.role<>'deputy') then raise exception 'ROLE_REQUIRED'; end if;
 delete from public.neon_clan_members where player_id=target and clan_id=actor.clan_id and player_id<>clan_id and player_id<>actor.player_id and (actor.player_id=actor.clan_id or role in ('member','elder'));
 if not found then raise exception 'KICK_FORBIDDEN'; end if;
 return public.neon_clan_overview();
end; $$;
create function public.neon_clan_rally() returns bigint
language plpgsql security definer set search_path = '' as $$
begin
 if not exists(select 1 from public.neon_clan_members where player_id=auth.uid() and (player_id=clan_id or role in ('deputy','elder'))) then raise exception 'ROLE_REQUIRED'; end if;
 return public.neon_chat_send('clan','⚔ Призыв клана: атакуйте кланового босса!');
end; $$;
revoke all on function public.neon_clan_set_role(uuid,text),public.neon_clan_kick(uuid),public.neon_clan_rally() from public,anon;
grant execute on function public.neon_clan_set_role(uuid,text),public.neon_clan_kick(uuid),public.neon_clan_rally() to authenticated;
notify pgrst,'reload schema';
