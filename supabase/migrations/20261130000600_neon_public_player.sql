create function public.neon_public_player(player_name text) returns jsonb
language sql stable security definer set search_path = '' as $$
 select jsonb_build_object('nickname',p.nickname,'avatar',p.avatar,'accent',p.accent,'level',pr.data->'plvl',
 'vipXP',case when pr.data->>'vipSpent' ~ '^[0-9]{1,9}$' then (pr.data->>'vipSpent')::bigint else 0 end + case when pr.data->>'vipEarned' ~ '^[0-9]{1,9}$' then (pr.data->>'vipEarned')::bigint else 0 end,
 'team',coalesce(t.team,'[]'::jsonb))
 from public.neon_profiles p left join public.neon_progress pr on pr.id=p.id
 left join lateral (select jsonb_agg(jsonb_build_object('id',s.hero,'lvl',pr.data->'heroes'->s.hero->'lvl','star',pr.data->'heroes'->s.hero->'star','gear',jsonb_build_object('w',pr.data->'heroes'->s.hero#>'{gear,w}','a',pr.data->'heroes'->s.hero#>'{gear,a}','h',pr.data->'heroes'->s.hero#>'{gear,h}','b',pr.data->'heroes'->s.hero#>'{gear,b}')) order by s.pos) team
 from jsonb_array_elements_text(case when jsonb_typeof(pr.data->'team')='array' then pr.data->'team' else '[]'::jsonb end) with ordinality s(hero,pos)
 where s.pos<=5 and jsonb_typeof(pr.data->'heroes'->s.hero)='object') t on true
 where lower(p.nickname)=lower(player_name) and exists(select 1 from public.neon_profiles where id=auth.uid());
$$;
revoke all on function public.neon_public_player(text) from public,anon;
grant execute on function public.neon_public_player(text) to authenticated;
notify pgrst,'reload schema';
