-- ÉVEIL : objectifs, quêtes, validations.
-- Fuseau de référence pour le jour d'une validation : Africa/Dakar.

create table public.objectives (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (title ~ '\S' and char_length(title) <= 120),
  why text not null check (why ~ '\S' and char_length(why) <= 1000),
  due_date date not null,
  stat text not null check (stat in ('cyber', 'code', 'argent', 'physique', 'mental')),
  created_at timestamptz not null default now()
);

create table public.quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (title ~ '\S' and char_length(title) <= 120),
  stat text not null check (stat in ('cyber', 'code', 'argent', 'physique', 'mental')),
  xp integer not null check (xp between 1 and 500),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  -- Cible de la clé étrangère composée des validations.
  unique (id, user_id)
);

create table public.completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  quest_id uuid not null,
  done_on date not null,
  xp integer not null check (xp between 1 and 500),
  stat text not null check (stat in ('cyber', 'code', 'argent', 'physique', 'mental')),
  proof_text text check (char_length(proof_text) <= 2000),
  proof_url text check (
    char_length(proof_url) <= 2000 and proof_url ~* '^https?://[^[:space:]]+$'
  ),
  created_at timestamptz not null default now(),
  -- Une validation ne peut viser qu'une quête du même propriétaire.
  foreign key (quest_id, user_id) references public.quests (id, user_id),
  constraint completions_once_per_day unique (quest_id, done_on),
  constraint completions_need_proof check (
    coalesce(proof_text ~ '\S', false) or proof_url is not null
  )
);

create index objectives_user_idx on public.objectives (user_id);
create index quests_user_idx on public.quests (user_id);
create index completions_user_day_idx on public.completions (user_id, done_on);

-- 5 quêtes actives au maximum.
create function public.enforce_quest_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.archived_at is null then
    -- Sérialise les ajouts simultanés d'un même utilisateur.
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended(new.user_id::text, 0)
    );
    if (
      select count(*)
      from public.quests
      where user_id = new.user_id and archived_at is null and id <> new.id
    ) >= 5 then
      raise exception 'Maximum 5 quêtes quotidiennes actives' using errcode = 'check_violation';
    end if;
  end if;
  return new;
end;
$$;

create trigger quests_limit
before insert or update on public.quests
for each row execute function public.enforce_quest_limit();

-- La date, l'XP et la stat d'une validation sont fixées ici, jamais par le client.
create function public.set_completion_values()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  select q.xp, q.stat
  into new.xp, new.stat
  from public.quests q
  where q.id = new.quest_id and q.user_id = new.user_id and q.archived_at is null;

  if not found then
    raise exception 'Quête introuvable ou archivée' using errcode = 'foreign_key_violation';
  end if;

  new.created_at := now();
  new.done_on := (new.created_at at time zone 'Africa/Dakar')::date;
  return new;
end;
$$;

create trigger completions_values
before insert on public.completions
for each row execute function public.set_completion_values();

-- Sécurité : RLS sur chaque table.
alter table public.objectives enable row level security;
alter table public.quests enable row level security;
alter table public.completions enable row level security;

-- Droits : rien pour un visiteur non connecté, le strict nécessaire sinon.
revoke all on public.objectives, public.quests, public.completions from anon, authenticated;

grant select, delete on public.objectives to authenticated;
grant insert (title, why, due_date, stat) on public.objectives to authenticated;
grant update (title, why, due_date, stat) on public.objectives to authenticated;

grant select on public.quests to authenticated;
grant insert (title, stat, xp) on public.quests to authenticated;
grant update (title, stat, xp, archived_at) on public.quests to authenticated;

grant select on public.completions to authenticated;
grant insert (quest_id, proof_text, proof_url) on public.completions to authenticated;

create policy objectives_select on public.objectives for select to authenticated
  using ((select auth.uid()) = user_id);
create policy objectives_insert on public.objectives for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy objectives_update on public.objectives for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy objectives_delete on public.objectives for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy quests_select on public.quests for select to authenticated
  using ((select auth.uid()) = user_id);
create policy quests_insert on public.quests for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy quests_update on public.quests for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy completions_select on public.completions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy completions_insert on public.completions for insert to authenticated
  with check ((select auth.uid()) = user_id);
