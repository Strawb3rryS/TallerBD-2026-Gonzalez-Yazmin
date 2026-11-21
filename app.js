// ============================================================
// Datos base alineados con la estructura de control_prestamos
// ============================================================

const categorias = [
  { id: 1, nombre: 'Computadoras Portátiles' },
  { id: 2, nombre: 'Proyectores' },
  { id: 3, nombre: 'Kits de Electrónica' },
  { id: 4, nombre: 'Equipos de Red' },
  { id: 5, nombre: 'Herramientas de Diagnóstico' },
  { id: 6, nombre: 'Adaptadores y Accesorios' }
];

const departamentos = [
  { id: 1, nombre: 'Soporte y Servicios Tecnológicos' },
  { id: 2, nombre: 'Coordinación Académica' },
  { id: 3, nombre: 'Dirección Administrativa' },
  { id: 4, nombre: 'Vinculación y Eventos' },
  { id: 5, nombre: 'Laboratorios de Ingeniería' }
];

const solicitantes = [
  { id: 1, numEmpleado: 'EMP-101', nombre: 'Ana Torres', correo: 'ana.torres@institucion.edu.mx', idDepto: 2, activo: true },
  { id: 2, numEmpleado: 'EMP-102', nombre: 'Luis Mendoza', correo: 'luis.mendoza@institucion.edu.mx', idDepto: 5, activo: true },
  { id: 3, numEmpleado: 'EMP-103', nombre: 'Marta Sánchez', correo: '—', idDepto: 3, activo: true },
  { id: 4, numEmpleado: 'EMP-104', nombre: 'José Ramírez', correo: 'jose.ramirez@institucion.edu.mx', idDepto: 4, activo: true },
  { id: 5, numEmpleado: 'EMP-105', nombre: 'Carla Vega', correo: 'carla.vega@institucion.edu.mx', idDepto: 2, activo: true },
  { id: 6, numEmpleado: 'EMP-106', nombre: 'Pedro Luna', correo: 'pedro.luna@institucion.edu.mx', idDepto: 3, activo: false },
  { id: 7, numEmpleado: 'EMP-107', nombre: 'Elena Ruiz', correo: 'elena.ruiz@institucion.edu.mx', idDepto: 5, activo: true }
];

const usuariosSistema = [
  { id: 1, username: 'admin_soporte', nombre: 'Carlos Herrera', rol: 'Administrador', activo: true },
  { id: 2, username: 'tecnico_red', nombre: 'Sofía Navarro', rol: 'Administrador', activo: true },
  { id: 3, username: 'consulta_dir', nombre: 'Laura Guzmán', rol: 'Consulta', activo: true }
];

const equipos = [
  { id: 1, inventario: 'INV-LAP-001', descripcion: 'Laptop institucional', marcaModelo: 'Lenovo ThinkPad E14', idCategoria: 1, estado: 'Vencido', condicion: 'Buena', activo: true },
  { id: 2, inventario: 'INV-LAP-002', descripcion: 'Laptop institucional', marcaModelo: 'Lenovo ThinkPad E14', idCategoria: 1, estado: 'Disponible', condicion: 'Buena', activo: true },
  { id: 3, inventario: 'INV-LAP-003', descripcion: 'Laptop institucional', marcaModelo: 'Lenovo ThinkPad E14', idCategoria: 1, estado: 'Mantenimiento', condicion: 'Con falla', activo: true },
  { id: 4, inventario: 'INV-PRY-001', descripcion: 'Proyector HDMI/VGA', marcaModelo: 'Epson PowerLite X49', idCategoria: 2, estado: 'Prestado', condicion: 'Buena', activo: true },
  { id: 5, inventario: 'INV-PRY-002', descripcion: 'Proyector HDMI/VGA', marcaModelo: 'Epson PowerLite X49', idCategoria: 2, estado: 'Disponible', condicion: 'Con detalles', activo: true },
  { id: 6, inventario: 'INV-KIT-001', descripcion: 'Kit electrónica básica', marcaModelo: 'Elegoo Mega R3 Kit', idCategoria: 3, estado: 'Disponible', condicion: 'Buena', activo: true },
  { id: 7, inventario: 'INV-RED-001', descripcion: 'Switch administrable 8P', marcaModelo: 'TP-Link TL-SG108E', idCategoria: 4, estado: 'Disponible', condicion: 'Buena', activo: true },
  { id: 8, inventario: 'INV-DIA-001', descripcion: 'Probador cableado red', marcaModelo: 'Fluke MicroScanner', idCategoria: 5, estado: 'Disponible', condicion: 'Buena', activo: true },
  { id: 9, inventario: 'INV-ADA-001', descripcion: 'Adaptador USB-C HDMI/VGA', marcaModelo: 'Ugreen Revodok 5-en-1', idCategoria: 6, estado: 'Disponible', condicion: 'Buena', activo: true },
  { id: 10, inventario: 'INV-ADA-002', descripcion: 'Adaptador universal 90W', marcaModelo: 'Generic Universal 90W', idCategoria: 6, estado: 'Baja', condicion: 'Con falla', activo: false }
];

