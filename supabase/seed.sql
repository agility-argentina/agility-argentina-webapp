-- Datos públicos y estables: regiones y directorio de clubes homologados
-- (esto se muestra tal cual en el portal público, no hay nada sensible).
-- Los datos de personas/duplas van aparte, en seed.local.sql (no versionado).
--
-- Se puede correr varias veces: agrega lo que falta y actualiza los Instagram.
-- Para aplicarlo a mano: supabase db query --file supabase/seed.sql --linked

insert into regiones (nombre) values
  ('Buenos Aires'),
  ('Cuyo'),
  ('Santa Fe'),
  ('Sur')
on conflict (nombre) do nothing;

-- Instagram va sin @ (null si no lo tenemos).
insert into clubes (nombre, instagram) values
  ('Agility Buenos Aires', 'agilitybuenosaires'),
  ('Revamp Agility',       'revamp.agility'),
  ('Hakuna Matata',        'hakunamatataagility'),
  ('Tibor',                'agility.tibor'),
  ('Pucará',               'agilitypucara'),
  ('La Jauría',            'lajauriaescuela'),
  ('Quinto Elemento',      'quintoelemento.agility'),
  ('Agility Santa Fe',     'agilitysantafe'),
  ('SD',                   'sd.agility'),
  ('Cross Agility',        'crossagility'),
  ('Cure Agility',         'cureagility'),
  ('Ceacan',               'ceacanagility')
on conflict (nombre) do update
  set instagram = coalesce(excluded.instagram, clubes.instagram);

-- Un club puede estar en más de una región (SD).
insert into clubes_regiones (club_id, region_id)
select c.id, r.id
from (values
  ('Agility Buenos Aires', 'Buenos Aires'),
  ('Revamp Agility',       'Buenos Aires'),
  ('Hakuna Matata',        'Buenos Aires'),
  ('Tibor',                'Buenos Aires'),
  ('Pucará',               'Buenos Aires'),
  ('La Jauría',            'Buenos Aires'),
  ('Quinto Elemento',      'Buenos Aires'),
  ('Agility Santa Fe',     'Santa Fe'),
  ('SD',                   'Santa Fe'),
  ('SD',                   'Cuyo'),
  ('Cross Agility',        'Cuyo'),
  ('Cure Agility',         'Cuyo'),
  ('Ceacan',               'Sur')
) as v(club, region)
join clubes c on c.nombre = v.club
join regiones r on r.nombre = v.region
on conflict do nothing;
