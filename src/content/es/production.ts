import type { ProductionDemoContent } from '../types/index.ts'

/** Textos en español de la demo "Seguimiento de producción". */
export const production: ProductionDemoContent = {
  // ─── Nombre, presentación y pasos ───
  tab: 'Seguimiento de producción',
  windowTitle: 'Producción · Taller Demo',
  features: {
    audience: 'Para talleres, fábricas y negocios que trabajan sobre pedido',
    headline: 'Cada pedido, de la cotización a la entrega, sin perderle la pista',
    summary:
      'Un sistema interno para saber en qué va cada pedido, quién lo tiene, qué material falta y qué se acordó en la junta. En la demo es un taller de muebles de madera, pero la misma idea funciona en cualquier negocio que produce sobre pedido.',
    highlights: [
      'Estados claros: en tiempo, en riesgo o atrasado',
      'Minutas que se arman solas',
      'Almacén, compras y pendientes conectados',
    ],
  },
  steps: [
    {
      title: 'Tablero y estados',
      description:
        'Todos los pedidos, la etapa en la que va cada uno y si van en tiempo, en riesgo, atrasados o en pausa.',
      hint: 'Filtra por estado o toca un pedido para ver su seguimiento.',
      what:
        'Todos los pedidos en un tablero, acomodados por estado: en tiempo, en riesgo, atrasados y en pausa. Cada tarjeta dice el cliente, la etapa en la que va y la fecha de entrega, y con un filtro ves solo lo que te preocupa.',
      why: 'De un vistazo sabes qué va bien y qué se está atorando, sin tener que preguntar área por área.',
      gain: 'Te enteras de un retraso antes que tu cliente y le das fechas que sí puedes cumplir.',
    },
    {
      title: 'Seguimiento por etapas',
      description:
        'Cada etapa tiene un área responsable y solo esa área puede cerrarla. Todo queda en la bitácora.',
      hint: 'Cambia de área y completa la etapa, o pausa el pedido.',
      what:
        'Cada pedido avanza por sus etapas, de la cotización a la entrega, y cada etapa tiene un área responsable: solo esa área puede cerrarla. Si algo se atora, el pedido se pausa con su motivo, y todo queda en la bitácora.',
      why: 'Nadie se salta pasos ni da por terminado algo que no le toca, y cada pausa queda explicada.',
      gain: 'Menos "¿y eso quién lo tenía?": cada área sabe lo que le toca y tú ves dónde se junta el trabajo.',
    },
    {
      title: 'Almacén por lotes',
      description: 'Existencias por lote, con alertas de mínimo. Siempre se usa primero el lote más antiguo.',
      hint: 'Registra un consumo o pide a Compras lo que falta.',
      what:
        'Las existencias se llevan por lote, cada material con su mínimo. Al registrar un consumo, el sistema gasta primero el lote más antiguo, y si algo baja del mínimo, se marca en alerta y con un botón se le pide a Compras.',
      why:
        'El material viejo no se queda olvidado al fondo del almacén, y la alerta avisa antes de que algo se acabe.',
      gain: 'Menos merma, menos compras de última hora y menos pedidos detenidos por falta de material.',
    },
    {
      title: 'Bases de datos',
      description: 'Clientes, proveedores, productos y materiales en un solo lugar, con búsqueda.',
      hint: 'Busca un registro o agrega uno nuevo.',
      what:
        'Clientes, proveedores, productos y materiales en un solo lugar, con un buscador al que no le importan los acentos. Agregar un registro toma segundos, y la tabla de materiales sale directo del almacén.',
      why:
        'Se acabaron los Excel regados en cinco computadoras: todos consultan la misma información, siempre al día.',
      gain: 'Encuentras un teléfono, un precio o un proveedor en segundos, y nadie trabaja con datos viejos.',
    },
    {
      title: 'Junta y minuta',
      description: 'Asistencia, orden del día y acuerdos de la junta semanal. La minuta se arma sola.',
      hint: 'Marca quién vino, agrega un acuerdo y genera la minuta.',
      what:
        'En la junta semanal marcas quién vino, palomeas el orden del día y anotas los acuerdos. Con un botón se genera la minuta completa, lista para copiar y mandar.',
      why:
        'Lo que se acuerda queda por escrito en ese momento, no en la memoria de alguien, y nadie tiene que pasar la minuta en limpio después.',
      gain:
        'Juntas más cortas y acuerdos que sí se cumplen, porque todos saben qué se dijo y quién se comprometió.',
    },
    {
      title: 'Pendientes',
      description:
        'Cada pendiente con responsable y fecha. Los vencidos resaltan y los abiertos pasan a la siguiente junta.',
      hint: 'Cierra, reasigna o agrega un pendiente.',
      what:
        'Cada pendiente tiene responsable y fecha. Los vencidos resaltan, los que vienen de la junta pasada se marcan, y puedes filtrarlos por área o reasignarlos. Al cerrar la junta, lo que quedó abierto pasa a la siguiente.',
      why: 'Ningún pendiente se pierde entre una junta y otra, y queda claro quién tiene qué.',
      gain: 'Tu equipo cumple más sin que tengas que andar persiguiendo a nadie.',
    },
  ],

  // ─── Áreas, etapas y columnas del tablero ───
  areas: ['Ventas', 'Diseño', 'Compras', 'Taller', 'Calidad'],
  stages: [
    { name: 'Cotización', area: 0 },
    { name: 'Diseño y planos', area: 1 },
    { name: 'Aprobación del cliente', area: 0 },
    { name: 'Compra de material', area: 2 },
    { name: 'Corte', area: 3 },
    { name: 'Ensamble', area: 3 },
    { name: 'Lijado y acabado', area: 3 },
    { name: 'Control de calidad', area: 4 },
    { name: 'Entrega', area: 0 },
  ],
  columns: [
    { name: 'Cotización y diseño', stages: [0, 1, 2] },
    { name: 'Compras', stages: [3] },
    { name: 'Taller', stages: [4, 5, 6] },
    { name: 'Calidad y entrega', stages: [7, 8] },
  ],

  // ─── Tablero y estados ───
  statuses: {
    onTrack: 'En tiempo',
    atRisk: 'En riesgo',
    late: 'Atrasado',
    paused: 'En pausa',
    delivered: 'Entregado',
  },
  statusFilterLabel: 'Filtrar por estado',
  allOrders: 'Todos',
  orders: [
    {
      code: 'PED-2051',
      client: 'Restaurante Demo',
      product: 'Mesa de comedor de parota',
      stage: 1,
      status: 'onTrack',
      due: '15 ene',
    },
    {
      code: 'PED-2052',
      client: 'Oficinas Demo',
      product: 'Librero de pino de 2 m',
      stage: 2,
      status: 'paused',
      due: '9 ene',
      pauseReason: 1,
    },
    {
      code: 'PED-2053',
      client: 'Cliente particular',
      product: 'Juego de 6 sillas de encino',
      stage: 5,
      status: 'atRisk',
      due: '2 ene',
    },
    { code: 'PED-2054', client: 'Café Demo', product: 'Barra de cedro', stage: 3, status: 'late', due: '28 dic' },
    {
      code: 'PED-2055',
      client: 'Hotel Demo',
      product: '8 repisas flotantes',
      stage: 6,
      status: 'onTrack',
      due: '5 ene',
    },
    {
      code: 'PED-2056',
      client: 'Cliente particular',
      product: 'Puerta principal de caoba',
      stage: 7,
      status: 'onTrack',
      due: '30 dic',
    },
    {
      code: 'PED-2057',
      client: 'Tienda Demo',
      product: '40 tablas para picar',
      stage: 4,
      status: 'atRisk',
      due: '31 dic',
    },
    {
      code: 'PED-2058',
      client: 'Estudio Demo',
      product: 'Escritorio de nogal',
      stage: 0,
      status: 'onTrack',
      due: '20 ene',
    },
  ],
  dueOn: (date) => `Entrega: ${date}`,
  emptyColumn: 'Sin pedidos',

  // ─── Seguimiento por etapas ───
  orderLabel: 'Pedido',
  viewAs: 'Ver como',
  currentStage: 'Etapa actual',
  completeStage: 'Completar etapa',
  stageCompleted: (stage) => `Etapa «${stage}» completada.`,
  notYourTurn: (area) => `Esta etapa le toca a ${area}. Cambia de área para completarla.`,
  deliveredDetail: 'Pedido entregado: todas sus etapas están completas.',
  stageDone: 'Completada',
  stageCurrent: 'En curso',
  stagePending: 'Pendiente',
  pause: 'Pausar',
  resume: 'Reanudar',
  pauseReasonLabel: 'Motivo de la pausa',
  pauseReasons: ['Esperando material', 'Esperando al cliente', 'Máquina en mantenimiento'],
  pausedNotice: (reason) => `Pedido en pausa: ${reason.toLowerCase()}.`,
  resumedNotice: 'Pedido reanudado.',
  pausedHint: 'Reanuda el pedido para seguir con sus etapas.',
  historyTitle: 'Bitácora del pedido',
  historyCompleted: (area, stage) => `${area} completó «${stage}»`,
  historyPaused: (area, reason) => `${area} pausó el pedido: ${reason.toLowerCase()}`,
  historyResumed: (area) => `${area} reanudó el pedido`,
  daysAgo: (days) => (days === 0 ? 'Hoy' : days === 1 ? 'Ayer' : `Hace ${days} días`),
  now: 'Ahora',

  // ─── Almacén ───
  warehouseAlert: (count) =>
    count === 1 ? '1 material está bajo el mínimo' : `${count} materiales están bajo el mínimo`,
  warehouseOk: 'Todo el material está sobre el mínimo',
  materials: [
    {
      name: 'Tablón de pino de 2.5 m',
      unit: 'pzas',
      min: 40,
      use: 6,
      lots: [
        { code: 'L-118', received: '2 dic', quantity: 18 },
        { code: 'L-124', received: '16 dic', quantity: 60 },
      ],
    },
    {
      name: 'Triplay de abedul de 18 mm',
      unit: 'hojas',
      min: 12,
      use: 2,
      lots: [
        { code: 'L-120', received: '5 dic', quantity: 4 },
        { code: 'L-127', received: '20 dic', quantity: 10 },
      ],
    },
    {
      name: 'Barniz poliuretano mate',
      unit: 'L',
      min: 20,
      use: 4,
      lots: [
        { code: 'L-115', received: '28 nov', quantity: 7 },
        { code: 'L-126', received: '18 dic', quantity: 9 },
      ],
    },
    {
      name: 'Tornillo para madera de 1½"',
      unit: 'pzas',
      min: 1500,
      use: 250,
      lots: [
        { code: 'L-110', received: '20 nov', quantity: 900 },
        { code: 'L-125', received: '17 dic', quantity: 2000 },
      ],
    },
    {
      name: 'Lija de grano 120',
      unit: 'pliegos',
      min: 50,
      use: 10,
      lots: [{ code: 'L-121', received: '9 dic', quantity: 64 }],
    },
    {
      name: 'Bisagra de cierre lento',
      unit: 'pzas',
      min: 30,
      use: 4,
      lots: [{ code: 'L-119', received: '3 dic', quantity: 22 }],
    },
  ],
  lotsLabel: 'Lotes',
  minimum: (amount) => `Mínimo: ${amount}`,
  belowMin: 'Bajo mínimo',
  enough: 'Suficiente',
  consume: (amount) => `Usar ${amount}`,
  fifoUsed: (amount, lots) =>
    lots.length === 1
      ? `Se usaron ${amount} del lote ${lots[0]}, el más antiguo.`
      : `Se usaron ${amount} de los lotes ${lots.join(' y ')}, del más antiguo al más nuevo.`,
  requestPurchase: 'Pedir a Compras',
  purchaseRequested: 'Pedido a Compras',
  purchaseNotice: (material) => `Solicitud enviada a Compras: ${material}. Ya quedó en sus pendientes.`,
  purchaseTask: (material) => `Comprar ${material.toLowerCase()}`,
  resetStock: 'Restablecer existencias',

  // ─── Bases de datos ───
  databasesLabel: 'Bases de datos',
  databases: [
    {
      name: 'Clientes',
      columns: ['Nombre', 'Tipo', 'Ciudad', 'Pedidos'],
      rows: [
        ['Restaurante Demo', 'Restaurante', 'Monterrey', '4'],
        ['Café Demo', 'Cafetería', 'Querétaro', '2'],
        ['Hotel Demo', 'Hotel', 'Mérida', '6'],
        ['Oficinas Demo', 'Corporativo', 'Ciudad de México', '3'],
        ['Tienda Demo', 'Tienda', 'Puebla', '5'],
        ['Estudio Demo', 'Arquitectura', 'León', '1'],
        ['Cliente particular', 'Persona', '—', '9'],
      ],
    },
    {
      name: 'Proveedores',
      columns: ['Nombre', 'Surte', 'Entrega en', 'Calificación'],
      rows: [
        ['Maderera Demo', 'Pino, encino y parota', '3 días', '4.8'],
        ['Triplay Demo', 'Triplay y MDF', '5 días', '4.5'],
        ['Acabados Demo', 'Barnices y tintas', '2 días', '4.7'],
        ['Herrajes Demo', 'Bisagras y jaladeras', '4 días', '4.2'],
        ['Ferretería Demo', 'Tornillería y lijas', '1 día', '4.6'],
      ],
    },
    {
      name: 'Productos',
      columns: ['Producto', 'Categoría', 'Madera', 'Fabricación'],
      rows: [
        ['Mesa de comedor', 'Mesas', 'Parota', '15 días'],
        ['Silla', 'Sillas', 'Encino', '4 días'],
        ['Librero', 'Almacenaje', 'Pino', '8 días'],
        ['Repisa flotante', 'Almacenaje', 'Pino', '2 días'],
        ['Puerta', 'Carpintería', 'Caoba', '10 días'],
        ['Barra', 'Comercial', 'Cedro', '12 días'],
        ['Tabla para picar', 'Cocina', 'Parota', '1 día'],
        ['Escritorio', 'Oficina', 'Nogal', '9 días'],
      ],
    },
  ],
  materialsTable: { name: 'Materiales', columns: ['Material', 'Existencia', 'Mínimo', 'Lotes'] },
  searchLabel: 'Buscar',
  searchPlaceholder: (table) => `Buscar en ${table.toLowerCase()}…`,
  recordsCount: (count) => (count === 1 ? '1 registro' : `${count} registros`),
  noResults: 'Sin resultados.',
  newRecord: 'Nuevo registro',
  newRecordLabel: 'Nombre del registro',
  save: 'Guardar',
  recordAdded: (name) => `Registro agregado: ${name}.`,
  materialsAuto: 'Esta tabla se actualiza sola con lo que pasa en el almacén.',

  // ─── Junta y minuta ───
  meetingTitle: 'Junta semanal',
  meetingDate: 'Lunes 28 de diciembre · 9:00',
  attendeesTitle: 'Asistentes',
  present: 'Presente',
  absent: 'Ausente',
  attendance: (present, total) => `${present} de ${total} áreas`,
  initialAbsent: [4],
  agendaTitle: 'Orden del día',
  agenda: [
    'Avance de pedidos y entregas de la semana',
    'Material bajo mínimo y compras',
    'Pendientes de la junta anterior',
    'Mantenimiento de la sierra de banco',
  ],
  agreementsTitle: 'Acuerdos',
  agreements: [
    'Priorizar la barra del PED-2054: ya va atrasada.',
    'Comprar barniz y bisagras antes del miércoles.',
  ],
  agreementLabel: 'Nuevo acuerdo',
  agreementPlaceholder: 'Escribe un acuerdo…',
  addAgreement: 'Agregar',
  generateMinute: 'Generar minuta',
  minuteTitle: (date) => `Minuta de la junta semanal · ${date}`,
  minuteAttendees: 'Asistieron',
  minuteAbsent: 'Ausentes',
  minuteAgenda: 'Temas',
  minuteAgreements: 'Acuerdos',
  minuteTasks: 'Pendientes',
  minuteTaskLine: (text, area, due, done) => `[${done ? 'x' : ' '}] ${text} — ${area}, para el ${due}`,
  covered: 'Tratado',
  notCovered: 'Sin tratar',
  copyMinute: 'Copiar minuta',
  copied: '¡Copiada!',
  previousMeetingsTitle: 'Juntas anteriores',
  previousMeetings: [
    { date: 'Lunes 21 de diciembre', summary: '5 áreas · 3 acuerdos · 6 de 8 pendientes cerrados' },
    { date: 'Lunes 14 de diciembre', summary: '4 áreas · 2 acuerdos · 7 de 7 pendientes cerrados' },
  ],

  // ─── Pendientes ───
  tasksTitle: 'Pendientes',
  tasks: [
    {
      text: 'Confirmar con el cliente las medidas del librero del PED-2052',
      area: 0,
      due: '23 dic',
      overdue: true,
      carried: true,
    },
    { text: 'Pedir barniz mate y bisagras', area: 2, due: '29 dic', overdue: false, carried: false },
    { text: 'Afilar las cuchillas de la sierra de banco', area: 3, due: '30 dic', overdue: false, carried: false },
    { text: 'Revisar el acabado de la puerta del PED-2056', area: 4, due: '29 dic', overdue: false, carried: false },
    { text: 'Enviar el render del escritorio del PED-2058', area: 1, due: '2 ene', overdue: false, carried: false },
    { text: 'Cotizar el flete de la barra del PED-2054', area: 2, due: '22 dic', overdue: true, carried: true },
    { text: 'Agendar la entrega de las repisas del PED-2055', area: 0, due: '5 ene', overdue: false, carried: false },
  ],
  tasksDone: (done, total) => `${done} de ${total} cerrados`,
  overdueCount: (count) => (count === 1 ? '1 vencido' : `${count} vencidos`),
  filterAll: 'Todas las áreas',
  passTo: 'Responsable',
  passedTo: (area) => `Pendiente pasado a ${area}.`,
  overdueLabel: 'Vencido',
  carriedLabel: 'De la junta anterior',
  dueLabel: (date) => `Para el ${date}`,
  newTaskLabel: 'Nuevo pendiente',
  newTaskPlaceholder: 'Escribe el pendiente…',
  newTaskArea: 'Responsable',
  newTaskDue: 'Para el',
  dueOptions: ['31 dic', '4 ene', '11 ene'],
  addTask: 'Agregar',
  taskAdded: (area) => `Pendiente agregado para ${area}.`,
  closeMeeting: 'Cerrar junta',
  meetingClosed: (open, date) =>
    open === 0
      ? 'Junta cerrada: no quedan pendientes abiertos.'
      : `Junta cerrada. ${open === 1 ? 'El pendiente abierto pasa' : `Los ${open} pendientes abiertos pasan`} a la junta del ${date}.`,
  nextMeetingDate: '4 de enero',
  meetingClosedBadge: 'Junta cerrada',
}
