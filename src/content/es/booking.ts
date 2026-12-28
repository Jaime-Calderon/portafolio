import type { BookingDemoContent } from '../types/index.ts'

/** Textos en español de la demo "Agenda de citas". */
export const booking: BookingDemoContent = {
  // ─── Nombre, presentación y pasos ───
  tab: 'Agenda de citas',
  windowTitle: 'Agenda · Estudio Demo',
  features: {
    audience: 'Para estudios, consultorios, barberías y cualquier negocio que trabaje con citas',
    headline: 'Tu agenda se llena sola, y cobras desde que reservan',
    summary:
      'Un sistema de citas en línea: tus clientes reservan y pagan desde el celular, el horario se aparta al momento y tú ves tu agenda, tu dinero y tus paquetes en un solo lugar. Es un proyecto de ejemplo para que veas cómo funcionaría en tu negocio.',
    highlights: [
      'Reservas a cualquier hora, sin empalmes',
      'Anticipos y pagos en línea',
      'Paquetes y cuentas de clientes',
    ],
  },
  steps: [
    {
      title: 'Reservar en línea',
      description:
        'Tu cliente elige servicio, día y hora desde su celular, y solo ve los horarios que de verdad están libres.',
      hint: 'Elige un servicio, un día y una hora libre.',
      what:
        'Tu cliente abre tu enlace, elige el servicio y ve solo las horas en las que cabe: si un masaje dura 90 minutos, no le ofrece un horario que choque con otra cita o con tu hora de comida.',
      why:
        'Nadie tiene que mandarte “¿tienes lugar mañana?” y esperar a que contestes. Reserva a las 11 de la noche si quiere, y tú sigues durmiendo.',
      gain: 'Más citas sin estar pegado al WhatsApp, y cero empalmes en tu agenda.',
    },
    {
      title: 'Pagar y apartar',
      description:
        'Aparta con anticipo, paga todo, compra un paquete o usa el que ya tiene. En cuanto paga, el horario se bloquea.',
      hint: 'Elige cómo pagar y aparta la cita.',
      what:
        'Antes de confirmar, tu cliente paga un anticipo, la cita completa o un paquete con descuento; si ya tiene paquete, usa una de sus sesiones. En cuanto paga, ese horario deja de aparecer para los demás.',
      why: 'Quien ya pagó, llega. Y el paquete con descuento convence solito a tu cliente de regresar.',
      gain: 'Menos citas perdidas, dinero por adelantado y clientes que ya te pagaron sus siguientes visitas.',
    },
    {
      title: 'Tu agenda',
      description: 'Tus citas de cada día: quién viene, a qué hora, qué pagó y cuánto falta por cobrar.',
      hint: 'Toca una cita para cobrarla, o un hueco libre para bloquearlo.',
      what:
        'Ves cada día como una línea de tiempo, con lo que pagó cada quien y lo que falta. Cobras el resto con un toque, marcas a quien no llegó y bloqueas los huecos en los que no puedes atender.',
      why: 'Lo que antes vivía en una libreta, en el WhatsApp y en tu memoria ahora está en una sola pantalla.',
      gain: 'En cinco segundos sabes cómo viene tu día y cuánto dinero te falta por cobrar.',
    },
    {
      title: 'Tu dinero',
      description:
        'Lo que cobraste hoy y en la semana, cómo te pagan y lo que ya tienes pagado de los próximos días.',
      hint: 'Aparta o cobra algo en la demo y mira cómo cambian los números.',
      what:
        'Ves lo que cobraste hoy y en los últimos 7 días, día por día, y cómo te pagan: en línea, en efectivo, con tarjeta o por transferencia. También cuánto ya está pagado de tus próximas citas y cuánto falta.',
      why: 'Dejas de adivinar si te fue bien: los números se acomodan solos con cada cobro.',
      gain: 'Decides con datos: qué servicio te deja más, qué días flojean y cuánto te va a entrar la próxima semana.',
    },
    {
      title: 'Paquetes y clientes',
      description: 'Vende paquetes de sesiones, ve cuántas le quedan a cada cliente y reserva a su nombre.',
      hint: 'Vende un paquete o reserva a nombre de un cliente.',
      what:
        'Armas paquetes con descuento y los vendes en línea o en tu mostrador. Cada cliente tiene su cuenta, con sus visitas, lo que ha gastado, las sesiones que le quedan y su próxima cita.',
      why:
        'Conoces a tus clientes: quién viene seguido, a quién le queda una sola sesión y quién viene por primera vez.',
      gain: 'Dinero por adelantado con cada paquete, y clientes que regresan porque ya pagaron.',
    },
  ],

  // ─── Negocio, horario, servicios y paquetes ───
  business: 'Estudio Demo',
  hourCycle: 'h23',
  today: 'Hoy',
  tomorrow: 'Mañana',
  minutes: (value) => `${value} min`,
  services: ['Masaje relajante', 'Masaje profundo', 'Facial hidratante', 'Reflexología'],
  packages: ['5 masajes relajantes', '3 masajes profundos', '4 faciales'],

  // ─── Celular: reservar ───
  hello: (name) => `Hola, ${name}`,
  bookTitle: 'Reserva tu cita',
  serviceLabel: 'Servicio',
  dayLabel: 'Día',
  dayFull: 'Lleno',
  timeLabel: 'Hora',
  takenHint: 'Las horas tachadas ya están ocupadas.',
  taken: 'ocupado',
  noTimes: 'Ese día ya no hay lugar para este servicio. Prueba con otro día.',
  continueTo: (day, time) => `Continuar · ${day}, ${time}`,
  pickTime: 'Elige una hora',

  // ─── Celular: pagar y apartar ───
  confirmTitle: 'Confirma tu cita',
  back: 'Regresar',
  bookingAs: 'Reservas como',
  change: 'Cambiar',
  accountsLabel: 'Cuentas de prueba',
  firstVisit: 'Primera visita',
  visitsCount: (count) => (count === 1 ? '1 visita' : `${count} visitas`),
  packageLeft: (name, left) => `${name} · ${left === 1 ? 'queda 1' : `quedan ${left}`}`,
  payLabel: '¿Cómo quieres apartar?',
  payOptions: {
    deposit: 'Anticipo del 50 %',
    full: 'Pago completo',
    buyPackage: 'Comprar paquete',
    usePackage: 'Usar mi paquete',
  },
  depositDetail: (rest) => `El resto (${rest}) lo pagas en el estudio.`,
  fullDetail: 'Llegas sin nada pendiente.',
  buyPackageDetail: (name, savings) => `${name}: ahorras ${savings} y esta es tu primera sesión.`,
  usePackageDetail: (left, total) => `Te ${left === 1 ? 'queda 1' : `quedan ${left}`} de ${total} sesiones.`,
  noCharge: 'Sin costo',
  savedCard: 'Tarjeta de prueba •••• 4242',
  payButton: (amount) => `Pagar ${amount} y apartar`,
  usePackageButton: 'Apartar con mi paquete',
  simulated: 'Pago simulado: no se cobra nada.',
  policy: 'Puedes cambiar o cancelar sin costo hasta 24 horas antes.',
  slotGoneTitle: 'Esa hora ya no está libre',
  slotGoneText: 'Alguien más la apartó o el estudio la bloqueó. Elige otra y listo.',
  pickAnother: 'Elegir otra hora',
  doneTitle: (name) => `¡Listo, ${name}!`,
  doneSubtitle: 'Tu cita quedó apartada.',
  donePayment: {
    deposit: (paid, rest) => `Pagaste ${paid}; los otros ${rest} se pagan en el estudio.`,
    full: (paid) => `Pagaste ${paid}: no queda nada pendiente.`,
    buyPackage: (paid, left) =>
      `Pagaste ${paid} por tu paquete; te ${left === 1 ? 'queda 1 sesión' : `quedan ${left} sesiones`}.`,
    usePackage: (left) =>
      left === 0
        ? 'Usaste la última sesión de tu paquete.'
        : `Usaste tu paquete; te ${left === 1 ? 'queda 1 sesión' : `quedan ${left} sesiones`}.`,
  },
  doneReminder: 'Un día antes te llega un recordatorio por WhatsApp.',
  seeAgenda: 'Ver cómo le llega al negocio',
  bookAnother: 'Reservar otra cita',

  // ─── Agenda ───
  agendaTitle: 'Agenda',
  daysLabel: 'Días de la agenda',
  appointmentsCount: (count) => (count === 1 ? '1 cita' : `${count} citas`),
  dayStats: { count: 'Citas', expected: 'Esperado', paid: 'Ya pagado', pending: 'Por cobrar' },
  withPackageCount: (count) => `${count} con paquete`,
  lunch: 'Comida',
  free: 'Libre',
  blockAction: 'Bloquear',
  freeSlot: (time) => `Libre a las ${time}: bloquear`,
  blocked: 'Bloqueado',
  blockedSlot: (time) => `Bloqueado a las ${time}: liberar`,
  now: 'Ahora',
  newBadge: 'Nueva',
  states: {
    done: 'Atendida',
    noShow: 'No asistió',
    package: 'Con paquete',
    paid: 'Pagada',
    deposit: 'Anticipo',
    unpaid: 'Por cobrar',
  },
  detailLabel: 'Detalle de la cita',
  pickAppointment: 'Toca una cita para ver su detalle, o un hueco libre para bloquearlo.',
  detail: { when: 'Horario', price: 'Precio', paid: 'Pagado', balance: 'Resta' },
  reminderSent: 'Recordatorio por WhatsApp enviado.',
  reminderScheduled: 'El recordatorio por WhatsApp sale un día antes.',
  methodLabel: 'Forma de pago',
  methods: { online: 'En línea', cash: 'Efectivo', card: 'Tarjeta', transfer: 'Transferencia' },
  chargeAndClose: (amount) => `Cobrar ${amount} y cerrar`,
  markDone: 'Marcar como atendida',
  markNoShow: 'No asistió',
  cancel: 'Cancelar cita',
  chargeOnDay: 'Lo que falta se cobra el día de la cita.',
  doneNote: 'Atendida y pagada.',
  noShowNote: (kept) =>
    kept ? `No llegó, pero te quedaste con su anticipo de ${kept}.` : 'No llegó, y no había dejado anticipo.',
  chargedNotice: (amount, method) => `Cobraste ${amount} (${method}). Cita cerrada.`,
  doneNotice: 'Cita cerrada.',
  cancelledNotice: (name) => `Cancelaste la cita de ${name}: esa hora ya se puede reservar otra vez.`,
  creditNote: (amount) => `Su anticipo de ${amount} queda como saldo a favor.`,
  sessionBackNote: 'La sesión regresa a su paquete.',
  blockedNotice: (time) => `Bloqueaste las ${time}: ahí ya nadie puede reservar.`,
  unblockedNotice: (time) => `Las ${time} quedaron libres otra vez.`,

  // ─── Tu dinero ───
  moneyTitle: 'Tu dinero',
  moneySubtitle: 'Hoy y los últimos 7 días',
  collectedToday: 'Cobrado hoy',
  paymentsCount: (count) => (count === 1 ? '1 pago' : `${count} pagos`),
  includesDemo: 'Incluye lo que cobraste en la demo.',
  missingDemo: 'Aparta una cita o cobra algo en la demo y míralo aquí.',
  goToBook: 'Reservar desde el celular',
  last7: 'Últimos 7 días',
  vsPrevious: 'vs. los 7 días anteriores',
  pendingTitle: 'Por cobrar en tus próximas citas',
  pendingDetail: (count) => (count === 1 ? 'De 1 cita' : `De ${count} citas`),
  paidAheadTitle: 'Ya pagado por adelantado',
  paidAheadDetail: (count) =>
    count === 0
      ? 'Anticipos y pagos en línea'
      : count === 1
        ? 'Y 1 cita con paquete'
        : `Y ${count} citas con paquete`,
  chartTitle: 'Cobrado por día',
  chartAxis: 'Día',
  collected: 'Cobrado',
  peak: 'Mejor día',
  showTable: 'Ver tabla',
  showChart: 'Ver gráfica',
  methodsTitle: 'Cómo te pagan',
  methodGroups: { online: 'En línea, al reservar', cash: 'Efectivo', cardTransfer: 'Tarjeta o transferencia' },
  servicesTitle: 'Lo que viene, por servicio',
  bookingsCount: (count) => (count === 1 ? '1 cita' : `${count} citas`),
  noShowsNote: (count, kept) =>
    count === 1
      ? `Esta semana 1 cliente no llegó, pero su anticipo te dejó ${kept}.`
      : `Esta semana ${count} clientes no llegaron, pero sus anticipos te dejaron ${kept}.`,

  // ─── Paquetes y clientes ───
  packagesTitle: 'Paquetes',
  packageSessions: (count) => `${count} sesiones`,
  packageSavings: (amount) => `Tu cliente ahorra ${amount}`,
  soldThisMonth: 'Vendidos este mes',
  sessionsToUse: 'Sesiones por usar',
  sellTitle: 'Vender un paquete en el mostrador',
  sellPackage: 'Paquete',
  sellClient: 'Cliente',
  sellButton: (amount) => `Cobrar ${amount}`,
  soldNotice: (name, client, amount, method) => `Vendiste ${name} a ${client}: ${amount} (${method}).`,
  clientsTitle: 'Clientes',
  clientsCount: (count) => `${count} cuentas`,
  columns: { client: 'Cliente', visits: 'Visitas', spent: 'Gastado', package: 'Paquete', next: 'Próxima cita' },
  sessionsLeft: (count) => (count === 1 ? 'Queda 1' : `Quedan ${count}`),
  noPackage: 'Sin paquete',
  noNext: 'Sin cita',
  book: 'Reservar',
  bookFor: (name) => `Reservar a nombre de ${name}`,
}