const prestamos = [
  {
    id: 1,
    idEquipo: 1,
    idSolicitante: 1,
    usuarioEntrega: 'admin_soporte',
    fechaPrestamo: '2026-11-18 09:00',
    fechaPrevista: '2026-11-20 18:00',
    observaciones: 'Incluye cargador y maletín'
  },
  {
    id: 2,
    idEquipo: 4,
    idSolicitante: 2,
    usuarioEntrega: 'tecnico_red',
    fechaPrestamo: '2026-11-20 10:30',
    fechaPrevista: '2026-11-22 14:00',
    observaciones: 'Cable HDMI y control remoto'
  }
];

// ============================================================
// Referencias del DOM y estado
// ============================================================

const buscador = document.getElementById('buscadorTabla');
const filtroEstado = document.getElementById('filtroEstado');
const contenedorFiltroEstado = document.getElementById('contenedorFiltroEstado');
const cabeceraTabla = document.getElementById('cabeceraTabla');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const tituloSeccion = document.getElementById('tituloSeccion');
const subtituloSeccion = document.getElementById('subtituloSeccion');
const navItems = document.querySelectorAll('.nav-item');
const btnAccionPrincipal = document.getElementById('btnAccionPrincipal');

const selectorUsuarioActivo = document.getElementById('selectorUsuarioActivo');
const infoUsuarioActivo = document.getElementById('infoUsuarioActivo');

const modalRegistro = document.getElementById('modalRegistro');
const formRegistro = document.getElementById('formRegistro');
const tituloModalRegistro = document.getElementById('tituloModalRegistro');
const camposModalRegistro = document.getElementById('camposModalRegistro');
const btnCerrarModal = document.getElementById('btnCerrarModal');
const btnCancelarModal = document.getElementById('btnCancelarModal');

let pestanaActiva = 'prestamos';
let tipoModalActual = 'prestamos';
let usuarioActual = {
  username: 'admin_soporte',
  nombre: 'Carlos Herrera',
  rol: 'Administrador'
};

// Modal de devolución
let modalDevolucion = document.getElementById('modalDevolucion');
if (!modalDevolucion) {
  modalDevolucion = document.createElement('dialog');
  modalDevolucion.className = 'modal';
  modalDevolucion.id = 'modalDevolucion';
  modalDevolucion.innerHTML = `
    <form method="dialog" class="modal-box" id="formDevolucion">
      <div class="modal-header">
        <h3>📥 Registrar Devolución</h3>
        <button type="button" class="icon-btn" id="btnCerrarModalDev" aria-label="Cerrar">✕</button>
      </div>
      <p class="modal-desc" id="detalleEquipoDevolucion">Equipo seleccionado</p>
      <div class="form-grid">
        <label class="field">
          <span>Condición de regreso</span>
          <select name="condicion_devolucion" id="selectCondicionDev" required>
            <option value="Buena">Buena</option>
            <option value="Con detalles">Con detalles</option>
            <option value="Con falla">Con falla (pasa a mantenimiento)</option>
          </select>
        </label>
        <label class="field">
          <span>Recibido por</span>
          <input type="text" id="inputRecibeDev" required />
        </label>
        <label class="field field-full">
          <span>Observaciones de devolución</span>
          <input type="text" id="inputObsDev" placeholder="Ej. Sin novedades o detalle en cargador" />
        </label>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" id="btnCancelarModalDev">Cancelar</button>
        <button type="submit" class="btn btn-primary">Confirmar Devolución</button>
      </div>
    </form>
  `;
  document.body.appendChild(modalDevolucion);
}

let equipoIdEnDevolucion = null;

// ============================================================
// Helpers
// ============================================================

function mostrarAviso(mensaje) {
  const previo = document.querySelector('.aviso-toast');
  if (previo) previo.remove();

  const toast = document.createElement('div');
  toast.className = 'aviso-toast';
  toast.textContent = mensaje;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 3200);
}

