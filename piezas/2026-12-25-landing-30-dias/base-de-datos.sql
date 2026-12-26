-- Proyecto de Supabase: clutch-solicitudes (organización Built From Health). Ya aplicado.
create table public.solicitudes (
  id bigint generated always as identity primary key,
  creada timestamptz not null default now(),
  nombre text not null check (length(btrim(nombre)) between 3 and 120),
  telefono text not null check (telefono ~ '^\+?[0-9 ().-]{9,24}$'),
  correo text not null check (length(correo) <= 200 and correo ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  dedicacion text not null check (dedicacion in ('Fisio','Preparador físico','Readaptador','Clínica o centro','Otro')),
  atletas text not null check (atletas in ('Menos de 10','De 10 a 30','De 31 a 60','Más de 60')),
  quita_tiempo text check (length(quita_tiempo) <= 1000),
  acepta boolean not null check (acepta),
  contactada boolean not null default false
);
alter table public.solicitudes enable row level security;
revoke all on public.solicitudes from anon, authenticated;
grant insert (nombre, telefono, correo, dedicacion, atletas, quita_tiempo, acepta) on public.solicitudes to anon;
create policy "La web solo añade" on public.solicitudes for insert to anon with check (acepta);

-- Llamada diaria desde Vercel: el plan gratuito pausa los proyectos sin actividad.
create function public.latido() returns integer language sql stable set search_path = '' as 'select 1';
revoke all on function public.latido() from public, authenticated;
grant execute on function public.latido() to anon;

-- Quién puede entrar al panel. El esquema privado no se expone por la API.
create schema privado;
create table privado.administradores (correo text primary key check (correo = lower(correo)));
insert into privado.administradores values ('beclutch.app@gmail.com');

create function privado.es_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join privado.administradores a on a.correo = lower(u.email)
    where u.id = auth.uid() and u.email_confirmed_at is not null
  )
$$;
revoke all on function privado.es_admin() from public;
grant usage on schema privado to authenticated;
grant execute on function privado.es_admin() to authenticated;

grant select, delete, update (contactada) on public.solicitudes to authenticated;
create policy "El panel lee" on public.solicitudes for select to authenticated using ((select privado.es_admin()));
create policy "El panel marca contactadas" on public.solicitudes for update to authenticated
  using ((select privado.es_admin())) with check ((select privado.es_admin()));
create policy "El panel elimina" on public.solicitudes for delete to authenticated using ((select privado.es_admin()));
