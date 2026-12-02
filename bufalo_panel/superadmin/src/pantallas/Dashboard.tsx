/**
 * ═══════════ DASHBOARD GLOBAL (solo diseño) ═══════════
 *
 *  HOY · todas las sucursales            [↻ Actualizar todas]   datos al 14:32
 *  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
 *  │ Ventas   │ │ Gastos   │ │ Saldo    │ │ Pedidos  │      ← suma de la "fecha de hoy" de CADA sucursal
 *  │ Bs 0,00  │ │ Bs 0,00  │ │ Bs 0,00  │ │ 0        │        (zona horaria propia; ver Resumen del panel del dueño)
 *  └──────────┘ └──────────┘ └──────────┘ └──────────┘
 *
 *  ALERTAS (cada chip filtra la lista de abajo; el número es clicable)
 *  [● Sin conexión 2] [● No respaldó hoy 3] [● Recibos NO coinciden 1] [● Subidas fallidas 0] [● Pendientes de vincular 1]
 *
 *  SUCURSALES  (tarjeta por sucursal, ordenadas: primero las que tienen alerta)
 *  ┌──────────────────────────────────────────┐
 *  │ Búfalo Centro            [En línea]       │  chip: En línea / Sin conexión / Pendiente de vincular /
 *  │ Bs 1.240,00   32 pedidos · gastos Bs 180  │        Suspendida / Archivada
 *  │ Datos al 14:32 · último latido hace 3 min │
 *  │ [↻ Actualizar]            [Abrir →]       │
 *  └──────────────────────────────────────────┘
 *
 *  COMPARATIVO 30 DÍAS: gráfico SVG de líneas, una por sucursal (mismo componente GraficoDias del panel del dueño,
 *  extendido a varias series). Selector: ventas | gastos | saldo | pedidos.
 *
 *  ORDEN → "Actualizar todas" crea una orden por sucursal vinculada y en línea; las desconectadas se
 *  omiten y se listan ("2 sin conexión: se actualizarán al volver"). Barra de progreso: n de m listas.
 *
 * DATOS (todo lectura vía RLS con `is_super_admin()`, ver nube/):
 *   v_estado_sucursales · v_caja_dia · recibos_nube (coincide_tablet) · subidas (estado='fallida') · comandos
 * REGLAS
 *   - Una sucursal que no respaldó hoy muestra "Aún sin datos hoy", NO "Bs 0" (evita confundir con "sin ventas").
 *   - Archivadas no suman en "Hoy"; sí aparecen en el filtro "Archivadas".
 *   - Auto-refresco de la pantalla cada 60 s (solo relee la nube; NO manda órdenes a las tablets por sí solo).
 */
export {};
