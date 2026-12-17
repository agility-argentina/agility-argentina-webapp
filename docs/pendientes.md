# Pendientes

## Infraestructura gratis (evitar Supabase Pro)

Decisión (14/11/2026): quedarse en los planes free de Supabase y Vercel. Supabase
Pro (~US$25/mes) es caro para la federación; lo que lo justificaba se resuelve así:

1. **Que Supabase no pause el proyecto.** El plan free lo pausa tras 7 días sin
   actividad. Un cron diario de Vercel (Hobby lo permite) que pegue a una ruta de
   la app que haga una consulta chica a la base.
2. **Backups propios.** GitHub Action programada (semanal) con `supabase db dump`,
   encriptado con una clave guardada como secret del repo (la base tiene DNIs y
   mails). Las fotos de libretas no entran en el dump; por ahora no se respaldan.
3. **Comprimir las libretas al subirlas** (de ~3 MB a ~200–300 KB) para que el
   storage del plan free dure.

Vercel Hobby es solo para uso no comercial: si el sitio empieza a cobrar algo
(inscripciones, aranceles), revisar si corresponde Vercel Pro.

## Dominio

Hecho (02/12/2026): `agilityargentina.com.ar` comprado en nic.ar (vence 21/11/2027),
delegado a Vercel DNS (`ns1/ns2.vercel-dns.com`). La dirección principal es
`https://www.agilityargentina.com.ar`; la que no tiene www redirige a esa. La Site
URL de Supabase Auth apunta a la de www, y las Redirect URLs incluyen las dos
direcciones y `http://localhost:3000/**`.

Falta:

- Mails con Resend (free: 3.000/mes, 100/día) para el botón "Enviar recordatorio
  a los clubes involucrados" del modal de vacunas por vencer, que hoy no envía nada.
  Los registros DNS que pida Resend se cargan en Vercel (Settings → Domains).

"Olvidé mi contraseña": hecho y probado (03/12/2026). Supabase manda el mail por
el SMTP de Resend; la plantilla "Reset Password" apunta a `/auth/confirm`.

## App: funcionalidades

Ordenadas por prioridad. Las marcadas con "Reglamento" salen de los artículos 54
y 55, que la federación se compromete a cumplir. La revisión es del 16/12/2026.

### 1. Arreglos antes de dar cuentas a los grupos
- Un grupo puede aprobarse su propia libreta: la web no lo ofrece, pero la
  política de `libretas_sanitarias` le deja cambiar `estado`. Que solo el admin
  pueda tocar estado, revisión y motivo de rechazo.
- Corregir solo las fechas de la antirrábica sin subir otro archivo no se guarda
  y no avisa (`guardarDupla` las guarda solo junto con el archivo).
- Cuando el CEA rechaza una libreta, el grupo ve "Sin validar" pero no el motivo.
- "Vacunas por vencer" del admin incluye perros dados de baja.

### 2. Gestión de duplas (Reglamento 54.1 y 54.5)
- Que el grupo pueda dar de baja y reactivar un perro: hoy no hay cómo, y el
  reglamento pide los datos siempre actualizados.
- Alta de un perro nuevo que pide el Número de Agility en el mismo paso. Hoy hay
  que cargarlo en G0 y después editarlo a G1.
- Que el admin pueda corregir un nº de registro mal cargado (desde el modal "Ver").
- Mostrar un error cuando falla una consulta en los paneles, en vez de quedar vacíos.

### 3. Cuentas de representantes (Reglamento 54.1 y 55)
- Una sola cuenta por grupo (hoy la base permite varias) y guardar quién es el
  representante (nombre, mail; art. 5 inc. j).
- Crear las cuentas de los 11 grupos que faltan: hace falta el mail de cada
  representante. Revisar el script `provision-test-accounts.mjs` para esto.
- Cambio de representante sin perder los datos del grupo.
- Apagar el registro abierto de Supabase ("Allow new users to sign up").

### 4. Vacunas (Reglamento 54.2, art. 11.3)
- Hacer obligatorios el comprobante y el vencimiento (hoy se puede guardar sin).
- Definir qué pasa con las aprobadas sin vencimiento, que nunca vencen.
- Falta el art. 11.3: si exige otras vacunas además de la antirrábica, hay que
  poder cargar varias por perro.
- Una libreta nueva pendiente de revisión reemplaza a la anterior vigente.

### 5. Avisos por mail (Reglamento 54.3)
- Mail al representante cuando una vacuna está por vencer y cuando venció.
  Resend (el SMTP ya está configurado en Supabase) + cron diario de Vercel, el
  mismo que evita que Supabase se pause.
- Activar el botón "Enviar recordatorio a los clubes involucrados" del admin.

### 6. Declaración Jurada de Salud (Reglamento 54.2, art. 43)
- No existe. Es por integrante del grupo, no por perro: hoy el guía es solo un
  nombre dentro de cada dupla.
- A definir: si se sube firmada o se completa en la web, cada cuánto se renueva
  y quién la puede ver (son datos de salud).

### 7. Grupos en falta (Reglamento 54.4)
- Vista del CEA con los grupos en falta: vacunas o DDJJ vencidas, y perros sin
  comprobante cargado.
- A definir: si hay días de gracia y si el apercibimiento lo envía la web.

### 8. Pase de grado
- A definir con la federación. En el panel admin ya está la pestaña "Próximamente".

### Pendiente de la federación
- Artículos 5 inc. j, 11.2, 11.3 y 43.
- Plazo del 54.4, formato y renovación de la DDJJ, quién envía el apercibimiento.