function obtenerCategoriaNombre(idCat) {
  return categorias.find((c) => c.id === idCat)?.nombre || 'General';
}

function obtenerDepartamentoNombre(idDepto) {
  return departamentos.find((d) => d.id === idDepto)?.nombre || 'Sin área';
}

function obtenerSolicitante(idSol) {
  return solicitantes.find((s) => s.id === idSol);
}

function obtenerPrestamoActivoEquipo(idEquipo) {
  return prestamos.find((p) => p.idEquipo === idEquipo);
}

function badgeEstadoHtml(estado) {
  const mapa = {
    Disponible: 'badge-disponible',
    Prestado: 'badge-prestado',
    Vencido: 'badge-vencido',
    Mantenimiento: 'badge-mantenimiento',
    Baja: 'badge-mantenimiento'
  };
  const clase = mapa[estado] || 'badge-prestado';
  return `<span class="badge ${clase}">${estado}</span>`;
}

function obtenerFechaLocalInput(horasExtra = 0) {
  const fecha = new Date(Date.now() + horasExtra * 60 * 60 * 1000);
  const offset = fecha.getTimezoneOffset() * 60000;
  return new Date(fecha.getTime() - offset).toISOString().slice(0, 16);
}

function actualizarBotonPrincipal() {
  if (!btnAccionPrincipal) return;
  const etiquetas = {
    prestamos: '＋ Nuevo Préstamo',
    equipos: '＋ Nuevo Equipo',
    categorias: '＋ Nueva Categoría',
    solicitantes: '＋ Nuevo Solicitante',
    departamentos: '＋ Nuevo Departamento',
    usuarios: '＋ Nuevo Usuario'
  };
  btnAccionPrincipal.textContent = etiquetas[pestanaActiva] || '＋ Nuevo Registro';
  btnAccionPrincipal.style.display = usuarioActual.rol === 'Administrador' ? '' : 'none';
}

function sincronizarUsuarioActivo() {
  if (!selectorUsuarioActivo) return;
  const opcion = selectorUsuarioActivo.options[selectorUsuarioActivo.selectedIndex];
  usuarioActual = {
    username: opcion.value,
    nombre: opcion.dataset.nombre || opcion.value,
    rol: opcion.dataset.rol || 'Consulta'
  };
  if (infoUsuarioActivo) {
    infoUsuarioActivo.textContent = `${usuarioActual.nombre} · Rol: ${usuarioActual.rol}`;
  }
  actualizarBotonPrincipal();
  renderizarTabla();
}

if (selectorUsuarioActivo) {
  selectorUsuarioActivo.addEventListener('change', () => {
    sincronizarUsuarioActivo();
    mostrarAviso(`Sesión cambiada a ${usuarioActual.username} (${usuarioActual.rol}).`);
  });
}

function actualizarContadores() {
  const disponibles = equipos.filter((e) => e.estado === 'Disponible').length;
  const activos = equipos.filter((e) => e.estado === 'Prestado' || e.estado === 'Vencido').length;
  const vencidos = equipos.filter((e) => e.estado === 'Vencido').length;
  const mantenimiento = equipos.filter((e) => e.estado === 'Mantenimiento').length;

  document.getElementById('statDisponibles').textContent = disponibles;
  document.getElementById('statActivos').textContent = activos;
  document.getElementById('statVencidos').textContent = vencidos;
  document.getElementById('statMantenimiento').textContent = mantenimiento;
}

// ============================================================
// Renderizado de tabla por pestaña
// ============================================================

const metaPestanas = {
  prestamos: {
    titulo: 'Control de Préstamos',
    subtitulo: 'Préstamos activos, vencidos y disponibilidad rápida de equipos.'
  },
  equipos: {
    titulo: 'Inventario de Equipos',
    subtitulo: 'Todos los equipos registrados con su categoría, disponibilidad y condición física.'
  },
  categorias: {
    titulo: 'Categorías de Equipo',
    subtitulo: 'Clasificación del inventario tecnológico y cantidad de equipos por categoría.'
  },
  solicitantes: {
    titulo: 'Solicitantes',
    subtitulo: 'Personal institucional registrado y su departamento o área de adscripción.'
  },
  departamentos: {
    titulo: 'Departamentos / Áreas',
    subtitulo: 'Áreas institucionales registradas y total de solicitantes asociados.'
  },
  usuarios: {
    titulo: 'Usuarios del Sistema',
    subtitulo: 'Cuentas de acceso con roles de Administrador o Consulta.'
  }
};

