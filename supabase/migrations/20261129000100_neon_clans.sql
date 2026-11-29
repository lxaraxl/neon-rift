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
