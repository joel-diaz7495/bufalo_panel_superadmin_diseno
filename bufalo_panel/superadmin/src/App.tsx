/**
 * ═══════════ SUPER ADMIN · App.tsx — ESTRUCTURA GENERAL (solo diseño) ═══════════
 *
 * LAYOUT (escritorio primero; en celular el menú pasa a barra inferior de 4 íconos + "Más")
 *
 *  ┌────────────────────────────────────────────────────────────────────────────┐
 *  │ 🐃 Búfalo · SUPER ADMIN        [🔎 buscar sucursal/usuario]   correo ▾  Salir │
 *  ├───────────┬────────────────────────────────────────────────────────────────┤
 *  │ Resumen   │                                                                │
 *  │ Sucursales│                 (contenido de la pantalla activa)              │
 *  │ Auditoría │                                                                │
 *  │ Admins    │                                                                │
 *  │ Órdenes   │                                                                │
 *  │ Ajustes   │                                                                │
 *  └───────────┴────────────────────────────────────────────────────────────────┘
 *  Banda ROJA fija arriba mientras el super admin esté en modo "Ver como…" (ver Administradores.tsx).
 *
 * RUTAS por hash (igual que el panel del dueño; no necesita reglas de reescritura):
 *   #/                      Dashboard
 *   #/sucursales            lista     · #/sucursales/nueva  asistente de alta
 *   #/s/<id>/<pestaña>      detalle   · pestañas: hoy | ventas | gastos | usuarios | respaldos | vinculacion | auditoria
 *   #/auditoria             línea de tiempo global
 *   #/admins                administradores
 *   #/ordenes               cola de órdenes a tablets (estado, quién, resultado)
 *   #/ajustes               umbral "sin conexión" (hoy 30 h), vencimientos de QR, zona horaria por defecto
 *
 * GUARDAS (en este orden)
 *   1. Sin sesión Google            → pantalla "Continuar con Google".
 *   2. Sesión pero correo NO está en `super_admins` y activo → "Sin acceso" (NO revelar que existe el panel).
 *   3. Acciones sensibles piden RECONFIRMAR: escribir el nombre de la sucursal o repetir login Google
 *      (suspender, archivar, rotar token, liberar instalación, quitar un super admin).
 *   4. Sesión con vencimiento corto (p. ej. 8 h); cerrar sesión inactiva a los 30 min.
 *
 * ESCRITURAS: NUNCA directo a tablas. Todo va a la Edge Function `admin` con el JWT del usuario
 * (ver ../nube/SUPABASE_DISENO.sql). La función valida super_admin, ejecuta y escribe auditoría_plataforma.
 *
 * ESTADOS GLOBALES DE UI (todas las pantallas): cargando · vacío con texto de ayuda · error con "Reintentar"
 * · "datos al hh:mm" visible siempre que se muestren cifras · modo "solo lectura" si falla la Edge Function.
 *
 * VISUAL: mismo lenguaje que el panel del dueño (tarjetas, etiquetas verde/rojo/gris, marrón #8a3b12)
 * pero con acento distinto (p. ej. azul oscuro) para que NUNCA se confunda con el panel del dueño.
 */
export {};
