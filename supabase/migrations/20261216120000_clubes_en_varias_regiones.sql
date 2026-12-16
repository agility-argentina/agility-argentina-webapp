-- Un club puede estar en más de una región (ej. SD, en Santa Fe y Cuyo):
-- clubes.region_id pasa a una tabla intermedia.
create table clubes_regiones (
  club_id uuid not null references clubes(id) on delete cascade,
  region_id uuid not null references regiones(id),
  primary key (club_id, region_id)
);

insert into clubes_regiones (club_id, region_id)
select id, region_id from clubes;

alter table clubes_regiones enable row level security;
create policy "regiones de clubes son publicas" on clubes_regiones for select using (true);
create policy "admin administra regiones de clubes" on clubes_regiones for all
  using (rol_actual() = 'admin') with check (rol_actual() = 'admin');
grant select on clubes_regiones to anon;
grant select, insert, update, delete on clubes_regiones to authenticated;
grant all on clubes_regiones to service_role;

-- Hay que borrar la columna: con los dos caminos entre clubes y regiones,
-- la API rechaza `clubes(regiones(nombre))` por ambiguo.
alter table clubes drop column region_id;

-- La ciudad no se usa por ahora: se vacía y queda opcional. La columna se
-- conserva por si más adelante se quiere volver a mostrar.
alter table clubes alter column ciudad drop not null;
update clubes set ciudad = null;

-- Usuario de Instagram, sin @ ni URL. Null = todavía no lo tenemos.
alter table clubes add column instagram text
  check (instagram ~ '^[A-Za-z0-9._]{1,30}$');

-- Permite que seed.sql se pueda correr más de una vez sin duplicar.
alter table clubes add constraint clubes_nombre_unique unique (nombre);
