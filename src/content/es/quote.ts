import type { QuoteContent } from '../types/index.ts'

/** Textos en español de la página "Cotizar". Los precios están en pricing.ts. */
export const quote: QuoteContent = {
  open: 'Cotizar',
  title: 'Cotiza tu proyecto',
  description: 'Cuéntame qué necesitas, paso a paso. Al final ves cómo quedó todo y qué sigue.',
  loading: 'Cargando…',

  // ─── Avance y botones ───
  stepOf: (step, total) => `Paso ${step} de ${total}`,
  optional: 'Opcional',
  previous: 'Atrás',
  next: 'Siguiente',
  unsure: 'Todavía no estoy seguro',
  submit: 'Enviar',
  sending: 'Enviando…',

  // ─── Paso 1: qué quiere hacer ───
  start: {
    title: '¿Qué quieres hacer?',
    hint: 'De aquí depende lo que te pregunto después.',
    options: {
      idea: { label: 'Empezar de cero', hint: 'Tengo la idea y quiero hacerla realidad' },
      design: { label: 'Construir un diseño que ya tengo', hint: 'Ya sé cómo se ve, falta que funcione' },
      existing: { label: 'Mejorar algo que ya existe', hint: 'Ya tengo una página, app o sistema' },
    },
  },

  // ─── Si ya tiene plataforma ───
  review: {
    title: 'Platícame de tu plataforma',
    hint: 'La reviso antes de la videollamada y ahí vemos qué le conviene.',
    need: {
      label: '¿Qué necesitas?',
      placeholder: 'Ej. que cargue más rápido, cobrar en línea, cambiarle el diseño…',
    },
    link: { label: 'Enlace o nombre de tu plataforma', placeholder: 'Ej. tunegocio.com.mx' },
    warning: 'No pongas contraseñas aquí. Si hace falta entrar, lo vemos en la videollamada.',
  },

  // ─── Si es algo nuevo: el proyecto ───
  project: {
    title: 'Arma tu proyecto',
    hint: 'Ve eligiendo. Tu lista y tu estimado van abajo.',
    users: {
      title: '¿Quién va a usar la plataforma?',
      owner: { label: 'Dueño', hint: 'Tú, quien administra' },
      options: {
        employees: { label: 'Empleados', hint: 'Tu equipo la usa para trabajar' },
        clients: { label: 'Clientes', hint: 'Entran con su propia cuenta' },
      },
    },
    platforms: {
      title: 'Plataforma',
      hint: 'Dónde se va a usar. Puedes elegir varias.',
      options: { web: 'Página web', ios: 'App iOS', android: 'App Android' },
    },
    domain: {
      title: 'Dirección de tu página',
      options: {
        basic: { label: 'Dirección básica', hint: 'Ej. tunegocio-adfee.web.app' },
        own: { label: 'Dominio propio', hint: 'Ej. tunegocio.com.mx' },
      },
    },
    focuses: {
      title: 'Enfoque',
      hint: 'Para qué la quieres. Puedes elegir varios.',
      locked: 'Primero elige una plataforma.',
      options: {
        internal: 'Funcionamiento interno',
        admin: 'Funcionamiento administrativo',
        pos: 'Punto de venta',
        loyalty: 'Programa de clientes',
        agenda: 'Agenda',
        store: 'Tienda en línea',
        payments: 'Cobro automático',
        other: 'Otro',
      },
      needsClients: 'Para usarlo, marca “Clientes” arriba.',
      other: { label: '¿Qué necesitas?', placeholder: 'Ej. controlar mis rentas' },
    },
    functions: {
      title: 'Funciones',
      hint: 'Lo que ya viene y lo que puedes agregar.',
      locked: 'Primero elige un enfoque.',
      includedLabel: 'Ya incluye',
      extrasLabel: 'Puedes agregar',
      available: (count) => `${count} ${count === 1 ? 'extra' : 'extras'} para agregar`,
      chosen: (count) => `${count} ${count === 1 ? 'extra elegido' : 'extras elegidos'}`,
      complete: 'Ya viene completo',
      included: {
        internal: ['Pendientes'],
        admin: ['Ingresos y gastos'],
        pos: ['Cobro en mostrador'],
        loyalty: ['Registro', 'Historial', 'Puntos'],
        agenda: ['Citas'],
        store: ['Catálogo', 'Carrito', 'Pedidos'],
        payments: ['Pago con tarjeta', 'Confirmación', 'Reembolsos'],
      },
      extras: {
        meetings: 'Juntas con minutas',
        prototypes: 'Seguimiento de productos',
        inventory: 'Inventario',
        gantt: 'Diagrama de Gantt',
        whiteboard: 'Pizarrón interactivo',
        reports: 'Reportes',
        cashCut: 'Corte de caja',
        reconciliation: 'Cuadre entre lo registrado y lo que existe',
        kitchen: 'Comandas a cocina',
        tables: 'Mesas',
        promotions: 'Promociones',
        birthday: 'Regalo de cumpleaños',
        staffAvailability: 'Disponibilidad por empleado',
        reminders: 'Recordatorios',
        recurring: 'Cobros recurrentes',
      },
      loyaltyNote: {
        business: 'Tu negocio registra a los clientes.',
        clients: 'Cada cliente entra con su cuenta.',
      },
      otherNote: 'Lo que escribas te lo cotizo en la propuesta.',
    },
    wishes: {
      title: '¿No encuentras lo que buscas?',
      hint: 'Dime una función y lo platicamos.',
      label: 'Función que te falta',
      placeholder: 'Ej. un reporte por WhatsApp cada noche',
      focusLabel: '¿Para qué enfoque es?',
      focusNone: 'No estoy seguro',
      add: 'Agregar',
      listLabel: 'Funciones que pediste',
      remove: (text) => `Quitar “${text}”`,
      full: 'Ya van cinco. Si falta algo más, cuéntamelo en tu mensaje al final.',
    },
    removed: {
      focuses: (names, count) =>
        `Quité ${names} porque ${count === 1 ? 'necesita' : 'necesitan'} que la usen tus clientes.`,
      extras: (names, count) => `También quité ${count === 1 ? 'su extra' : 'sus extras'}: ${names}.`,
      domain: 'También quité el dominio propio.',
    },
  },

  // ─── Información que ya tiene ───
  data: {
    question: '¿Necesitas que pase tu información actual a la nueva plataforma?',
    no: 'No',
    yes: 'Sí',
    which: '¿Cómo la tienes hoy?',
    options: {
      sheets: 'Excel o Google Sheets',
      system: 'Otro sistema o app',
      paper: 'Libreta o papel',
      other: 'Otro',
    },
    items: {
      sheets: 'Pasar datos de Excel',
      system: 'Pasar datos de otro sistema',
      paper: 'Pasar datos de libreta',
      other: 'Pasar otros datos',
    },
    other: { label: 'Escribe cómo la tienes', placeholder: 'Ej. mensajes de WhatsApp o fotos' },
  },

  // ─── Diseño ───
  look: {
    heading: {
      idea: {
        title: 'Cuéntame un poco más',
        hint: 'Todo aquí es opcional.',
      },
      design: {
        title: 'Partimos de lo que ya tienes',
        hint: 'Todo aquí es opcional.',
      },
    },
    picture: '¿Cómo te la imaginas?',
    style: {
      title: '¿Qué estética te gusta?',
      options: {
        minimal: { label: 'Limpia y sencilla', hint: 'Mucho espacio y pocos colores' },
        colorful: { label: 'Alegre y colorida', hint: 'Colores vivos y formas redondas' },
        elegant: { label: 'Elegante y oscura', hint: 'Fondos oscuros y detalles finos' },
        warm: { label: 'Cálida y artesanal', hint: 'Tonos tierra, se siente cercana' },
        serious: { label: 'Seria y profesional', hint: 'Azules, orden y datos claros' },
        open: { label: 'Proponme tú', hint: 'No sé todavía o me gustan varias' },
      },
    },
    material: 'Lleva a la videollamada todo el material que quieras: logo, fotos, textos, colores o ejemplos.',
    notes: {
      idea: {
        label: 'Colores, marcas o páginas que te gusten',
        placeholder: 'Ej. verde y crema, como el menú de mi cafetería',
      },
      design: {
        label: 'Enlace o descripción de tu diseño',
        placeholder: 'Ej. un enlace de Figma, Canva o Drive',
      },
    },
  },

  // ─── Barra con el rango ───
  total: {
    listLabel: 'Tu lista',
    empty: 'Aquí se va armando tu lista.',
    missing: (names) => `Te falta elegir ${names}`,
    missingNames: { platform: 'plataforma', focus: 'enfoque' },
    oneTime: 'Pago único estimado, MXN',
    to: 'a',
    announce: (min, max) => `Pago único estimado: de ${min} a ${max} pesos.`,
    from: 'Desde',
    announceFrom: (min) => `Pago único estimado: desde ${min} pesos.`,
    toQuote: 'Por cotizar',
    unsure: 'El rango te lo doy en la videollamada',
    disclaimer: {
      title: 'Es solo un estimado, no una promesa.',
      text: 'El precio y los datos reales te los confirmo al final, en la videollamada.',
    },
    note: 'El precio incluye un mes de capacitación y soporte.',
    change: 'Cambiar',
  },
  monthly: {
    title: 'Para que funcione bien',
    text: 'El precio ya incluye el primer mes de capacitación y soporte. Después te recomiendo una mensualidad: servidor y respaldos, actualizaciones y correcciones, soporte y cambios pequeños.',
    price: (amount) => `Desde ${amount} al mes a partir del segundo mes, aparte de este estimado.`,
  },

  // ─── Tiempo ───
  time: {
    usual: (min, max) => `Normalmente tarda de ${min} a ${max} semanas`,
    short: (min, max) => `De ${min} a ${max} semanas`,
    from: 'Cuenta desde el anticipo y desde que me entregas tu material.',
    unknown: 'Cuánto tarda te lo digo en la videollamada',
    sooner: '¿Lo necesitas en menos tiempo? Elige la fecha',
    anyDate: '¿Lo necesitas para una fecha?',
    extra: 'Si es menos tiempo del normal, se puede negociar por un precio extra, según la fecha.',
    clear: 'Quitar fecha',
    fit: {
      usual: 'Esa fecha parece entrar en el tiempo normal. Te lo confirmo en la propuesta.',
      rush: 'Es antes de lo normal. El precio extra por esa fecha lo vemos en la videollamada.',
      unknown: 'Anotada. En la videollamada vemos si esa fecha lleva un precio extra.',
    },
    toQuote: (date) => `Entregarlo para el ${date}`,
  },

  // ─── Negocio y datos ───
  business: {
    title: 'Tu negocio y el tiempo',
    hint: 'Para quién es y cuánto tardaría.',
    label: '¿Para qué negocio o proyecto es?',
    placeholder: 'Ej. una cafetería, un consultorio, una tienda en línea…',
  },
  details: {
    title: '¿Cómo te contacto?',
    hint: 'Te respondo a este correo en máximo 2 días hábiles.',
    name: 'Nombre',
    email: 'Correo electrónico',
    phone: 'Teléfono o WhatsApp',
    message: 'Algo más que quieras contarme',
    messagePlaceholder: 'Ideas, ejemplos que te gusten, dudas…',
  },

  // ─── Resumen ───
  summary: {
    title: 'Así quedó lo que quieres',
    hint: 'Revísalo y, si está bien, envíamelo.',
    want: 'Quieres',
    stage: 'Punto de partida',
    users: 'La van a usar',
    platforms: 'Plataforma',
    data: 'Pasar tu información actual',
    look: 'Diseño',
    need: 'Lo que necesitas',
    link: 'Tu plataforma',
    date: 'Lo necesitas para el',
    cost: 'Costo y tiempo',
    rangeIntro: 'Por lo que elegiste, ahorita te puedo dar este estimado:',
    included: 'Siempre incluye un mes de capacitación y soporte después de la entrega, para asegurar que todo funcione.',
    toQuote: {
      title: 'Por cotizar en videollamada',
      also: 'Además, por cotizar en videollamada',
      text: 'Todavía no sé cuánto costaría esto. Lo platicamos en la llamada y te doy su precio.',
    },
    unsure: {
      title: 'El rango te lo doy en la videollamada',
      text: 'Me cuentas con calma qué necesitas y ahí vemos cuánto costaría y cuánto tardaría.',
    },
    review: {
      title: 'Primero reviso lo que ya tienes',
      text: 'En la videollamada vemos qué le hace falta, cuánto costaría y cuánto tardaría.',
    },
    conditions: 'Condiciones',
    estimateCondition:
      'El precio y el tiempo son solo estimados, no una promesa. Los reales te los confirmo en la videollamada y quedan por escrito en la propuesta.',
    noRangeCondition: 'El precio final te lo confirmo en la propuesta.',
    thirdPartyCondition: 'Puede haber costos de terceros; te los detallo en la propuesta.',
    scopeCondition: 'Lo que no esté en la propuesta se cotiza aparte.',
    materialCondition: 'Los textos, las fotos y el logo me los das tú.',
    sheetsCondition: (rows) =>
      `Pasar tu Excel cubre hasta ${rows} filas ordenadas. Si es más, lo cotizo aparte.`,
    supportCondition:
      'El precio incluye un mes de capacitación y soporte a partir de la entrega. Después, la plataforma queda por tu cuenta.',
    supportMonthlyCondition: (amount) =>
      `El precio incluye un mes de capacitación y soporte a partir de la entrega. Después, la plataforma queda por tu cuenta o con la mensualidad que te recomiendo, desde ${amount}.`,
    nextSteps: 'Siguientes pasos',
    reviewStep: {
      title: 'Reviso tu plataforma',
      description: 'La veo antes de la llamada, para que nos rinda más.',
    },
  },

  // ─── Errores, gracias y correo de respaldo ───
  errors: {
    platform: 'Elige al menos una plataforma.',
    focus: 'Elige al menos un enfoque.',
    other: 'Cuéntame en una frase qué necesitas.',
    data: 'Elige al menos una opción.',
    dataOther: 'Cuéntame en una frase cómo la tienes.',
    pickOne: 'Elige una opción.',
    required: 'Este campo es obligatorio.',
    email: 'Revisa tu correo, parece que le falta algo.',
    phone: 'Revisa el número, parece que le falta algo.',
    date: 'Elige una fecha a partir de mañana.',
    send: 'No se pudo enviar. Revisa tu conexión e inténtalo otra vez, o mándamelo por correo: ya va escrito.',
  },
  sendByMail: 'Mandar por correo',
  success: {
    title: (name) => `¡Muchas gracias, ${name}!`,
    description: 'Ya recibí tu proyecto. Te escribo en máximo 2 días hábiles para agendar la videollamada, a este correo:',
    testNote: 'Prueba en tu computadora: esto no se guardó, porque todavía falta conectar Firebase.',
    recap: 'Resumen',
    labels: {
      business: 'Negocio',
      project: 'Proyecto',
      data: 'Pasar tu información actual',
      cost: 'Precio estimado',
      toQuote: 'Por cotizar en videollamada',
      time: 'Tiempo normal',
      date: 'Lo necesitas para el',
    },
    later: 'Lo vemos en la videollamada',
    prepare: 'Para la videollamada',
    prepareItems: {
      platform: 'Tu plataforma abierta, para verla juntos',
      problems: 'Ejemplos de lo que te falla o quieres cambiar',
      design: 'Tu diseño, aunque no esté terminado',
      today: 'Cómo lo haces hoy: libreta, Excel o alguna app',
      toQuote: 'Detalles de lo que quedó por cotizar',
    },
    demos: 'Ver demos',
    again: 'Cotizar otro proyecto',
  },
  mail: {
    subject: 'Proyecto desde tu sitio',
    unsure: 'Todavía no estoy seguro',
    labels: {
      stage: 'Quiero',
      need: 'Lo que necesito',
      link: 'Mi plataforma',
      users: 'La van a usar',
      platforms: 'Plataforma',
      focuses: 'Enfoque',
      wishes: 'Otras funciones',
      data: 'Pasar mi información actual',
      estimate: 'Pago único estimado',
      monthly: 'Mensualidad recomendada',
      look: 'Diseño',
      business: 'Negocio o proyecto',
      time: 'Tiempo normal',
      date: 'Lo necesito para el',
      name: 'Nombre',
      email: 'Correo',
      phone: 'Teléfono o WhatsApp',
      message: 'Mensaje',
    },
  },
}
