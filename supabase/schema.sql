-- Enable UUID generation
create extension if not exists pgcrypto;

-- Administradores
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  nombre varchar(80) not null,
  apellido varchar(80) not null,
  correo_electronico varchar(255) not null unique,
  password_text text not null,
  created_at timestamptz not null default now()
);

-- Webinars
create table if not exists public.webinars (
  id uuid primary key default gen_random_uuid(),
  titulo varchar(120) not null,
  descripcion text not null,
  fecha date not null,
  hora time not null,
  nombre_ponente varchar(180) not null,
  created_at timestamptz not null default now(),
  constraint webinars_titulo_len check (char_length(trim(titulo)) between 18 and 120),
  constraint webinars_titulo_words check (
    array_length(regexp_split_to_array(trim(titulo), '\\s+'), 1) between 3 and 12
  )
);

-- Datos de ejemplo para administradores
insert into public.admins (nombre, apellido, correo_electronico, password_text)
values
  ('Ana', 'Paredes', 'ana.paredes@sipremo.org', 'Admin123!'),
  ('Luis', 'Gonzalez', 'luis.gonzalez@sipremo.org', 'Admin123!'),
  ('María', 'Torres', 'maria.torres@sipremo.org', 'Admin123!')
on conflict (correo_electronico) do nothing;

-- Datos de ejemplo para webinars
insert into public.webinars (titulo, descripcion, fecha, hora, nombre_ponente)
values
  ('Inteligencia Artificial aplicada a banca', 'Exploración práctica de casos de uso de IA en servicios financieros.', '2026-06-13', '11:00', 'Ángel Reyes'),
  ('Analítica avanzada para decisiones estratégicas', 'Herramientas para convertir datos en decisiones de negocio.', '2026-06-20', '16:00', 'Laura Medina'),
  ('Ciberseguridad y prevención de fraude digital', 'Buenas prácticas para reducir riesgos en entornos financieros.', '2026-06-27', '09:30', 'Carlos Vega')
on conflict do nothing;

-- Políticas básicas: por ahora el acceso será vía service role desde el backend.
alter table public.admins enable row level security;
alter table public.webinars enable row level security;
