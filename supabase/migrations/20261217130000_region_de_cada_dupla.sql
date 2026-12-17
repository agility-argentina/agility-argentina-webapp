-- Cada dupla corre por una región. En un club con varias (SD) se elige al
-- darla de alta; con una sola, es la del club. La clave foránea compuesta
-- garantiza que sea una región del club.
alter table duplas add column region_id uuid;

update duplas d
set region_id = cr.region_id
from clubes_regiones cr
where cr.club_id = d.club_id
  and (select count(*) from clubes_regiones x where x.club_id = d.club_id) = 1;

-- Si falla acá, hay duplas de un club con varias regiones: asignarles la
-- región a mano antes de volver a correr la migración.
alter table duplas alter column region_id set not null;

alter table duplas
  add constraint duplas_region_del_club
  foreign key (club_id, region_id) references clubes_regiones (club_id, region_id);
