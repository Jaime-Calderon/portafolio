import type { PosDemoContent } from '../types/index.ts'

/** Textos en español de la demo "Punto de venta". */
export const pos: PosDemoContent = {
  // ─── Nombre, presentación y pasos ───
  tab: 'Punto de venta',
  windowTitle: 'Punto de venta · Restaurante Demo',
  features: {
    audience: 'Para restaurantes, cafeterías y bares',
    headline: 'Tu restaurante en orden, de la primera comanda al corte de caja',
    summary:
      'Un punto de venta hecho para un restaurante real, donde ya se usa todos los días. Los meseros toman la orden, la cocina la ve al instante, el cobro sale sin calculadora y el dueño sabe cómo le fue aunque no esté ahí.',
    highlights: [
      'Ya se usa a diario en un restaurante',
      'El corte le llega al dueño por WhatsApp',
      'Estadísticas para decidir con datos',
    ],
  },
  steps: [
    {
      title: 'Mesas y pedido',
      description: 'Elige la mesa, cuántos comensales son y arma la cuenta en segundos.',
      hint: 'Toca un platillo para agregarlo a la cuenta.',
      what:
        'El mesero elige la mesa, anota cuántos comensales son y toca los platillos. La cuenta se arma sola, con cantidades y subtotal, y de un vistazo se ve qué mesas están ocupadas.',
      why:
        'Adiós a las comandas en papel que nadie entiende y a las cuentas sumadas a mano: cada platillo ya trae su precio, así que el total siempre cuadra.',
      gain: 'Atiendes más rápido en la hora pico y ningún platillo se pierde entre papelitos.',
    },
    {
      title: 'Cocina',
      description: 'La comanda llega sola a la pantalla de cocina, con su tiempo de espera.',
      hint: 'Marca una comanda como lista.',
      what:
        'En cuanto el mesero manda la orden, la comanda aparece en la pantalla de cocina con su mesa y el tiempo que lleva esperando. Cuando el platillo sale, cocina la marca como lista.',
      why:
        'Nada de gritos ni papelitos perdidos: en cocina ven todas las comandas en un solo lugar y saben cuál lleva más tiempo.',
      gain: 'Los platillos salen más parejos y tus clientes esperan menos (y se quejan menos).',
    },
    {
      title: 'Cobro',
      description: 'Efectivo, tarjeta o transferencia, con propina y cálculo del cambio.',
      hint: 'Elige la forma de pago y la propina, y cobra.',
      what:
        'Eliges efectivo, tarjeta o transferencia y la propina. Si pagan en efectivo, tocas con cuánto pagaron y el sistema te dice el cambio exacto.',
      why:
        'Cero calculadora y cero errores con el cambio, aunque te paguen con un billete de $500 a las 11 de la noche.',
      gain: 'Cada peso queda registrado con su forma de pago, y por eso el corte sale casi solo.',
    },
    {
      title: 'Corte de caja',
      description:
        'El corte del turno en vivo: ventas, cajón de efectivo, movimientos y bitácora. Al cerrar, le llega al dueño por WhatsApp.',
      hint: 'Registra una salida de caja, cuenta el efectivo y cierra el turno.',
      what:
        'Durante el turno ves en vivo las ventas, las propinas, los descuentos y cuánto efectivo debería haber en el cajón. Registras entradas y salidas con su motivo, cuentas el efectivo y cierras el turno. Al cerrar, el resumen le llega al dueño por WhatsApp.',
      why:
        'Si falta o sobra dinero, lo ves en ese momento y no a fin de mes. Y la bitácora dice quién hizo qué y a qué hora.',
      gain:
        'Duermes tranquilo: sabes cuánto entró, cuánto salió y si el cajón cuadra, aunque ese día no hayas ido al restaurante.',
    },
    {
      title: 'Estadísticas',
      description:
        'Ventas por hora y por día, lo más vendido, cada mesero y la comparación contra el periodo anterior.',
      hint: 'Cambia el periodo y ordena los productos por piezas o por ventas.',
      what:
        'Ventas por hora, por día o por semana, comparadas con el periodo anterior. Ves lo más pedido, lo que más dinero deja, lo que casi nadie pide y cuánto vende cada mesero. Los reportes también salen en PDF.',
      why:
        'Los números te cuentan cosas que a simple vista no se ven, como que lo que más se pide no siempre es lo que más deja.',
      gain: 'Decides con datos: cuánta gente poner en la hora pico, qué platillo promover y cuál sacar del menú.',
    },
  ],

  // ─── Mesas y pedido ───
  tablesLabel: 'Mesas',
  tableName: (table) => `Mesa ${table}`,
  free: 'Libre',
  busy: 'Ocupada',
  categoriesLabel: 'Categorías del menú',
  categories: [
    {
      name: 'Comida',
      items: [
        { id: 'tacos', name: 'Tacos al pastor', price: 45 },
        { id: 'enchiladas', name: 'Enchiladas verdes', price: 120 },
        { id: 'pozole', name: 'Pozole rojo', price: 135 },
      ],
    },
    {
      name: 'Bebidas',
      items: [
        { id: 'horchata', name: 'Agua de horchata', price: 35 },
        { id: 'limonada', name: 'Limonada', price: 35 },
        { id: 'cafe', name: 'Café de olla', price: 30 },
      ],
    },
    {
      name: 'Postres',
      items: [
        { id: 'flan', name: 'Flan napolitano', price: 55 },
        { id: 'churros', name: 'Churros', price: 50 },
        { id: 'pastel', name: 'Pastel de elote', price: 60 },
      ],
    },
  ],
  lineItem: (quantity, item) => `${quantity}× ${item}`,
  checkTitle: 'Cuenta',
  emptyCheck: 'La cuenta está vacía. Toca un platillo para agregarlo.',
  removeOne: (item) => `Quitar ${item}`,
  guestsLabel: 'Comensales',
  addGuest: 'Agregar comensal',
  removeGuest: 'Quitar comensal',
  subtotal: 'Subtotal',
  total: 'Total',
  sendToKitchen: 'Enviar a cocina',
  inKitchen: 'En cocina',
  paidBadge: 'Cobrada',
  newCheck: 'Nueva cuenta',

  // ─── Cocina ───
  kitchenTitle: 'Comandas en cocina',
  justNow: 'Ahora',
  minutesAgo: (minutes) => `Hace ${minutes} min`,
  markReady: 'Marcar lista',
  ready: 'Lista',
  notSent: 'Tu cuenta todavía no llega a cocina.',
  sendNow: 'Enviarla ahora',
  otherTickets: [
    {
      table: 2,
      minutes: 12,
      items: [
        { id: 'enchiladas', quantity: 2 },
        { id: 'limonada', quantity: 2 },
      ],
    },
    {
      table: 5,
      minutes: 4,
      items: [
        { id: 'pozole', quantity: 1 },
        { id: 'cafe', quantity: 1 },
      ],
    },
  ],

  // ─── Cobro ───
  paymentMethod: 'Forma de pago',
  methods: { cash: 'Efectivo', card: 'Tarjeta', transfer: 'Transferencia' },
  tip: 'Propina',
  tipOption: (percent) => (percent === 0 ? 'Sin propina' : `${percent}%`),
  received: 'Recibido',
  exact: 'Exacto',
  changeDue: (amount) => `Cambio: ${amount}`,
  charge: (amount) => `Cobrar ${amount}`,
  goToOrder: 'Ir al pedido',
  paidTitle: '¡Pago registrado!',
  paidDetail: (amount, method) => `Se cobraron ${amount} con ${method.toLowerCase()}.`,
  viewShiftCut: 'Ver el corte',

  // ─── Corte de caja ───
  shiftOpen: 'Turno abierto',
  shiftClosed: 'Turno cerrado',
  live: 'En vivo',
  openingTime: '13:00',
  openedBy: 'Caja',
  openedAt: (time, person, cash) => `Lo abrió ${person} a las ${time}, con un fondo de ${cash}.`,
  netTotal: 'Total real',
  netTotalDetail: (sales, outs, ins) => `Ventas ${sales} − salidas ${outs} + entradas ${ins}`,
  sales: 'Ventas',
  ordersPaid: 'Pedidos cobrados',
  cancelled: (count) => (count === 1 ? '1 cancelado' : `${count} cancelados`),
  averageTicket: 'Ticket promedio',
  tips: 'Propinas',
  guests: 'Comensales',
  perGuest: (amount) => `${amount} por persona`,
  discounts: 'Descuentos y cortesías',
  byMethod: 'Por forma de pago',
  drawerTitle: 'Cajón de efectivo',
  openingCash: 'Fondo',
  cashSales: 'Cobros en efectivo',
  cashIn: 'Entradas',
  cashOut: 'Salidas',
  expectedCash: 'Teórico',
  countedCash: 'Contado',
  countPlaceholder: '¿Cuánto hay?',
  countForMe: 'Contar por mí',
  difference: 'Descuadre',
  balanced: 'Cuadra exacto',
  over: (amount) => `Sobran ${amount}`,
  short: (amount) => `Faltan ${amount}`,
  movementsTitle: 'Movimientos de caja',
  movementTypes: { in: 'Entrada', out: 'Salida' },
  amountLabel: 'Monto',
  conceptLabel: 'Concepto',
  conceptPlaceholder: 'Ej. compra de gas',
  addMovement: 'Registrar',
  baseMovements: [
    { type: 'out', amount: 350, concept: 'Hielo y limones', by: 'Caja' },
    { type: 'in', amount: 500, concept: 'Cambio para el cajón', by: 'Gerencia' },
  ],
  you: 'Tú',
  logTitle: 'Bitácora del turno',
  baseLog: [
    { time: '20:41', text: 'Mesero 2 cobró la Mesa 1 ($612, tarjeta)' },
    { time: '20:15', text: 'Gerencia registró una entrada de $500: cambio para el cajón' },
    { time: '18:02', text: 'Caja registró una salida de $350: hielo y limones' },
    { time: '13:00', text: 'Caja abrió el turno con un fondo de $1,000' },
  ],
  logSent: (table) => `Enviaste la ${table} a cocina`,
  logPaid: (table, amount, method) => `Cobraste la ${table} (${amount}, ${method.toLowerCase()})`,
  logMovement: (type, amount, concept) => `Registraste una ${type.toLowerCase()} de ${amount}: ${concept}`,
  logClosed: (difference) => `Cerraste el turno · descuadre ${difference}`,
  closeShift: 'Cerrar turno',
  closeNeedsCount: 'Para cerrar, primero cuenta el efectivo del cajón.',
  reopenShift: 'Volver al turno',
  whatsappTitle: 'Así le llega el corte al dueño por WhatsApp',
  whatsappHeader: 'Restaurante Demo · Corte de turno',
  whatsappOrders: (paid, cancelled, ticket) =>
    `Pedidos: ${paid} cobrados · ${cancelled} cancelados · ticket prom. ${ticket}`,

  // ─── Estadísticas ───
  periodsLabel: 'Periodo',
  periods: {
    shift: {
      label: 'Este turno',
      previous: 'vs. el turno anterior',
      chartTitle: 'Ventas por hora',
      axis: 'Hora',
    },
    week: {
      label: 'Últimos 7 días',
      previous: 'vs. los 7 días anteriores',
      chartTitle: 'Ventas por día',
      axis: 'Día',
    },
    month: {
      label: 'Últimos 30 días',
      previous: 'vs. los 30 días anteriores',
      chartTitle: 'Ventas por semana',
      axis: 'Semana',
    },
  },
  hourLabel: (hour) => `${hour}:00`,
  weekdays: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  weekLabel: (week) => `Sem. ${week}`,
  showTable: 'Ver tabla',
  showChart: 'Ver gráfica',
  peak: 'Pico',
  includesDemo: 'Incluye lo que cobraste en la demo.',
  missingDemo: 'Cobra una cuenta y la verás reflejada aquí.',
  goToPayment: 'Ir a cobrar',
  productsTitle: 'Productos más vendidos',
  productColumns: { product: 'Producto', pieces: 'Piezas', revenue: 'Ventas', share: '% piezas' },
  sortBy: 'Ordenar por',
  sortOptions: { pieces: 'Piezas', revenue: 'Ventas' },
  waitersTitle: 'Ventas por mesero',
  waiterName: (index) => `Mesero ${index}`,
  checksCount: (count) => (count === '1' ? '1 cuenta' : `${count} cuentas`),
  insightsTitle: 'Lo que dicen los números',
  insightPeak: {
    shift: (hour, amount) =>
      `Tu hora más fuerte es de ${hour}:00 a ${hour + 1}:00 (${amount}): ahí conviene tener más meseros y la cocina lista.`,
    week: (day, amount) =>
      `Tu mejor día es el ${['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'][day] ?? ''} (${amount}). Úsalo para reforzar personal o lanzar promociones.`,
    month: (week, amount) => `La semana ${week} fue la más fuerte del mes (${amount}).`,
  },
  insightStar: (name, share) => `${name} es lo más pedido: ${share} de las piezas.`,
  insightEarner: (name, amount) =>
    `${name} es lo que más dinero deja (${amount}), aunque no sea lo más pedido.`,
  insightStarEarner: (name, amount) =>
    `${name} es lo más pedido y también lo que más dinero deja (${amount}).`,
  insightLow: (name, pieces) =>
    `${name} casi no se vende (${pieces} piezas): revisa su precio, su lugar en el menú o si conviene quitarlo.`,
  pdfTitle: 'Reportes en PDF',
  pdfOptions: ['Últimos 7 días', 'Semana pasada', 'Elegir fechas'],
  pdfNote:
    'En el sistema real, esto descarga un PDF con las ventas, los turnos, los descuentos, los movimientos y la bitácora del periodo.',
}
