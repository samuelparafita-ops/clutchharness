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
  contactada boolean not null default false,
  notas text
);
alter table public.solicitudes enable row level security;
revoke all on public.solicitudes from anon, authenticated;
grant insert (nombre, telefono, correo, dedicacion, atletas, quita_tiempo, acepta) on public.solicitudes to anon;
create policy "La web solo añade" on public.solicitudes for insert to anon with check (acepta);

-- Llamada diaria desde Vercel: el plan gratuito pausa los proyectos sin actividad.
create function public.latido() returns integer language sql stable set search_path = '' as 'select 1';
revoke all on function public.latido() from public, authenticated;
grant execute on function public.latido() to anon;
