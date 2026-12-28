import { site } from './site.ts'
import type { Content } from './types.ts'

/**
 * Textos en español. Edítalos libremente: los componentes leen todo de aquí.
 * Los comentarios TODO marcan placeholders por completar.
 */
export const es: Content = {
  meta: {
    title: 'Jaime Calderón · Desarrollo web y apps para iOS y Android',
    description:
      'Desarrollo páginas web y apps para iOS y Android desde Ciudad de México. Conoce mis servicios, proyectos y forma de trabajo.',
  },

  a11y: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    homeLink: `${site.name}, ir al inicio`,
    opensInNewTab: '(se abre en una pestaña nueva)',
  },

  nav: {
    about: 'Sobre mí',
    services: 'Servicios',
    projects: 'Proyectos',
    process: 'Proceso',
    profile: 'Perfil',
    contact: 'Contacto',
  },

  controls: {
    languageLabel: 'Idioma',
    themeLabel: 'Tema',
    themeOptions: {
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Automático',
    },
  },

  hero: {
    greeting: 'Hola, soy',
    tagline: 'Desarrollo páginas web y apps para iOS y Android.',
    ctaProjects: 'Explorar proyectos',
    ctaServices: 'Explorar servicios',
    ctaCv: 'Descargar CV',
    cvUnavailable:
      'Mi CV estará disponible muy pronto. Mientras tanto, escríbeme y te lo comparto.',
  },

  about: {
    eyebrow: 'Sobre mí',
    title: 'Información básica',
    description:
      'Soy egresado de Ingeniería Mecánica de la Universidad Panamericana y trabajé como backend developer en una startup. Combino el rigor de la ingeniería con el desarrollo de software para crear sitios, apps y sistemas a la medida claros, rápidos y fáciles de usar.',
    locationLabel: 'Ubicación',
    location: 'Ciudad de México, México',
    languagesLabel: 'Lenguajes de programación',
    servicesLabel: 'Servicios',
    servicesLink: 'Ver servicios',
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Lo que puedo hacer por tu negocio',
    description:
      'Desde tu sitio web hasta una app en las tiendas de Apple y Google, a la medida de lo que necesitas.',
    items: [
      {
        icon: 'web',
        title: 'Desarrollo web',
        description:
          'Sitios y aplicaciones web rápidos, responsivos y fáciles de actualizar, para que tus clientes te encuentren y te contacten.',
        // TODO: confirmar las tecnologías que usas para web (tu CV no las menciona).
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        icon: 'ios',
        title: 'Apps para iOS',
        description:
          'Apps nativas para iPhone y iPad hechas con SwiftUI: fluidas y con el estilo que esperan los usuarios de Apple.',
        tags: ['Swift', 'SwiftUI'],
      },
      {
        icon: 'android',
        title: 'Apps para Android',
        description:
          'Apps para Android que se ven y funcionan bien en cualquier tamaño de pantalla.',
        // TODO: confirmar las tecnologías que usas para Android.
        tags: ['Kotlin', 'Jetpack Compose'],
      },
      {
        icon: 'loyalty',
        title: 'Programas de lealtad para restaurantes',
        description:
          'Sistemas de puntos y recompensas que motivan a tus clientes a regresar y te ayudan a conocerlos mejor.',
        tags: ['Web', 'iOS', 'Android'],
      },
    ],
  },

  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo reciente',
    description:
      'Algunos proyectos que he desarrollado. Por confidencialidad, no muestro nombres de empresas ni datos de sus clientes.',
    techLabel: 'Tecnologías',
    viewProject: 'Ver proyecto',
    viewDemo: 'Ver demo',
    privateProject: 'Proyecto privado · sin enlace público',
    githubCta: 'Ver más en GitHub',
    // Los proyectos reales van sin nombre de producto ni de empresa (así lo pediste).
    // `demo` abre su demo interactiva (los textos están en `demos`, al final de este archivo).
    items: [
      {
        title: 'Punto de venta para restaurantes',
        badge: 'En uso',
        description:
          'Punto de venta (POS) que ya se usa a diario en un restaurante real: pedidos por mesa, cocina, cobro, corte de caja por turno y estadísticas.',
        tech: ['React', 'TypeScript', 'Firebase'],
        demo: 'pos',
      },
      {
        title: 'Sistema de seguimiento de producción',
        badge: 'Uso interno',
        description:
          'Plataforma interna para una empresa de manufactura: sigue cada pedido de la cotización a la entrega, con estados de producción, almacén por lotes, bases de datos y un módulo de juntas con minutas y pendientes.',
        tech: ['React', 'JavaScript', 'Base de datos compartida'],
        demo: 'production',
      },
      // TODO: reemplazar este proyecto de ejemplo.
      {
        title: 'App de recompensas',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: app para iOS y Android donde los clientes acumulan puntos y los canjean por recompensas.',
        tech: ['SwiftUI', 'Kotlin', 'Firebase'],
        demo: 'rewards',
      },
    ],
  },

  process: {
    eyebrow: 'Proceso',
    title: 'Así trabajamos, paso a paso',
    description:
      'Un proceso claro para que siempre sepas en qué etapa va tu proyecto y qué sigue.',
    stepLabel: 'Paso',
    steps: [
      {
        icon: 'call',
        title: 'Videollamada',
        description:
          'Platicamos para conocer tus necesidades, tu negocio y lo que quieres lograr.',
      },
      {
        icon: 'proposal',
        title: 'Propuesta con paquetes',
        description:
          'Te envío una propuesta con paquetes claros (alcance, tiempos y costo) para que elijas el que mejor te funcione.',
      },
      {
        icon: 'build',
        title: 'Desarrollo con revisión a la mitad',
        description:
          'Construyo tu proyecto y a la mitad lo revisamos juntos para hacer ajustes a tiempo.',
      },
      {
        icon: 'delivery',
        title: 'Entrega y capacitación',
        description:
          'Te entrego todo funcionando y te enseño a usarlo y administrarlo con confianza.',
      },
    ],
  },

  profile: {
    eyebrow: 'Perfil',
    title: 'Formación y experiencia',
    description: 'Mi formación, experiencia, herramientas y certificaciones.',
    education: {
      title: 'Formación',
      items: [
        {
          degree: 'Ingeniería Mecánica',
          institution: 'Universidad Panamericana',
          // Ya terminaste la carrera (tu CV todavía dice "último semestre").
          // Si ya te titulaste, puedes cambiarlo a 'Titulado'.
          status: 'Egresado',
          description:
            'Diseño mecánico, mecánica de materiales, termodinámica y dinámica, con práctica en análisis estructural, manufactura y desarrollo de prototipos.',
        },
      ],
    },
    experience: {
      title: 'Experiencia',
      // De tu CV. Sin nombres de empresa por ahora (la startup ya venía sin nombre).
      // MJC sí aparece porque es un voluntariado, no un empleador.
      items: [
        {
          role: 'Red Bull SoapBox México',
          period: '2024',
          description:
            'Diseño integral del vehículo en SolidWorks con análisis estructural FEA, fabricación, pruebas y gestión del proyecto para la competencia oficial, transmitida en vivo a nivel nacional.',
        },
        {
          role: 'Backend developer · plataforma web (startup)',
          period: '2022 – 2023',
          description:
            'Desarrollo de funcionalidades backend; mantenimiento, pruebas y optimización del sistema, en coordinación directa con los equipos de diseño y frontend.',
        },
        {
          role: 'Tutor de matemáticas y física',
          period: '2020 – 2024',
          description:
            'Asesorías personalizadas en álgebra, cálculo y física, con ejercicios, guías y explicaciones paso a paso.',
        },
        {
          role: 'Voluntariado · MJC',
          period: '2011 – 2025',
          description:
            'Coordinación y liderazgo de grupos de jóvenes; planeación, organización y ejecución de actividades y eventos.',
        },
      ],
    },
    skills: {
      title: 'Habilidades técnicas',
      groups: [
        { category: 'Lenguajes', items: site.programmingLanguages },
        // TODO: confirmar (tu CV no menciona tecnologías web ni móviles; las supuse por tus servicios).
        {
          category: 'Web y móvil',
          items: ['SwiftUI', 'React', 'Jetpack Compose', 'Firebase', 'Git'],
        },
        {
          category: 'Ingeniería y análisis',
          items: [
            'SolidWorks (CSWA)',
            'ANSYS Workbench',
            'Análisis FEA',
            'Modelado 3D y GD&T',
            'DFM/DFA',
            'Manufactura y prototipos',
            'MATLAB',
            'Microsoft Office',
          ],
        },
        {
          category: 'Generales',
          items: [
            'Resolución de problemas',
            'Gestión básica de proyectos',
            'Trabajo multidisciplinario',
            'Comunicación técnica y enseñanza',
          ],
        },
      ],
    },
    certifications: {
      title: 'Certificaciones',
      items: [
        {
          title: 'SOLIDWORKS Design Associate (CSWA)',
          detail: 'ID de certificación: C-UVBXZPE29R',
        },
        { title: 'Inglés avanzado', detail: 'Cambridge First Certificate (FCE) y TOEFL' },
        {
          title: 'Santander Open Academy',
          detail:
            'ChatGPT Fundamentals, Escritura efectiva y persuasiva, Excel y Responsible prompting',
        },
      ],
    },
  },

  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proyecto en mente?',
    description: 'Cuéntame qué necesitas y te respondo lo antes posible.',
    emailLabel: 'Correo electrónico',
    emailCta: 'Escribir correo',
    copyCta: 'Copiar correo',
    copied: '¡Correo copiado!',
    form: {
      badge: 'Próximamente',
      title: 'Formulario guiado',
      description:
        'Muy pronto podrás describir tu proyecto paso a paso aquí mismo y recibir una propuesta a tu medida.',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. Todos los derechos reservados.`,
    backToTop: 'Volver arriba',
    githubLabel: 'Perfil de GitHub',
    emailLabel: 'Enviar un correo',
  },

  // Demos interactivas: todo es inventado (sin nombres de empresas ni datos de clientes).
  demos: {
    title: 'Demos interactivas',
    description:
      'Versiones rápidas de mis proyectos para que veas lo que pueden hacer. Todo es inventado: no hay nombres de empresas ni datos de clientes.',
    fakeData: 'Datos ficticios',
    back: 'Volver al sitio',
    appsLabel: 'Elige una demo',
    stepsLabel: 'Funciones de la demo',
    prev: 'Anterior',
    next: 'Siguiente',
    nextApp: (name) => `Siguiente: ${name}`,
    loading: 'Cargando la demo…',
    locale: 'es-MX',
    apps: {
      pos: {
        tab: 'Punto de venta',
        windowTitle: 'Punto de venta · Restaurante Demo',
        steps: [
          {
            title: 'Mesas y pedido',
            description: 'Elige la mesa, cuántos comensales son y arma la cuenta en segundos.',
            hint: 'Toca un platillo para agregarlo a la cuenta.',
          },
          {
            title: 'Cocina',
            description: 'La comanda llega sola a la pantalla de cocina, con su tiempo de espera.',
            hint: 'Marca una comanda como lista.',
          },
          {
            title: 'Cobro',
            description: 'Efectivo, tarjeta o transferencia, con propina y cálculo del cambio.',
            hint: 'Elige la forma de pago y la propina, y cobra.',
          },
          {
            title: 'Corte de caja',
            description:
              'El corte del turno en vivo: ventas, cajón de efectivo, movimientos y bitácora. Al cerrar, le llega al dueño por WhatsApp.',
            hint: 'Registra una salida de caja, cuenta el efectivo y cierra el turno.',
          },
          {
            title: 'Estadísticas',
            description:
              'Ventas por hora y por día, lo más vendido, cada mesero y la comparación contra el periodo anterior.',
            hint: 'Cambia el periodo y ordena los productos por piezas o por ventas.',
          },
        ],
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
      },
      production: {
        tab: 'Seguimiento de producción',
        windowTitle: 'Producción · Taller Demo',
        steps: [
          {
            title: 'Tablero y estados',
            description:
              'Todos los pedidos, la etapa en la que va cada uno y si van en tiempo, en riesgo, atrasados o en pausa.',
            hint: 'Filtra por estado o toca un pedido para ver su seguimiento.',
          },
          {
            title: 'Seguimiento por etapas',
            description:
              'Cada etapa tiene un área responsable y solo esa área puede cerrarla. Todo queda en la bitácora.',
            hint: 'Cambia de área y completa la etapa, o pausa el pedido.',
          },
          {
            title: 'Almacén por lotes',
            description: 'Existencias por lote, con alertas de mínimo. Siempre se usa primero el lote más antiguo.',
            hint: 'Registra un consumo o pide a Compras lo que falta.',
          },
          {
            title: 'Bases de datos',
            description: 'Clientes, proveedores, productos y materiales en un solo lugar, con búsqueda.',
            hint: 'Busca un registro o agrega uno nuevo.',
          },
          {
            title: 'Junta y minuta',
            description: 'Asistencia, orden del día y acuerdos de la junta semanal. La minuta se arma sola.',
            hint: 'Marca quién vino, agrega un acuerdo y genera la minuta.',
          },
          {
            title: 'Pendientes',
            description:
              'Cada pendiente con responsable y fecha. Los vencidos resaltan y los abiertos pasan a la siguiente junta.',
            hint: 'Cierra, reasigna o agrega un pendiente.',
          },
        ],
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
      },
      rewards: {
        tab: 'App de recompensas',
        windowTitle: 'Café Demo',
        steps: [
          {
            title: 'Tarjeta de puntos',
            description:
              'Tus clientes suman puntos con cada compra y ven cuánto les falta para su premio.',
            hint: 'Simula una compra para sumar puntos.',
          },
          {
            title: 'Canjear premios',
            description: 'Cambian sus puntos por premios con un código que muestran en caja.',
            hint: 'Canjea un premio disponible.',
          },
          {
            title: 'Promociones',
            description: 'Avisos y promociones para que regresen más seguido.',
            hint: 'Simula una notificación.',
          },
        ],
        tabs: ['Tarjeta', 'Premios', 'Promos'],
        customer: 'Ana',
        greeting: (name) => `Hola, ${name}`,
        level: 'Nivel Plata',
        points: 'puntos',
        initialPoints: 120,
        purchasePoints: 50,
        simulatePurchase: (points) => `Simular compra (+${points} puntos)`,
        pointsAdded: (points) => `Sumaste ${points} puntos.`,
        toNextReward: (points, reward) => `Te faltan ${points} puntos para: ${reward}`,
        rewardReady: '¡Ya tienes premios para canjear!',
        rewardsTitle: 'Premios',
        rewardItems: [
          { name: 'Café americano', cost: 150 },
          { name: 'Postre del día', cost: 250 },
          { name: 'Desayuno para dos', cost: 600 },
        ],
        redeem: 'Canjear',
        missing: (points) => `Faltan ${points} pts`,
        codeTitle: 'Muestra este código en caja',
        codeHint: 'Válido por 15 minutos',
        done: 'Listo',
        redeemed: (reward) => `Canjeaste: ${reward}.`,
        promosTitle: 'Promociones',
        promos: [
          { title: '2×1 en postres', detail: 'Hoy, de 5 a 7 pm.' },
          { title: 'Puntos dobles', detail: 'Este fin de semana, en compras desde $150.' },
          { title: 'Regalo de cumpleaños', detail: 'Un postre gratis en tu mes de cumpleaños.' },
        ],
        simulateNotification: 'Simular notificación',
        notificationTitle: '¡Puntos dobles hoy!',
        notificationBody: 'Tu café favorito suma el doble de puntos hasta las 7 pm.',
        now: 'ahora',
      },
    },
  },
}
