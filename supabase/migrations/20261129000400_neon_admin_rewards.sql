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
