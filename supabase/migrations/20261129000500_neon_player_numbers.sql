begin;

alter table public.neon_profiles
  add column player_number bigint generated always as identity (start with 0 minvalue 0),
  add constraint neon_profiles_player_number_key unique (player_number);

create function public.neon_my_player_number() returns text
language sql stable set search_path = pg_catalog as $$
  select p.player_number::text from public.neon_profiles p where p.id=auth.uid();
$$;
revoke all on function public.neon_my_player_number() from public, anon, authenticated;
grant execute on function public.neon_my_player_number() to authenticated;

drop function public.neon_admin_players(text);
create function public.neon_admin_players(search_term text)
returns table(id uuid, nickname text, player_number text)
language plpgsql stable security definer set search_path = pg_catalog as $$
declare
  needle text := lower(btrim(search_term));
  number_text text;
  number_id bigint;
begin
  perform public.neon_admin_actor();
  if needle is null or length(needle) not between 1 and 36 then
    raise exception 'INVALID_SEARCH' using errcode='22023';
  end if;
  number_text := ltrim(needle,'#');
  if number_text ~ '^[0-9]{1,19}$' then
    if number_text::numeric <= 9223372036854775807 then
      number_id := number_text::bigint;
    end if;
  end if;
  if length(needle)<2 and number_id is null then
    raise exception 'INVALID_SEARCH' using errcode='22023';
  end if;
  return query select p.id,p.nickname,p.player_number::text from public.neon_profiles p
    where p.player_number=number_id or p.id::text=needle
      or (number_id is null and length(needle)>=2 and strpos(lower(p.nickname),needle)>0)
    order by (p.player_number is not distinct from number_id) desc,
      (lower(p.nickname)=needle or p.id::text=needle) desc,p.nickname limit 20;
end;
$$;
revoke all on function public.neon_admin_players(text) from public, anon, authenticated;
grant execute on function public.neon_admin_players(text) to authenticated;

notify pgrst, 'reload schema';
commit;