function renderizarTabla() {
  const texto = buscador ? buscador.value.toLowerCase().trim() : '';
  const estadoSel = filtroEstado ? filtroEstado.value : 'todos';
  const esAdmin = usuarioActual.rol === 'Administrador';

  if (contenedorFiltroEstado) {
    contenedorFiltroEstado.style.display =
      pestanaActiva === 'prestamos' || pestanaActiva === 'equipos' ? '' : 'none';
  }

  let columnas = [];
  let filasHtml = [];

  if (pestanaActiva === 'prestamos') {
    columnas = ['Inventario', 'Equipo', 'Solicitante', 'Área', 'Entrega', 'Prevista', 'Condición', 'Estado', 'Acciones'];

    const lista = equipos.filter((e) => {
      const cumpleEstado =
        estadoSel === 'todos'
          ? ['Prestado', 'Vencido', 'Disponible'].includes(e.estado)
          : e.estado === estadoSel;
      if (!cumpleEstado) return false;

      const p = obtenerPrestamoActivoEquipo(e.id);
      const sol = p ? obtenerSolicitante(p.idSolicitante) : null;
      const area = sol ? obtenerDepartamentoNombre(sol.idDepto) : '—';
      const combinado = `${e.inventario} ${e.descripcion} ${e.marcaModelo} ${sol?.nombre || ''} ${area}`.toLowerCase();
      return combinado.includes(texto);
    });

    filasHtml = lista.map((e) => {
      const p = obtenerPrestamoActivoEquipo(e.id);
      const sol = p ? obtenerSolicitante(p.idSolicitante) : null;
      const area = sol ? obtenerDepartamentoNombre(sol.idDepto) : '—';

      let accion = '<span class="text-muted">Solo consulta</span>';
      if (esAdmin) {
        if (e.estado === 'Prestado' || e.estado === 'Vencido') {
          accion = `<button class="btn btn-sm btn-soft" data-accion="devolver" data-id-equipo="${e.id}">Devolver</button>`;
        } else if (e.estado === 'Disponible') {
          accion = `<button class="btn btn-sm btn-outline" data-accion="prestar" data-id-equipo="${e.id}">Prestar</button>`;
        } else {
          accion = '<span class="text-muted">No disponible</span>';
        }
      }

      return `
        <tr>
          <td><strong>${e.inventario}</strong></td>
          <td>${e.descripcion} · <span class="text-muted">${e.marcaModelo}</span></td>
          <td>${sol ? sol.nombre : '—'}</td>
          <td>${area}</td>
          <td>${p ? p.fechaPrestamo : '—'}</td>
          <td>${p ? p.fechaPrevista : '—'}</td>
          <td>${e.condicion}</td>
          <td>${badgeEstadoHtml(e.estado)}</td>
          <td>${accion}</td>
        </tr>
      `;
    });
  } else if (pestanaActiva === 'equipos') {
    columnas = ['Inventario', 'Equipo', 'Marca / Modelo', 'Categoría', 'Condición Física', 'Disponibilidad', 'Acciones'];

    const lista = equipos.filter((e) => {
      const cumpleEstado = estadoSel === 'todos' || e.estado === estadoSel;
      if (!cumpleEstado) return false;
      const cat = obtenerCategoriaNombre(e.idCategoria);
      const combinado = `${e.inventario} ${e.descripcion} ${e.marcaModelo} ${cat} ${e.condicion} ${e.estado}`.toLowerCase();
      return combinado.includes(texto);
    });

    filasHtml = lista.map((e) => {
      let accion = '<span class="text-muted">Bloqueado</span>';
      if (!esAdmin) {
        accion = '<span class="text-muted">Solo consulta</span>';
      } else if (e.estado === 'Disponible') {
        accion = `<button class="btn btn-sm btn-outline" data-accion="prestar" data-id-equipo="${e.id}">Prestar</button>`;
      } else if (e.estado === 'Prestado' || e.estado === 'Vencido') {
        accion = `<button class="btn btn-sm btn-soft" data-accion="devolver" data-id-equipo="${e.id}">Devolver</button>`;
      }

      return `
        <tr>
          <td><strong>${e.inventario}</strong></td>
          <td>${e.descripcion}</td>
          <td>${e.marcaModelo}</td>
          <td>${obtenerCategoriaNombre(e.idCategoria)}</td>
          <td>${e.condicion}</td>
          <td>${badgeEstadoHtml(e.estado)}</td>
          <td>${accion}</td>
        </tr>
      `;
    });
  } else if (pestanaActiva === 'categorias') {
    columnas = ['ID', 'Categoría', 'Equipos Registrados'];
    const lista = categorias.filter((c) => c.nombre.toLowerCase().includes(texto));
    filasHtml = lista.map((c) => {
      const totalEq = equipos.filter((e) => e.idCategoria === c.id).length;
      return `
        <tr>
          <td>${c.id}</td>
          <td><strong>${c.nombre}</strong></td>
          <td>${totalEq}</td>
        </tr>
      `;
    });
  } else if (pestanaActiva === 'solicitantes') {
    columnas = ['No. Empleado', 'Nombre', 'Correo', 'Departamento', 'Estado'];
    const lista = solicitantes.filter((s) => {
      const depto = obtenerDepartamentoNombre(s.idDepto);
      const combinado = `${s.numEmpleado} ${s.nombre} ${s.correo} ${depto}`.toLowerCase();
      return combinado.includes(texto);
    });
    filasHtml = lista.map((s) => `
      <tr>
        <td><strong>${s.numEmpleado}</strong></td>
        <td>${s.nombre}</td>
        <td>${s.correo}</td>
        <td>${obtenerDepartamentoNombre(s.idDepto)}</td>
        <td>${badgeEstadoHtml(s.activo ? 'Disponible' : 'Baja')}</td>
      </tr>
    `);
  } else if (pestanaActiva === 'departamentos') {
    columnas = ['ID', 'Departamento / Área', 'Solicitantes Asociados'];
    const lista = departamentos.filter((d) => d.nombre.toLowerCase().includes(texto));
    filasHtml = lista.map((d) => {
      const totalSol = solicitantes.filter((s) => s.idDepto === d.id).length;
      return `
        <tr>
          <td>${d.id}</td>
          <td><strong>${d.nombre}</strong></td>
          <td>${totalSol}</td>
        </tr>
      `;
    });
  } else if (pestanaActiva === 'usuarios') {
    columnas = ['ID', 'Usuario', 'Nombre Completo', 'Rol', 'Estado'];
    const lista = usuariosSistema.filter((u) => {
      const combinado = `${u.username} ${u.nombre} ${u.rol}`.toLowerCase();
      return combinado.includes(texto);
    });
    filasHtml = lista.map((u) => `
      <tr>
        <td>${u.id}</td>
        <td><strong>${u.username}</strong></td>
        <td>${u.nombre}</td>
        <td><span class="badge ${u.rol === 'Administrador' ? 'badge-prestado' : 'badge-disponible'}">${u.rol}</span></td>
        <td>${badgeEstadoHtml(u.activo ? 'Disponible' : 'Baja')}</td>
      </tr>
    `);
  }

  cabeceraTabla.innerHTML = `<tr>${columnas.map((col) => `<th>${col}</th>`).join('')}</tr>`;

  if (filasHtml.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="${columnas.length}" class="text-muted" style="text-align:center; padding:24px;">
          No hay registros que coincidan con tu búsqueda o filtro.
        </td>
      </tr>
    `;
  } else {
    cuerpoTabla.innerHTML = filasHtml.join('');
  }
}

// ============================================================
// Modal dinámico por pestaña
// ============================================================

function abrirModalPorTipo(tipo, idEquipoPreseleccionado = '') {
  if (usuarioActual.rol !== 'Administrador') {
    mostrarAviso('Tu rol actual es Consulta; cambia a un usuario Administrador para agregar registros.');
    return;
  }

  tipoModalActual = tipo;
  formRegistro.reset();

  if (tipo === 'prestamos') {
    tituloModalRegistro.textContent = '✨ Registrar Nuevo Préstamo';
    const disponibles = equipos.filter((e) => e.estado === 'Disponible' && e.activo);
    const activosSol = solicitantes.filter((s) => s.activo);
    const admins = usuariosSistema.filter((u) => u.rol === 'Administrador' && u.activo);

    camposModalRegistro.innerHTML = `
      <label class="field">
        <span>Equipo disponible</span>
        <select id="campoIdEquipo" required>
          <option value="">Selecciona un equipo...</option>
          ${disponibles.map((e) => `<option value="${e.id}">${e.inventario} · ${e.descripcion}</option>`).join('')}
        </select>
      </label>
      <label class="field">
        <span>Solicitante</span>
        <select id="campoIdSolicitante" required>
          <option value="">Selecciona solicitante...</option>
          ${activosSol.map((s) => `<option value="${s.id}" data-area="${obtenerDepartamentoNombre(s.idDepto)}">${s.numEmpleado} · ${s.nombre}</option>`).join('')}
        </select>
      </label>
      <label class="field">
        <span>Área / Departamento</span>
        <input type="text" id="campoAreaPrestamo" placeholder="Se llena al elegir solicitante" required />
      </label>
      <label class="field">
        <span>Encargado que entrega</span>
        <select id="campoUsuarioEntrega" required>
          ${admins.map((u) => `<option value="${u.username}">${u.username} · ${u.nombre}</option>`).join('')}
        </select>
      </label>
      <label class="field">
        <span>Fecha y hora de préstamo</span>
        <input type="datetime-local" id="campoFechaPrestamo" value="${obtenerFechaLocalInput(0)}" required />
      </label>
      <label class="field">
        <span>Fecha y hora prevista de devolución</span>
        <input type="datetime-local" id="campoFechaPrevista" value="${obtenerFechaLocalInput(24)}" required />
      </label>
      <label class="field field-full">
        <span>Observaciones de entrega</span>
        <input type="text" id="campoObsEntrega" placeholder="Ej. Incluye cargador, cable HDMI y funda" required />
      </label>
    `;

    const selSol = document.getElementById('campoIdSolicitante');
    const inpArea = document.getElementById('campoAreaPrestamo');
    selSol.addEventListener('change', () => {
      inpArea.value = selSol.options[selSol.selectedIndex]?.dataset.area || '';
    });

    const selEq = document.getElementById('campoIdEquipo');
    if (idEquipoPreseleccionado) selEq.value = String(idEquipoPreseleccionado);
    document.getElementById('campoUsuarioEntrega').value = usuarioActual.username;
  } else if (tipo === 'equipos') {
    tituloModalRegistro.textContent = '💻 Registrar Nuevo Equipo';
    camposModalRegistro.innerHTML = `
      <label class="field">
        <span>Número de inventario</span>
        <input type="text" id="campoInventario" placeholder="Ej. INV-LAP-004" required />
      </label>
      <label class="field">
        <span>Categoría</span>
        <select id="campoIdCategoria" required>
          ${categorias.map((c) => `<option value="${c.id}">${c.nombre}</option>`).join('')}
        </select>
      </label>
      <label class="field">
        <span>Descripción</span>
        <input type="text" id="campoDescripcion" placeholder="Ej. Laptop institucional" required />
      </label>
      <label class="field">
        <span>Marca / Modelo</span>
        <input type="text" id="campoMarcaModelo" placeholder="Ej. Dell Latitude 5440" required />
      </label>
      <label class="field">
        <span>Disponibilidad inicial</span>
        <select id="campoEstadoDisp" required>
          <option value="Disponible">Disponible</option>
          <option value="Mantenimiento">Mantenimiento</option>
          <option value="Baja">Baja</option>
        </select>
      </label>
      <label class="field">
        <span>Condición física</span>
        <select id="campoCondicionFisica" required>
          <option value="Buena">Buena</option>
          <option value="Con detalles">Con detalles</option>
          <option value="Con falla">Con falla</option>
        </select>
      </label>
    `;
  } else if (tipo === 'categorias') {
    tituloModalRegistro.textContent = '🏷️ Nueva Categoría';
    camposModalRegistro.innerHTML = `
      <label class="field field-full">
        <span>Nombre de la categoría</span>
        <input type="text" id="campoNombreCategoria" placeholder="Ej. Cámaras y Audio" required />
      </label>
    `;
  } else if (tipo === 'solicitantes') {
    tituloModalRegistro.textContent = '🙋‍♀️ Nuevo Solicitante';
    camposModalRegistro.innerHTML = `
      <label class="field">
        <span>Número de empleado</span>
        <input type="text" id="campoNumEmpleado" placeholder="Ej. EMP-108" required />
      </label>
      <label class="field">
        <span>Nombre completo</span>
        <input type="text" id="campoNombreSolicitante" placeholder="Ej. Valeria Ortiz" required />
      </label>
      <label class="field">
        <span>Correo institucional</span>
        <input type="text" id="campoCorreoSolicitante" placeholder="valeria.ortiz@institucion.edu.mx" />
      </label>
      <label class="field">
        <span>Departamento</span>
        <select id="campoIdDeptoSol" required>
          ${departamentos.map((d) => `<option value="${d.id}">${d.nombre}</option>`).join('')}
        </select>
      </label>
    `;
  } else if (tipo === 'departamentos') {
    tituloModalRegistro.textContent = '🏢 Nuevo Departamento / Área';
    camposModalRegistro.innerHTML = `
      <label class="field field-full">
        <span>Nombre del departamento</span>
        <input type="text" id="campoNombreDepto" placeholder="Ej. Servicios Escolares" required />
      </label>
    `;
  } else if (tipo === 'usuarios') {
    tituloModalRegistro.textContent = '👩‍💻 Nuevo Usuario del Sistema';
    camposModalRegistro.innerHTML = `
      <label class="field">
        <span>Nombre de usuario</span>
        <input type="text" id="campoUsername" placeholder="Ej. soporte_turno2" required />
      </label>
      <label class="field">
        <span>Nombre completo</span>
        <input type="text" id="campoNombreUsuario" placeholder="Ej. Diego Morales" required />
      </label>
      <label class="field field-full">
        <span>Rol</span>
        <select id="campoRolUsuario" required>
          <option value="Administrador">Administrador</option>
          <option value="Consulta">Consulta</option>
        </select>
      </label>
    `;
  }

  modalRegistro.showModal();
}

formRegistro.addEventListener('submit', (e) => {
  e.preventDefault();

  if (tipoModalActual === 'prestamos') {
    const idEquipo = Number(document.getElementById('campoIdEquipo').value);
    const idSolicitante = Number(document.getElementById('campoIdSolicitante').value);
    const fechaPrestamoVal = document.getElementById('campoFechaPrestamo').value;
    const fechaPrevistaVal = document.getElementById('campoFechaPrevista').value;
    const obsEntrega = document.getElementById('campoObsEntrega').value.trim();
    const usrEntrega = document.getElementById('campoUsuarioEntrega').value;

    if (new Date(fechaPrevistaVal) < new Date(fechaPrestamoVal)) {
      mostrarAviso('La fecha prevista no puede ser anterior a la fecha de préstamo.');
      return;
    }

    const eq = equipos.find((item) => item.id === idEquipo);
    if (!eq || eq.estado !== 'Disponible') {
      mostrarAviso('El equipo seleccionado no está disponible.');
      return;
    }

    eq.estado = 'Prestado';
    prestamos.unshift({
      id: prestamos.length + 1,
      idEquipo,
      idSolicitante,
      usuarioEntrega: usrEntrega,
      fechaPrestamo: fechaPrestamoVal.replace('T', ' '),
      fechaPrevista: fechaPrevistaVal.replace('T', ' '),
      observaciones: obsEntrega
    });
    mostrarAviso(`Préstamo registrado para ${eq.inventario}.`);
  } else if (tipoModalActual === 'equipos') {
    const inventario = document.getElementById('campoInventario').value.trim();
    const idCategoria = Number(document.getElementById('campoIdCategoria').value);
    const descripcion = document.getElementById('campoDescripcion').value.trim();
    const marcaModelo = document.getElementById('campoMarcaModelo').value.trim();
    const estado = document.getElementById('campoEstadoDisp').value;
    const condicion = document.getElementById('campoCondicionFisica').value;

    if (equipos.some((item) => item.inventario.toLowerCase() === inventario.toLowerCase())) {
      mostrarAviso('Ese número de inventario ya existe.');
      return;
    }

    equipos.unshift({
      id: equipos.length + 1,
      inventario,
      descripcion,
      marcaModelo,
      idCategoria,
      estado,
      condicion,
      activo: estado !== 'Baja'
    });
    mostrarAviso(`Equipo ${inventario} agregado.`);
  } else if (tipoModalActual === 'categorias') {
    const nombre = document.getElementById('campoNombreCategoria').value.trim();
    if (categorias.some((c) => c.nombre.toLowerCase() === nombre.toLowerCase())) {
      mostrarAviso('Esa categoría ya existe.');
      return;
    }
    categorias.push({ id: categorias.length + 1, nombre });
    mostrarAviso(`Categoría "${nombre}" agregada.`);
  } else if (tipoModalActual === 'solicitantes') {
    const numEmpleado = document.getElementById('campoNumEmpleado').value.trim();
    const nombre = document.getElementById('campoNombreSolicitante').value.trim();
    const correo = document.getElementById('campoCorreoSolicitante').value.trim() || '—';
    const idDepto = Number(document.getElementById('campoIdDeptoSol').value);

    if (solicitantes.some((s) => s.numEmpleado.toLowerCase() === numEmpleado.toLowerCase())) {
      mostrarAviso('Ese número de empleado ya está registrado.');
      return;
    }
    solicitantes.push({
      id: solicitantes.length + 1,
      numEmpleado,
      nombre,
      correo,
      idDepto,
      activo: true
    });
    mostrarAviso(`Solicitante ${nombre} agregado.`);
  } else if (tipoModalActual === 'departamentos') {
    const nombre = document.getElementById('campoNombreDepto').value.trim();
    if (departamentos.some((d) => d.nombre.toLowerCase() === nombre.toLowerCase())) {
      mostrarAviso('Ese departamento ya existe.');
      return;
    }
    departamentos.push({ id: departamentos.length + 1, nombre });
    mostrarAviso(`Departamento "${nombre}" agregado.`);
  } else if (tipoModalActual === 'usuarios') {
    const username = document.getElementById('campoUsername').value.trim();
    const nombre = document.getElementById('campoNombreUsuario').value.trim();
    const rol = document.getElementById('campoRolUsuario').value;

    if (usuariosSistema.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      mostrarAviso('Ese nombre de usuario ya existe.');
      return;
    }

    const nuevoUsuario = {
      id: usuariosSistema.length + 1,
      username,
      nombre,
      rol,
      activo: true
    };
    usuariosSistema.push(nuevoUsuario);

    if (selectorUsuarioActivo) {
      const opt = document.createElement('option');
      opt.value = username;
      opt.dataset.nombre = nombre;
      opt.dataset.rol = rol;
      opt.textContent = `${username} · ${nombre}`;
      selectorUsuarioActivo.appendChild(opt);
    }
    mostrarAviso(`Usuario ${username} agregado.`);
  }

  modalRegistro.close();
  actualizarContadores();
  renderizarTabla();
});

// ============================================================
// Eventos generales
// ============================================================

if (buscador) buscador.addEventListener('input', renderizarTabla);
if (filtroEstado) filtroEstado.addEventListener('change', renderizarTabla);

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    navItems.forEach((btn) => btn.classList.remove('active'));
    item.classList.add('active');
    pestanaActiva = item.dataset.tab || 'prestamos';

    const meta = metaPestanas[pestanaActiva];
    if (meta && tituloSeccion) tituloSeccion.textContent = meta.titulo;
    if (meta && subtituloSeccion) subtituloSeccion.textContent = meta.subtitulo;

    actualizarBotonPrincipal();
    renderizarTabla();
  });
});

if (btnAccionPrincipal) {
  btnAccionPrincipal.addEventListener('click', () => abrirModalPorTipo(pestanaActiva));
}
if (btnCerrarModal) btnCerrarModal.addEventListener('click', () => modalRegistro.close());
if (btnCancelarModal) btnCancelarModal.addEventListener('click', () => modalRegistro.close());

cuerpoTabla.addEventListener('click', (evento) => {
  const boton = evento.target.closest('button[data-accion]');
  if (!boton) return;

  const accion = boton.dataset.accion;
  const idEquipo = Number(boton.dataset.idEquipo);
  const eq = equipos.find((item) => item.id === idEquipo);
  if (!eq) return;

  if (accion === 'prestar') {
    abrirModalPorTipo('prestamos', idEquipo);
  } else if (accion === 'devolver') {
    if (usuarioActual.rol !== 'Administrador') {
      mostrarAviso('Tu rol actual es Consulta; cambia a un usuario Administrador para devolver equipos.');
      return;
    }
    equipoIdEnDevolucion = idEquipo;
    document.getElementById('detalleEquipoDevolucion').textContent = `${eq.inventario} — ${eq.descripcion} (${eq.marcaModelo})`;
    document.getElementById('selectCondicionDev').value = 'Buena';
    document.getElementById('inputRecibeDev').value = usuarioActual.username;
    document.getElementById('inputObsDev').value = '';
    modalDevolucion.showModal();
  }
});

document.getElementById('btnCerrarModalDev').addEventListener('click', () => modalDevolucion.close());
document.getElementById('btnCancelarModalDev').addEventListener('click', () => modalDevolucion.close());

document.getElementById('formDevolucion').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!equipoIdEnDevolucion) return;

  const eq = equipos.find((item) => item.id === equipoIdEnDevolucion);
  if (!eq) return;

  const condicion = document.getElementById('selectCondicionDev').value;
  eq.condicion = condicion;
  eq.estado = condicion === 'Con falla' ? 'Mantenimiento' : 'Disponible';

  const idxPrestamo = prestamos.findIndex((p) => p.idEquipo === eq.id);
  if (idxPrestamo !== -1) prestamos.splice(idxPrestamo, 1);

  modalDevolucion.close();
  equipoIdEnDevolucion = null;
  actualizarContadores();
  renderizarTabla();
  mostrarAviso(`${eq.inventario} devuelto (${eq.estado}).`);
});

// Inicialización
sincronizarUsuarioActivo();
actualizarContadores();
renderizarTabla();