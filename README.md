# Búfalo — Panel Super Administrador (diseño)

Repositorio de **diseño** del panel de super administrador de Búfalo, más un **prototipo visual estático** para recorrerlo en el navegador.

**Ver el prototipo:** https://joel-diaz7495.github.io/bufalo_panel_superadmin_diseno/

> El prototipo usa datos de ejemplo y **no** conecta a Supabase ni ejecuta acciones reales.

## Qué contiene

- `index.html` + `assets/` — prototipo visual navegable (HTML/CSS/JS sin build).
  - Resumen global, Sucursales, Alta de sucursal (asistente con QR), detalle de sucursal,
    Auditoría, Administradores, Órdenes y Ajustes.
- `bufalo_panel/superadmin/` — la **especificación de diseño** original (archivos comentados, sin lógica):
  - `LEEME.md` — principios, estados de sucursal, fases y mapa de archivos.
  - `src/App.tsx` — estructura, rutas, guardas y menú.
  - `src/pantallas/*.tsx` — Dashboard, AltaSucursal, Sucursal, Auditoria, Administradores.
  - `nube/SUPABASE_DISENO.sql` — tablas, políticas y Edge Function `admin`.
  - `tablet/APP_SERVIDOR_DISENO.md` — cambios en la app servidor.
- `bufalo_panel/panel/` — copia del panel del dueño (solo lectura) como referencia del lenguaje visual.

## Principios del diseño

1. La tablet es la fuente de verdad de lo operativo; el super admin no edita pedidos, precios, menú ni inventario.
2. Los PIN nunca salen de la tablet.
3. `service_role` solo vive dentro de Edge Functions.
4. Ninguna sucursal se borra: se archiva.
5. Toda acción del super admin queda en `auditoria_plataforma`.
6. Los secretos (token de sucursal, códigos de vinculación) se muestran una vez; en la base solo hay hash.

## Publicación

GitHub Pages, rama `main`, raíz del repositorio. Para actualizar el prototipo, edita `index.html` y `assets/` y haz push a `main`.
