/* Búfalo · Panel Super Admin — prototipo visual de diseño.
   Datos de ejemplo. No conecta a Supabase ni ejecuta acciones reales. */

(function () {
  "use strict";

  // ── Iconos (SVG simple, sin dependencias) ──────────────────────────────────
  const ICONS = {
    resumen: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sucursales: '<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/>',
    auditoria: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    admins: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M17 14a5 5 0 0 1 4 5"/>',
    ordenes: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.6 15H2a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6V4a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 19.4 9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5.9z"/>',
    diseno: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function icon(name, size) {
    const s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>';
  }

  // ── Datos de ejemplo ───────────────────────────────────────────────────────
  const SUCURSALES = [
    { id: "centro", nombre: "Búfalo Centro", tipo: "Restaurante", estado: "activa", ventas: 1240.0, pedidos: 32, gastos: 180.0, latido: "hace 3 min", respaldoHoy: true, zona: "America/La_Paz" },
    { id: "sur", nombre: "Búfalo Sur", tipo: "Restaurante", estado: "activa", ventas: 980.5, pedidos: 27, gastos: 140.0, latido: "hace 11 min", respaldoHoy: true, zona: "America/La_Paz" },
    { id: "norte", nombre: "Búfalo Norte", tipo: "Cafetería", estado: "suspendida", ventas: 0, pedidos: 0, gastos: 0, latido: "hace 2 días", respaldoHoy: false, zona: "America/La_Paz" }
  ];
  const ESTADO = {
    activa: { label: "Activa", clase: "verde" },
    pendiente_vinculacion: { label: "Pendiente de vincular", clase: "ambar" },
    suspendida: { label: "Suspendida", clase: "gris" },
    archivada: { label: "Archivada", clase: "gris" },
    vinculada: { label: "Vinculada", clase: "azul" }
  };

  const VENTAS = [
    { n: "0123", hora: "13:05", tipo: "Mesa", estado: "Pagado", metodo: "Mixto", total: 128, desc: 10, creo: "Ana", cobro: "Luis" },
    { n: "0122", hora: "12:48", tipo: "Para llevar", estado: "Pagado", metodo: "Efectivo", total: 46, desc: 0, creo: "Ana", cobro: "Luis" },
    { n: "0121", hora: "12:30", tipo: "Delivery", estado: "Pagado", metodo: "QR", total: 72.5, desc: 0, creo: "Marco", cobro: "Marco" },
    { n: "0120", hora: "12:12", tipo: "Mesa", estado: "Cancelado", metodo: "—", total: 35, desc: 0, creo: "Ana", cobro: "—" },
    { n: "0119", hora: "11:55", tipo: "Mesa", estado: "Pagado", metodo: "Tarjeta", total: 90, desc: 5, creo: "Luis", cobro: "Luis" }
  ];
  const GASTOS = [
    { fecha: "02/12", detalle: "Compra de verduras", monto: 85, cargo: "Luis", compro: "Mercado", adelanto: "No", offline: "No" },
    { fecha: "02/12", detalle: "Gas", monto: 40, cargo: "Ana", compro: "Distribuidora", adelanto: "Sí", offline: "Sí" },
    { fecha: "01/12", detalle: "Limpieza", monto: 55, cargo: "Marco", compro: "Tienda", adelanto: "No", offline: "No" }
  ];
  const PRODUCTOS = [
    { nombre: "Hamburguesa clásica", variante: "Doble", unidades: 84, bruto: 1260 },
    { nombre: "Silpancho", variante: "Normal", unidades: 61, bruto: 915 },
    { nombre: "Limonada", variante: "Grande", unidades: 58, bruto: 377 },
    { nombre: "Pique macho", variante: "Para 2", unidades: 33, bruto: 990 }
  ];
  const USUARIOS = [
    { nombre: "Luis Pérez", rol: "administrador", activo: true, actividad: "hace 3 min" },
    { nombre: "Ana Quispe", rol: "cajero", activo: true, actividad: "hace 12 min" },
    { nombre: "Marco Rojas", rol: "mesero", activo: true, actividad: "hace 1 h" },
    { nombre: "Sofía Vega", rol: "mesero", activo: false, actividad: "hace 20 días" }
  ];
  const RECIBOS = [
    { periodo: "2026-12-02", tipo: "Día", recibido: "02/12 23:04", coincide: true },
    { periodo: "2026-12-01", tipo: "Día", recibido: "01/12 23:12", coincide: true },
    { periodo: "2026-11", tipo: "Mes", recibido: "30/11 23:40", coincide: false }
  ];
  const AUDITORIA = [
    { fecha: "02/12 14:05", sucursal: "Centro", quien: "Luis (cajero)", origen: "Tablet", accion: "cobrar_pedido", detalle: "#0123 mixto Bs 128" },
    { fecha: "02/12 13:50", sucursal: "—", quien: "tu@gmail.com", origen: "Plataforma", accion: "crear_sucursal", detalle: '"Búfalo Sur"' },
    { fecha: "02/12 13:12", sucursal: "Centro", quien: "Ana (cajera)", origen: "Tablet", accion: "cancelar_pedido", detalle: "#0120 Bs 35 · motivo: cliente se fue" },
    { fecha: "02/12 12:58", sucursal: "Sur", quien: "Marco (mesero)", origen: "Tablet", accion: "crear_pedido", detalle: "#0098 mesa 4" },
    { fecha: "02/12 12:30", sucursal: "Centro", quien: "tu@gmail.com", origen: "Plataforma", accion: "orden_enviada", detalle: "refrescar_hoy → Centro" }
  ];
  const ORDENES = [
    { id: "ORD-1042", sucursal: "Centro", accion: "refrescar_hoy", estado: "Lista", creada: "14:30", resultado: "datos al 14:32" },
    { id: "ORD-1041", sucursal: "Sur", accion: "refrescar_hoy", estado: "Tomada", creada: "14:29", resultado: "subiendo…" },
    { id: "ORD-1040", sucursal: "Norte", accion: "refrescar_hoy", estado: "Vencida", creada: "14:10", resultado: "la tablet no respondió" },
    { id: "ORD-1039", sucursal: "Centro", accion: "resubir_periodo", estado: "Lista", creada: "11:02", resultado: "recibo coincide" }
  ];
  const ADMINS = [
    { email: "dueno1@gmail.com", nombre: "Joel Díaz", rol: "dueno", sucursales: "Todas", activo: true, ultimo: "hace 2 h" },
    { email: "encargado.sur@gmail.com", nombre: "Carla M.", rol: "admin_sucursal", sucursales: "Sur", activo: true, ultimo: "ayer" },
    { email: "contadora@gmail.com", nombre: "Rosa P.", rol: "lectura", sucursales: "Centro, Sur", activo: true, ultimo: "hace 5 días" }
  ];

  // ── Utilidades ─────────────────────────────────────────────────────────────
  const Bs = (n) => "Bs " + n.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const chipEstado = (estado) => {
    const e = ESTADO[estado] || { label: estado, clase: "gris" };
    return '<span class="chip ' + e.clase + '"><span class="punto"></span>' + e.label + "</span>";
  };

  function lcg(seed) {
    let s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function serie(base, seed, spread) {
    const r = lcg(seed);
    const out = [];
    for (let i = 0; i < 30; i++) {
      const tendencia = i * (base * 0.01);
      out.push(Math.max(0, base + tendencia + (r() - 0.45) * spread));
    }
    return out;
  }

  function chartSVG() {
    const series = [
      { color: "#16324f", data: serie(210, 7, 90) },
      { color: "#8a3b12", data: serie(150, 19, 80) },
      { color: "#1f7a4d", data: serie(90, 31, 60) }
    ];
    const W = 620, H = 220, L = 42, R = 12, T = 14, B = 26;
    const max = Math.ceil(Math.max.apply(null, series.map((s) => Math.max.apply(null, s.data))) / 50) * 50;
    const x = (i) => L + (i / 29) * (W - L - R);
    const y = (v) => T + (1 - v / max) * (H - T - B);
    let g = "";
    for (let k = 0; k <= 4; k++) {
      const v = (max / 4) * k;
      const yy = y(v);
      g += '<line x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '" stroke="#e2e6ec" stroke-width="1"/>';
      g += '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10" fill="#667085">' + Math.round(v) + "</text>";
    }
    [0, 7, 14, 21, 29].forEach((i) => {
      g += '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="10" fill="#667085">' + (i + 1) + "</text>";
    });
    series.forEach((s) => {
      const pts = s.data.map((v, i) => x(i) + "," + y(v)).join(" ");
      g += '<polyline fill="none" stroke="' + s.color + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="' + pts + '"/>';
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="height:auto;display:block" role="img" aria-label="Comparativo de ventas últimos 30 días">' + g + "</svg>";
  }

  function qrHTML() {
    const n = 25;
    const r = lcg(20261202);
    let cells = "";
    const finder = (cx, cy) => {
      for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
        const px = cx + x, py = cy + y;
        if (px < 0 || py < 0 || px >= n || py >= n) continue;
        const borde = x === -1 || y === -1 || x === 7 || y === 7;
        const anillo = (x >= 0 && x <= 6 && y >= 0 && y <= 6) && (x === 0 || y === 0 || x === 6 || y === 6);
        const centro = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        const dark = !borde && (anillo || centro);
        // pintar después con mapa
        if (dark) cells += '<i class="b" data-x="' + px + '" data-y="' + py + '"></i>';
      }
    };
    // construir matriz
    const m = Array.from({ length: n }, () => new Array(n).fill(false));
    for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) if (r() > 0.55) m[yy][xx] = true;
    const pintarFinder = (cx, cy) => {
      for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
        const px = cx + x, py = cy + y;
        if (px < 0 || py < 0 || px >= n || py >= n) continue;
        const borde = x === -1 || y === -1 || x === 7 || y === 7;
        if (borde) { m[py][px] = false; continue; }
        const anillo = (x === 0 || y === 0 || x === 6 || y === 6);
        const centro = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        m[py][px] = anillo || centro;
      }
    };
    pintarFinder(0, 0); pintarFinder(n - 7, 0); pintarFinder(0, n - 7);
    cells = "";
    for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) cells += '<i class="' + (m[yy][xx] ? "b" : "") + '"></i>';
    return '<div class="qr" aria-label="QR de ejemplo">' + cells + "</div>";
  }

  // ── Estado de UI ───────────────────────────────────────────────────────────
  const ui = { paso: 1, verComo: false };

  // ── Estructura ─────────────────────────────────────────────────────────────
  const NAV = [
    { hash: "/", label: "Resumen", ic: "resumen", pref: "" },
    { hash: "/sucursales", label: "Sucursales", ic: "sucursales", pref: "sucursales" },
    { hash: "/auditoria", label: "Auditoría", ic: "auditoria", pref: "auditoria" },
    { hash: "/admins", label: "Admins", ic: "admins", pref: "admins" },
    { hash: "/ordenes", label: "Órdenes", ic: "ordenes", pref: "ordenes" },
    { hash: "/ajustes", label: "Ajustes", ic: "ajustes", pref: "ajustes" }
  ];

  function shell(active, contenido) {
    const nav = NAV.map((n) => {
      const on = n.pref === active || (n.pref === "" && active === "");
      return '<a href="#' + n.hash + '" class="' + (on ? "activo" : "") + '">' + icon(n.ic) + '<span class="lbl">' + n.label + "</span></a>";
    }).join("") +
      '<a href="#/diseno" class="' + (active === "diseno" ? "activo" : "") + '">' + icon("diseno") + '<span class="lbl">Diseño</span></a>';

    const banda = ui.verComo
      ? '<div class="banda-ver-como">MODO «VER COMO» · solo lectura · límite 15 min · <span>todo queda en auditoría</span> &nbsp; <a href="#/admins" style="text-decoration:underline">salir</a></div>'
      : "";

    return banda +
      '<div class="app">' +
      '<header class="cabecera">' +
      '<a class="marca" href="#/"><span class="emblem">B</span> Búfalo <small>· SUPER ADMIN</small></a>' +
      '<div class="buscador">' + icon("buscar", 16) + '<input placeholder="Buscar sucursal o usuario…" aria-label="Buscar"></div>' +
      '<span class="espacio"></span>' +
      '<span class="usuario"><b>tu@gmail.com</b> · Super admin</span>' +
      '<button class="boton chico fantasma" style="color:#fff" onclick="alert(\'Prototipo de diseño: la sesión real usa Google OAuth.\')">Salir</button>' +
      "</header>" +
      '<div class="cuerpo">' +
      '<nav class="menu">' + nav +
      '<div class="pie">Prototipo de diseño · datos de ejemplo<br>No conecta a Supabase</div>' +
      "</nav>" +
      '<main class="contenido">' + contenido + "</main>" +
      "</div></div>";
  }

  function titulo(h, sub, acciones) {
    return '<div class="fila-titulo"><div><h1>' + h + "</h1>" + (sub ? '<div class="sub">' + sub + "</div>" : "") + '</div><div class="acciones">' + (acciones || "") + "</div></div>";
  }

  // ── Pantallas ──────────────────────────────────────────────────────────────
  function pantallaDashboard() {
    const stats = [
      { k: "Ventas", v: Bs(4820.5), x: "Hoy · todas las sucursales" },
      { k: "Gastos", v: Bs(640.0), x: "Gastos diarios de hoy" },
      { k: "Saldo", v: Bs(4180.5), x: "Ventas − gastos diarios" },
      { k: "Pedidos", v: "138", x: "Pagados hoy" }
    ].map((s) => '<div class="tarjeta stat"><div class="etiqueta">' + s.k + '</div><div class="valor">' + s.v + '</div><div class="extra">' + s.x + "</div></div>").join("");

    const chips = [
      ["Sin conexión", 1, "rojo"], ["No respaldó hoy", 1, "ambar"], ["Recibos no coinciden", 0, "gris"],
      ["Subidas fallidas", 0, "gris"], ["Pendientes de vincular", 1, "azul"]
    ].map((c) => '<span class="chip ' + c[2] + '">' + c[0] + " <b>" + c[1] + "</b></span>").join("");

    const cards = SUCURSALES.map((s) => {
      const sinDatos = !s.respaldoHoy;
      return '<div class="tarjeta sucursal-card">' +
        '<div class="top"><h3>' + esc(s.nombre) + '</h3>' + chipEstado(s.estado) + "</div>" +
        '<div class="cifra">' + (sinDatos ? '<span style="color:#667085;font-size:16px">Aún sin datos hoy</span>' : Bs(s.ventas)) + "</div>" +
        '<div class="meta">' + (sinDatos ? "Sin respaldo de hoy" : s.pedidos + " pedidos · gastos " + Bs(s.gastos)) + "</div>" +
        '<div class="meta">Datos al 14:32 · último latido ' + esc(s.latido) + "</div>" +
        '<div class="barra-acciones"><button class="boton chico" onclick="alert(\'Crea una orden refrescar_hoy para esta tablet.\')">↻ Actualizar</button>' +
        '<a class="boton chico primario" href="#/s/' + s.id + '/hoy">Abrir →</a></div>' +
        "</div>";
    }).join("");

    return titulo("Resumen", "HOY · todas las sucursales", '<span class="sub">datos al 14:32</span><button class="boton primario" onclick="alert(\'Crea una orden por sucursal vinculada.\')">↻ Actualizar todas</button>') +
      '<div class="nota-disenno">Prototipo visual del diseño. Las cifras son de ejemplo; en producción la nube solo se actualiza cuando la tablet respalda o responde a una orden.</div>' +
      '<div class="grid stats">' + stats + "</div>" +
      '<div class="chips">' + chips + "</div>" +
      '<div class="grid sucursales-grid">' + cards + "</div>" +
      '<div class="tarjeta"><div style="display:flex;align-items:center;gap:12px;margin-bottom:6px"><h3 style="margin:0">Comparativo 30 días</h3>' +
      '<select class="filtros" style="margin-left:auto;padding:7px 10px;border:1px solid #e2e6ec;border-radius:8px"><option>Ventas</option><option>Gastos</option><option>Saldo</option><option>Pedidos</option></select></div>' +
      chartSVG() +
      '<div class="leyenda"><span><i style="background:#16324f"></i>Centro</span><span><i style="background:#8a3b12"></i>Sur</span><span><i style="background:#1f7a4d"></i>Norte</span></div></div>';
  }

  function pantallaSucursales() {
    const filas = SUCURSALES.map((s) => {
      return '<tr class="fila-link" onclick="location.hash=\'#/s/' + s.id + '/hoy\'">' +
        '<td class="fuerte">' + esc(s.nombre) + "</td>" +
        "<td>" + esc(s.tipo) + "</td>" +
        "<td>" + chipEstado(s.estado) + "</td>" +
        '<td class="num">' + (s.respaldoHoy ? Bs(s.ventas) : "—") + "</td>" +
        "<td>" + esc(s.latido) + "</td>" +
        '<td style="text-align:right"><a class="boton chico" href="#/s/' + s.id + '/hoy">Abrir →</a></td></tr>';
    }).join("");
    return titulo("Sucursales", "Estado, ventas de hoy y vinculación", '<a class="boton primario" href="#/sucursales/nueva">+ Nueva sucursal</a>') +
      '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table>' +
      "<thead><tr><th>Nombre</th><th>Tipo</th><th>Estado</th><th class='num'>Ventas hoy</th><th>Último latido</th><th></th></tr></thead>" +
      "<tbody>" + filas + "</tbody></table></div></div>";
  }

  function pantallaAlta() {
    const pasos = ["Sucursal", "Menú inicial", "QR de la sucursal", "Primer administrador", "Admin del panel", "Verificación"];
    const stepper = pasos.map((p, i) => {
      const n = i + 1;
      const cls = n === ui.paso ? "activo" : (n < ui.paso ? "hecho" : "");
      return '<button class="' + cls + '" onclick="window.__setPaso(' + n + ')"><span class="n">' + (n < ui.paso ? "✓" : n) + "</span>" + p + "</button>";
    }).join("");

    let panel = "";
    if (ui.paso === 1) {
      panel = '<h3>Paso 1 · Datos de la sucursal</h3><p class="sub">Se crea la fila con estado <b>borrador</b>.</p>' +
        '<div class="form-grid">' +
        campo("Organización", '<select><option>Búfalo</option></select>', false) +
        campo("Nombre *", '<input placeholder="Búfalo Sur" value="Búfalo Sur">', true) +
        campo("Tipo de negocio", '<select><option>Restaurante</option><option>Ropa</option><option>Ferretería</option><option>Otro</option></select>') +
        campo("Zona horaria", '<select><option>America/La_Paz</option></select>') +
        campo("Notas internas", '<textarea rows="2" placeholder="Dirección, responsable…"></textarea>', true, true) +
        "</div>";
    } else if (ui.paso === 2) {
      panel = '<h3>Paso 2 · Menú inicial</h3><p class="sub">La elección viaja en el QR para que la tablet no siembre el menú por defecto.</p>' +
        '<div class="tarjeta"><div class="opciones">' +
        '<label><input type="radio" name="menu"> Vacío</label>' +
        '<label><input type="radio" name="menu" checked> Copiar de otra sucursal <select><option>Búfalo Centro</option><option>Búfalo Sur</option></select></label>' +
        '<label><input type="radio" name="menu"> Plantilla del tipo de negocio</label>' +
        "</div></div>";
    } else if (ui.paso === 3) {
      panel = '<h3>Paso 3 · QR para vincular la tablet</h3>' +
        '<div class="tarjeta"><div class="qr-caja">' + qrHTML() +
        '<div><div class="sub">Código de confirmación (se comunica por otro canal)</div>' +
        '<div class="codigo mono">482051</div>' +
        '<p class="sub">Vence en 72 h · un solo uso. El QR no contiene el token definitivo.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="boton chico">Descargar imagen</button><button class="boton chico">Compartir</button><button class="boton chico">Copiar enlace</button><button class="boton chico peligro">Regenerar</button></div>' +
        '<div class="aviso info" style="margin-top:12px">Esperando que la tablet escanee… (consulta cada 3 s)</div>' +
        "</div></div></div>";
    } else if (ui.paso === 4) {
      panel = '<h3>Paso 4 · Primer administrador de la tablet</h3><p class="sub">Se genera un segundo QR. El PIN se crea EN la tablet y nunca sale de ella.</p>' +
        '<div class="form-grid">' + campo("Nombre del administrador *", '<input placeholder="Luis Pérez">', true) + campo("Teléfono / correo (opcional)", '<input placeholder="Para avisarle">') + "</div>" +
        '<div class="aviso" style="margin-top:14px">La nube solo recibe «admin inicial creado: nombre». No viaja ningún PIN.</div>';
    } else if (ui.paso === 5) {
      panel = '<h3>Paso 5 · Administrador del panel (opcional)</h3><p class="sub">Se inserta en admins / admin_sucursales antes de su primer ingreso.</p>' +
        '<div class="form-grid">' + campo("Correo de Google", '<input placeholder="correo@gmail.com">') +
        campo("Rol", '<select><option>Dueño</option><option>Admin de sucursal</option><option>Solo lectura</option></select>') +
        campo("Sucursales visibles", '<select><option>Centro, Sur</option><option>Todas</option></select>') + "</div>";
    } else {
      panel = '<h3>Paso 6 · Verificación en vivo</h3>' +
        '<div class="tarjeta"><ul class="checklist">' +
        '<li class="ok"><span class="box">✓</span> Vinculada</li>' +
        '<li class="ok"><span class="box">✓</span> Primer latido recibido</li>' +
        '<li class="ok"><span class="box">✓</span> Administrador inicial creado</li>' +
        '<li class="no"><span class="box"></span> Primer respaldo del día</li>' +
        '<li class="no"><span class="box"></span> Recibo «Coinciden»</li>' +
        "</ul>" + '<div class="aviso info" style="margin-top:14px">Al completarse todo, el estado pasa a <b>activa</b> y se ofrece «Ir a la sucursal».</div></div>';
    }

    const nav = '<div style="display:flex;gap:10px;margin-top:18px">' +
      (ui.paso > 1 ? '<button class="boton" onclick="window.__setPaso(' + (ui.paso - 1) + ')">← Anterior</button>' : "") +
      (ui.paso < 6 ? '<button class="boton primario" onclick="window.__setPaso(' + (ui.paso + 1) + ')">Siguiente →</button>' : '<a class="boton primario" href="#/s/sur/hoy">Ir a la sucursal →</a>') +
      "</div>";

    return titulo("Nueva sucursal", "Asistente de alta · reemplaza el SQL manual", '<a class="boton" href="#/sucursales">Cancelar</a>') +
      '<div class="stepper">' + stepper + "</div>" +
      '<div class="paso-panel tarjeta">' + panel + nav + "</div>";
  }

  function campo(label, control, req, full) {
    return '<div class="campo' + (full ? " full" : "") + '"><label>' + label.replace(/\*/g, '<span class="req">*</span>') + "</label>" + control + "</div>";
  }

  function pantallaSucursal(id, tab) {
    const s = SUCURSALES.find((x) => x.id === id);
    if (!s) return titulo("Sucursal no encontrada", "", '<a class="boton" href="#/sucursales">← Volver</a>');
    const tabs = [
      ["hoy", "Hoy"], ["ventas", "Ventas"], ["gastos", "Gastos"], ["productos", "Productos"],
      ["usuarios", "Usuarios"], ["respaldos", "Respaldos"], ["vinculacion", "Vinculación"], ["auditoria", "Auditoría"]
    ];
    const pest = tabs.map((t) => '<a href="#/s/' + id + "/" + t[0] + '" class="' + (t[0] === tab ? "activo" : "") + '">' + t[1] + "</a>").join("");

    let cuerpo = "";
    if (tab === "hoy") {
      const sinDatos = !s.respaldoHoy;
      cuerpo = '<div class="grid stats">' +
        stat("Ventas netas", sinDatos ? "—" : Bs(s.ventas), sinDatos ? "Sin respaldo de hoy" : s.pedidos + " pedidos pagados") +
        stat("Gastos", sinDatos ? "—" : Bs(s.gastos), "Gastos diarios") +
        stat("Saldo", sinDatos ? "—" : Bs(s.ventas - s.gastos), "Ventas − gastos diarios") +
        stat("Cobrado", sinDatos ? "—" : Bs(s.ventas), "Efectivo · tarjeta · QR") +
        "</div>" + (sinDatos ? '<div class="aviso" style="margin-bottom:14px">Aún sin datos hoy: la sucursal no ha respaldado ni respondido a una orden de actualización.</div>' : "") +
        '<div class="tarjeta"><h3>Últimos 30 días</h3>' + chartSVG() + "</div>";
    } else if (tab === "ventas") {
      const filas = VENTAS.map((v) => '<tr class="fila-link" onclick="alert(\'Abre el detalle del pedido ' + v.n + '.\')">' +
        '<td class="mono">' + v.n + "</td><td>" + v.hora + "</td><td>" + v.tipo + "</td>" +
        "<td>" + (v.estado === "Pagado" ? '<span class="chip verde">Pagado</span>' : '<span class="chip rojo">Cancelado</span>') + "</td>" +
        "<td>" + v.metodo + '</td><td class="num fuerte">' + Bs(v.total) + '</td><td class="num">' + (v.desc ? Bs(v.desc) : "—") + "</td>" +
        "<td>" + v.creo + "</td><td>" + v.cobro + "</td></tr>").join("");
      cuerpo = '<div class="filtros"><input placeholder="Buscar cliente / N.° orden"><select><option>Todas las fechas</option><option>Hoy</option></select><select><option>Todos los estados</option><option>Pagado</option><option>Cancelado</option></select><select><option>Todos los métodos</option></select><select><option>Todos los usuarios</option></select></div>' +
        '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>N.°</th><th>Hora</th><th>Tipo</th><th>Estado</th><th>Método</th><th class="num">Total</th><th class="num">Descuento</th><th>Creó</th><th>Cobró</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>" +
        '<div class="aviso info" style="margin-top:12px">«Quién canceló» sale de auditoría: la tabla pedidos no tiene columna cancelado_por.</div>';
    } else if (tab === "gastos") {
      const filas = GASTOS.map((g) => "<tr><td>" + g.fecha + "</td><td>" + g.detalle + '</td><td class="num fuerte">' + Bs(g.monto) + "</td><td>" + g.cargo + "</td><td>" + g.compro + "</td><td>" + g.adelanto + "</td><td>" + g.offline + "</td></tr>").join("");
      cuerpo = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Fecha</th><th>Detalle</th><th class="num">Monto</th><th>Cargó</th><th>Comprado por</th><th>¿Adelanto?</th><th>¿Offline?</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>";
    } else if (tab === "productos") {
      const filas = PRODUCTOS.map((p) => "<tr><td>" + p.nombre + "</td><td>" + p.variante + '</td><td class="num">' + p.unidades + '</td><td class="num fuerte">' + Bs(p.bruto) + "</td></tr>").join("");
      cuerpo = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Producto</th><th>Variante</th><th class="num">Unidades</th><th class="num">Bruto</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>";
    } else if (tab === "usuarios") {
      const filas = USUARIOS.map((u) => "<tr><td><div class=\"protagonista\"><span class=\"avatar\">" + u.nombre.charAt(0) + "</span>" + u.nombre + "</div></td><td>" + u.rol + "</td><td>" + (u.activo ? '<span class="chip verde">Activo</span>' : '<span class="chip gris">Inactivo</span>') + "</td><td>" + u.actividad + '</td><td style="text-align:right"><button class="boton chico peligro" onclick="alert(\'Orden de emergencia (fase 3), auditada.\')">Desactivar</button></td></tr>').join("");
      cuerpo = '<div class="aviso" style="margin-bottom:12px">Los usuarios se crean y editan en la tablet. El super admin solo ve (espejo, sin PIN) y, en emergencia, manda órdenes auditadas.</div>' +
        '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Última actividad</th><th></th></tr></thead><tbody>' + filas + "</tbody></table></div></div>";
    } else if (tab === "respaldos") {
      const filas = RECIBOS.map((r) => "<tr><td class=\"mono\">" + r.periodo + "</td><td>" + r.tipo + "</td><td>" + r.recibido + "</td><td>" + (r.coincide ? '<span class="chip verde">Coinciden</span>' : '<span class="chip rojo">No coinciden</span>') + "</td></tr>").join("");
      cuerpo = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Período</th><th>Tipo</th><th>Recibido</th><th>Tablet</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>";
    } else if (tab === "vinculacion") {
      cuerpo = '<div class="dos-columnas"><div class="tarjeta"><h3>Vinculación</h3><div class="lista-info">' +
        filaInfo("Estado", chipEstado(s.estado)) +
        filaInfo("Dispositivo vinculado", "Tablet Android · Búfalo") +
        filaInfo("Fecha de vinculación", "28/11/2026 09:14") +
        filaInfo("Instalación", '<span class="mono">a1b2…f9</span>') +
        filaInfo("Último latido", esc(s.latido)) +
        "</div></div><div class=\"tarjeta\"><h3>Acciones</h3><div style=\"display:grid;gap:8px\">" +
        '<button class="boton">Regenerar QR</button><button class="boton">Rotar token</button><button class="boton peligro">Liberar instalación</button>' +
        '</div><div class="sub" style="margin-top:10px">Todas piden reconfirmar y quedan en auditoría de plataforma.</div></div></div>';
    } else {
      cuerpo = auditoriaTabla(AUDITORIA.filter((a) => a.sucursal === s.nombre.replace("Búfalo ", "")));
    }

    return '<div class="fila-titulo"><div><div class="sub"><a href="#/sucursales">← Todas</a></div><h1>' + esc(s.nombre) + "</h1></div>" +
      '<div class="acciones">' + chipEstado(s.estado) + '<span class="sub">datos al 14:32</span>' +
      '<button class="boton" onclick="alert(\'Crea orden refrescar_hoy: en cola → tomada → lista.\')">↻ Actualizar</button>' +
      '<button class="boton" onclick="alert(\'Suspender / archivar / rotar token (con reconfirmación).\')">⋯ Acciones</button></div></div>' +
      '<div class="pestanas">' + pest + "</div>" + cuerpo;
  }

  function stat(k, v, extra) {
    return '<div class="tarjeta stat"><div class="etiqueta">' + k + '</div><div class="valor">' + v + '</div><div class="extra">' + extra + "</div></div>";
  }
  function filaInfo(k, v) {
    return '<div class="fila"><span class="k">' + k + '</span><span class="v">' + v + "</span></div>";
  }

  function auditoriaTabla(rows) {
    const data = rows.length ? rows : AUDITORIA;
    const filas = data.map((a) => "<tr><td>" + a.fecha + "</td><td>" + a.sucursal + "</td><td>" + a.quien + "</td><td>" +
      '<span class="chip ' + (a.origen === "Tablet" ? "azul" : "ambar") + '">' + a.origen + "</span></td><td class=\"mono\">" + a.accion + "</td><td>" + esc(a.detalle) + "</td></tr>").join("");
    return '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Fecha y hora</th><th>Sucursal</th><th>Quién (rol)</th><th>Origen</th><th>Acción</th><th>Detalle</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>";
  }

  function pantallaAuditoria() {
    return titulo("Auditoría global", "Una línea de tiempo: tablet + plataforma", '<button class="boton">Exportar CSV</button>') +
      '<div class="filtros"><select><option>Todas las sucursales</option></select><select><option>Origen: ambos</option><option>Tablet</option><option>Plataforma</option></select><select><option>Todos los usuarios</option></select><select><option>Todas las acciones</option></select><input type="date"></div>' +
      auditoriaTabla(AUDITORIA) +
      '<div class="aviso" style="margin-top:12px">Solo se añade: nadie edita ni borra auditoría. Nunca se guardan tokens, códigos de vinculación ni PIN.</div>';
  }

  function pantallaAdmins() {
    const sup = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Correo</th><th>Nombre</th><th>Activo</th><th>Último acceso</th><th></th></tr></thead><tbody>' +
      '<tr><td class="mono">tu@gmail.com</td><td>Joel Díaz</td><td><span class="chip verde">Activo</span></td><td>hace 2 min</td><td style="text-align:right"><button class="boton chico" onclick="alert(\'No se puede desactivar al último super admin.\')">Desactivar</button></td></tr>' +
      '<tr><td class="mono">socio@gmail.com</td><td>María R.</td><td><span class="chip verde">Activo</span></td><td>ayer</td><td style="text-align:right"><button class="boton chico">Desactivar</button></td></tr>' +
      "</tbody></table></div></div>";

    const panel = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Correo</th><th>Nombre</th><th>Rol</th><th>Sucursales</th><th>Activo</th><th></th></tr></thead><tbody>' +
      ADMINS.map((a) => "<tr><td class=\"mono\">" + a.email + "</td><td>" + a.nombre + "</td><td>" + a.rol + "</td><td>" + a.sucursales + "</td><td>" + (a.activo ? '<span class="chip verde">Activo</span>' : '<span class="chip gris">Inactivo</span>') + "</td><td style=\"text-align:right;white-space:nowrap\"><button class=\"boton chico\" onclick=\"window.__verComo()\">Ver como</button> <button class=\"boton chico\">Editar</button></td></tr>").join("") +
      "</tbody></table></div></div>";

    const tablet = '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Activo</th><th>Última actividad</th></tr></thead><tbody>' +
      USUARIOS.map((u) => "<tr><td>" + u.nombre + "</td><td>" + u.rol + "</td><td>" + (u.activo ? '<span class="chip verde">Activo</span>' : '<span class="chip gris">Inactivo</span>') + "</td><td>" + u.actividad + "</td></tr>").join("") +
      "</tbody></table></div></div>";

    return titulo("Administradores", "Tres listas distintas", '<button class="boton primario">+ Invitar</button>') +
      '<h2 style="font-size:15px;margin:0 0 10px">A · Super administradores</h2>' + sup +
      '<p class="sub" style="margin:8px 0 22px">Siempre al menos 2 activos; no se puede desactivar al último ni a uno mismo sin otro activo.</p>' +
      '<h2 style="font-size:15px;margin:0 0 10px">B · Administradores del panel del dueño</h2>' + panel +
      '<p class="sub" style="margin:8px 0 22px">Dueño ve todas; admin_sucursal y lectura solo las asignadas. Desactivar no borra el historial.</p>' +
      '<h2 style="font-size:15px;margin:0 0 10px">C · Usuarios de tablet (espejo, solo lectura)</h2>' + tablet;
  }

  function pantallaOrdenes() {
    const clase = { Lista: "verde", Tomada: "azul", Vencida: "rojo", Pendiente: "ambar", Fallida: "rojo" };
    const filas = ORDENES.map((o) => "<tr><td class=\"mono\">" + o.id + "</td><td>" + o.sucursal + "</td><td class=\"mono\">" + o.accion + "</td><td>" + o.creada + "</td><td><span class=\"chip " + (clase[o.estado] || "gris") + "\">" + o.estado + "</span></td><td>" + esc(o.resultado) + "</td></tr>").join("");
    return titulo("Órdenes a tablets", "La nube no puede llamar a la tablet: se encola y ella consulta cada ~30 s", '<button class="boton primario" onclick="alert(\'Crea una orden refrescar_hoy por sucursal.\')">+ Nueva orden</button>') +
      '<div class="tarjeta" style="padding:0"><div class="tabla-wrap" style="border:0"><table><thead><tr><th>ID</th><th>Sucursal</th><th>Acción</th><th>Creada</th><th>Estado</th><th>Resultado</th></tr></thead><tbody>' + filas + "</tbody></table></div></div>" +
      '<div class="aviso info" style="margin-top:12px">Estados: pendiente → tomada → lista | fallida | vencida (2 min). Es una foto bajo demanda, no venta por venta.</div>';
  }

  function pantallaAjustes() {
    return titulo("Ajustes", "Parámetros globales del panel", "") +
      '<div class="tarjeta" style="max-width:680px"><div class="form-grid">' +
      campo("Umbral «sin conexión» (horas)", '<input type="number" value="30">') +
      campo("Vencimiento de QR de sucursal (h)", '<input type="number" value="72">') +
      campo("Vencimiento de QR de primer admin (h)", '<input type="number" value="24">') +
      campo("Zona horaria por defecto", '<select><option>America/La_Paz</option></select>') +
      campo("Duración de sesión (horas)", '<input type="number" value="8">') +
      campo("Cierre por inactividad (min)", '<input type="number" value="30">') +
      "</div><div style=\"margin-top:16px\"><button class=\"boton primario\" onclick=\"alert('Guardado (prototipo).')\">Guardar ajustes</button></div></div>";
  }

  function pantallaDiseno() {
    return '<div class="fila-titulo"><div><h1>Documento de diseño</h1><div class="sub">Panel de SUPER ADMINISTRADOR — especificación, sin lógica</div></div>' +
      '<div class="acciones"><a class="boton" href="bufalo_panel/superadmin/LEEME.md" target="_blank" rel="noopener">Ver LEEME.md</a></div></div>' +
      '<div class="doc">' +
      '<div class="aviso info">Este repositorio contiene el diseño en archivos <code>.tsx</code> comentados y un prototipo visual estático (esta página). El prototipo usa datos de ejemplo y no conecta a Supabase.</div>' +
      "<h2>Principios (no negociables)</h2><ul>" +
      "<li>La tablet es la fuente de verdad de lo operativo. El super admin no edita pedidos, precios, menú ni inventario.</li>" +
      "<li>Los PIN nunca salen de la tablet.</li>" +
      "<li><code>service_role</code> solo vive dentro de Edge Functions.</li>" +
      "<li>Ninguna sucursal se borra: se archiva.</li>" +
      "<li>Toda acción del super admin queda en <code>auditoria_plataforma</code>.</li>" +
      "<li>Secretos (token, códigos de vinculación) se muestran una vez; en la base solo hay hash.</li>" +
      "</ul>" +
      "<h2>Estados de una sucursal</h2><p class=\"sub\">borrador → pendiente_vinculacion → vinculada → activa → suspendida → archivada</p>" +
      "<h2>Archivos del diseño</h2><ul>" +
      "<li><span class=\"archivo\">bufalo_panel/superadmin/src/App.tsx</span> — estructura, rutas, guardas, menú</li>" +
      "<li><span class=\"archivo\">.../pantallas/Dashboard.tsx</span> — resumen global, alertas, actualizar</li>" +
      "<li><span class=\"archivo\">.../pantallas/AltaSucursal.tsx</span> — asistente: sucursal → QR → primer admin</li>" +
      "<li><span class=\"archivo\">.../pantallas/Sucursal.tsx</span> — ventas, gastos, quién lo hizo, usuarios, vinculación</li>" +
      "<li><span class=\"archivo\">.../pantallas/Auditoria.tsx</span> — línea de tiempo tablet + plataforma</li>" +
      "<li><span class=\"archivo\">.../pantallas/Administradores.tsx</span> — super admins, admins del panel, usuarios tablet</li>" +
      "<li><span class=\"archivo\">.../nube/SUPABASE_DISENO.sql</span> — tablas, políticas y Edge Function <code>admin</code></li>" +
      "<li><span class=\"archivo\">.../tablet/APP_SERVIDOR_DISENO.md</span> — cambios en la app servidor</li>" +
      "</ul>" +
      "<h2>Tiempo real: cómo se logra</h2><p>La nube no puede llamar a la tablet (detrás del router). El super admin pulsa Actualizar → se crea una orden en la cola <code>comandos</code>; la tablet la consulta cada ~30 s, ejecuta el respaldo de HOY y responde. El panel ve: pendiente → tomada → lista | fallida | vencida.</p>" +
      '<p style="margin-top:22px"><a class="boton primario" href="#/">← Volver al prototipo</a></p>' +
      "</div>";
  }

  // ── Router ─────────────────────────────────────────────────────────────────
  function render() {
    const raw = location.hash.replace(/^#/, "");
    const path = raw.startsWith("/") ? raw : "/" + raw;
    const p = path.split("/").filter(Boolean);
    let active = "", contenido = "", key = path;

    if (p[0] === "s" && p[1]) {
      active = "";
      contenido = pantallaSucursal(p[1], p[2] || "hoy");
    } else if (p[0] === "sucursales" && p[1] === "nueva") {
      active = "sucursales";
      contenido = pantallaAlta();
    } else if (p[0] === "sucursales") {
      active = "sucursales";
      contenido = pantallaSucursales();
    } else if (p[0] === "auditoria") {
      active = "auditoria";
      contenido = pantallaAuditoria();
    } else if (p[0] === "admins") {
      active = "admins";
      ui.verComo = false;
      contenido = pantallaAdmins();
    } else if (p[0] === "ordenes") {
      active = "ordenes";
      contenido = pantallaOrdenes();
    } else if (p[0] === "ajustes") {
      active = "ajustes";
      contenido = pantallaAjustes();
    } else if (p[0] === "diseno") {
      active = "diseno";
      contenido = pantallaDiseno();
    } else {
      active = "";
      contenido = pantallaDashboard();
    }

    document.getElementById("app").innerHTML = shell(active, contenido);
    // Scroll arriba al cambiar de pantalla
    const main = document.querySelector(".contenido");
    if (main) main.scrollTop = 0;
  }

  window.__setPaso = function (n) {
    ui.paso = Math.min(6, Math.max(1, n));
    render();
  };
  window.__verComo = function () {
    ui.verComo = true;
    location.hash = "/";
  };

  window.addEventListener("hashchange", render);
  if (!location.hash) location.hash = "/";
  render();
})();
