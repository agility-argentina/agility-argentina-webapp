-- La política "club actualiza, admin aprueba o rechaza" deja que el club
-- cambie cualquier columna de su libreta, incluido `estado`: podía aprobarse
-- sola desde la API. Este trigger hace que todo lo que escribe un club quede
-- pendiente de revisión del CEA, y que la ruta del archivo sea de su carpeta.
create or replace function libreta_cambio_del_club()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  -- Sin usuario = service role o conexión directa (scripts, SQL editor).
  if auth.uid() is null or rol_actual() = 'admin' then
    return new;
  end if;

  if new.archivo_path is not null
     and split_part(new.archivo_path, '/', 1) is distinct from club_actual()::text then
    raise exception 'El archivo de la libreta tiene que estar en la carpeta del club.';
  end if;

  new.estado := 'pendiente';
  new.enviada_en := now();
  new.revisada_en := null;
  new.revisada_por := null;
  new.motivo_rechazo := null;
  return new;
end
$$;

create trigger libreta_cambio_del_club
  before insert or update on libretas_sanitarias
  for each row execute function libreta_cambio_del_club();
