create function public.neon_clan_leave() returns boolean
language plpgsql security definer set search_path = '' as $$
declare member public.neon_clan_members%rowtype;
begin
  select * into member from public.neon_clan_members where player_id=auth.uid() for update;
  if not found then raise exception 'CLAN_REQUIRED'; end if;
  if member.player_id=member.clan_id then raise exception 'LEADER_CANNOT_LEAVE'; end if;
  delete from public.neon_clan_members where player_id=member.player_id;
  return true;
end;
$$;
create function public.neon_clan_delete() returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.neon_clans where owner_id=auth.uid();
  if not found then raise exception 'LEADER_REQUIRED'; end if;
  return true;
end;
$$;
revoke all on function public.neon_clan_leave(), public.neon_clan_delete() from public, anon;
grant execute on function public.neon_clan_leave(), public.neon_clan_delete() to authenticated;
