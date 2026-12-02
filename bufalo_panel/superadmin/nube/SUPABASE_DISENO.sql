-- ═══════════════════════════════════════════════════════════════════════════════════════
-- SUPER ADMIN · DISEÑO DE BASE DE DATOS Y FUNCIONES (SOLO COMENTARIOS — NO EJECUTAR)
-- Se apoya en 20261111000000_bufalo_esquema_v2.sql. Nombres sugeridos; ajustar al implementar.
-- ═══════════════════════════════════════════════════════════════════════════════════════

-- 1) NUEVAS TABLAS
--  super_admins(email pk lower, nombre, activo, creado_en, ultimo_acceso)
--      Por ENCIMA de organizaciones (admins.organizacion_id es not null; el super admin no pertenece a una).
--  vinculaciones(id uuid, sucursal_id, tipo 'sucursal'|'admin_inicial'|'restablecer_admin',
--      codigo_hash text (SHA-256 del código del QR), pin_hash text (SHA-256 del código de 6 dígitos),
--      nombre_admin text null, expira_en timestamptz, usado_en null, usado_por_instalacion uuid null,
--      intentos int default 0, revocada bool default false, creado_por email, creado_en)
--      Código del QR: ≥128 bits aleatorios; nunca en claro en la base; un solo uso; regenerar revoca el anterior.
--  comandos(id uuid, sucursal_id, tipo text, parametros jsonb, estado 'pendiente'|'tomada'|'lista'|'fallida'|'vencida',
--      creado_por email, creado_en, expira_en (creado_en + 2 min para refrescar), tomada_en, terminada_en,
--      resultado jsonb, motivo text)
--      Tipos permitidos (lista CERRADA): refrescar_hoy, refrescar_mes, resubir_periodo, desactivar_usuario,
--      revocar_dispositivo, restablecer_admin. Cualquier otro → la tablet lo rechaza.
--  auditoria_plataforma(id bigint identity, email, accion, sucursal_id null, antes jsonb, despues jsonb,
--      ip, agente, creado_en)  -- SOLO INSERT: sin políticas ni permisos de UPDATE/DELETE.

-- 2) COLUMNAS NUEVAS EN sucursales
--  estado text check in (borrador, pendiente_vinculacion, vinculada, activa, suspendida, archivada)
--  notas text · version_app text (la tablet la manda en el latido) · vinculada_en · archivada_en
--  Relación con `activa` actual: activa = estado in ('vinculada','activa'). Mantener ambas coherentes por trigger.
--  ¡CUIDADO! `on delete cascade` de sucursales borra TODO el histórico: el panel nunca hace DELETE; solo archiva.

-- 3) PERMISOS DE LECTURA PARA EL SUPER ADMIN
--  función is_super_admin() stable security definer: email del JWT ∈ super_admins activos.
--  fn_mis_sucursales() debe devolver TODAS las sucursales si is_super_admin() (o políticas aparte con OR).
--  token_hash e instalacion_id siguen SIN columna visible para authenticated (como hoy).
--  Vistas nuevas (security_invoker): v_pedidos_detalle (pedido + nombre de quien creó/cobró),
--  v_gastos_detalle (+ nombre de usuario), v_auditoria_global (auditoria ∪ auditoria_plataforma),
--  v_estado_sucursales ampliada (estado, version_app, última orden, ¿hay subida fallida?).

-- 4) EDGE FUNCTION `admin`  (verify_jwt = TRUE; el navegador manda el JWT de Google)
--  Flujo de cada acción: validar JWT → is_super_admin → validar parámetros → ejecutar con service_role →
--  escribir auditoria_plataforma → responder. El navegador NUNCA recibe service_role ni token_hash.
--  Acciones:
--   crear_sucursal · editar_sucursal · cambiar_estado (suspender/reactivar/archivar)
--   generar_qr(sucursal_id, tipo, nombre_admin?) → devuelve código del QR + código de 6 dígitos UNA vez
--   revocar_vinculacion · rotar_token · liberar_instalacion
--   invitar_admin · cambiar_rol_admin · asignar_sucursales · desactivar_admin
--   invitar_super_admin · desactivar_super_admin (regla: siempre ≥2 activos)
--   crear_orden(sucursal_id, tipo, parametros, motivo?) (una pendiente por sucursal)
--   ver_como_inicio / ver_como_fin
--  Límites de uso (rate limit) por correo; reconfirmación reciente para las sensibles.

-- 5) NUEVAS ACCIONES EN LA FUNCIÓN `respaldo` (las llama la TABLET con su token, como hoy)
--   canjear_vinculacion(sucursal_id, codigo, pin6, instalacion_id, nombre_dispositivo)
--        → valida hash/vencimiento/intentos, registra instalacion_id, genera token (fn_generar_token_sucursal),
--          marca usado, estado = vinculada, devuelve token + zona horaria + opción de menú inicial.
--   pendientes()            → órdenes de esta sucursal en estado pendiente y no vencidas (la tablet pregunta cada ~30 s)
--   resultado_orden(id, ok, detalle)  → cierra la orden
--   canjear_admin_inicial(codigo, pin6, nombre_creado)  → registra "admin inicial creado" (SIN PIN) y activa la sucursal
--   latido: ampliar para recibir version_app.
--  Códigos de error nuevos: BF410 CODIGO_VENCIDO · BF411 CODIGO_INVALIDO · BF412 DEMASIADOS_INTENTOS · BF413 ORDEN_NO_PERMITIDA.

-- 6) TAREAS PROGRAMADAS (pg_cron; hoy están comentadas en el esquema)
--   fn_limpiar_subidas_viejas (diaria) · fn_detectar_sucursales_sin_conexion (diaria)
--   NUEVA: vencer órdenes (cada minuto: pendiente/tomada con expira_en pasado → 'vencida')
--   NUEVA: vencer vinculaciones (marcar expiradas) y purgar las usadas con >30 días.

-- 7) CHECKLIST DE SEGURIDAD
--   [ ] Probar con un correo que NO esté en super_admins: no ve nada y la Edge Function responde 403.
--   [ ] Probar que un admin normal no puede llamar a `admin` ni leer vinculaciones/comandos.
--   [ ] Ningún secreto (token, código, PIN) en logs, auditoría ni respuestas posteriores a la primera.
--   [ ] Servir el panel con CSP y cabeceras (Cloudflare Pages/Vercel); NO GitHub Pages para esta app.
--   [ ] Activar verificación en dos pasos en las cuentas Google de los super admins.
