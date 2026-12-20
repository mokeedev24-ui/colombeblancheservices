-- Colombe Blanche Services : base de données de l'administration du site
-- À exécuter une seule fois dans Supabase > SQL Editor

create table if not exists public.admins (
  email text primary key,
  added_at timestamptz not null default now()
);

create table if not exists public.site_state (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by text
);

insert into public.site_state (id, data) values (1, '{}'::jsonb) on conflict (id) do nothing;
insert into public.admins (email) values ('elieinkamba@gmail.com') on conflict (email) do nothing;

alter table public.admins enable row level security;
alter table public.site_state enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- Contenu du site : lisible par tous, modifiable par les administrateurs seulement
grant select on public.site_state to anon, authenticated;
grant update on public.site_state to authenticated;
drop policy if exists "lecture publique" on public.site_state;
create policy "lecture publique" on public.site_state for select to anon, authenticated using (true);
drop policy if exists "mise a jour admin" on public.site_state;
create policy "mise a jour admin" on public.site_state for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Liste des administrateurs : visible et modifiable par les administrateurs seulement
grant select, insert, delete on public.admins to authenticated;
drop policy if exists "admins lisent" on public.admins;
create policy "admins lisent" on public.admins for select to authenticated using (public.is_admin());
drop policy if exists "admins ajoutent" on public.admins;
create policy "admins ajoutent" on public.admins for insert to authenticated with check (public.is_admin());
drop policy if exists "admins retirent" on public.admins;
create policy "admins retirent" on public.admins for delete to authenticated using (public.is_admin());

-- Photos : dossier public en lecture, envoi et suppression par les administrateurs
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "media envoi admin" on storage.objects;
create policy "media envoi admin" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media suppression admin" on storage.objects;
create policy "media suppression admin" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- Chiffre d'affaires : visible et modifiable uniquement par les administrateurs
create table if not exists public.revenus (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  pole text,
  client text,
  libelle text,
  montant numeric(14,2) not null check (montant >= 0),
  devise text not null default 'USD' check (devise in ('USD', 'CDF')),
  created_at timestamptz not null default now(),
  created_by text
);
alter table public.revenus enable row level security;
revoke all on public.revenus from anon;
grant select, insert, update, delete on public.revenus to authenticated;
create policy "revenus admin" on public.revenus for all to authenticated using (public.is_admin()) with check (public.is_admin());
