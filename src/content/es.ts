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
      // TODO: completar con las funciones reales y confirmar las tecnologías.
      {
        title: 'Punto de venta para restaurantes',
        badge: 'En uso',
        description:
          'Sistema de punto de venta (POS) para restaurantes que ya se usa en la operación diaria de un negocio real.',
        tech: ['React', 'TypeScript', 'Firebase'],
        demo: 'pos',
      },
      {
        title: 'Sistema de seguimiento de producción',
        badge: 'Uso interno',
        description:
          'Plataforma interna para una empresa de manufactura médica: sigue cada pedido de la cotización a la entrega, con control de calidad, almacén por lotes y un módulo de juntas con minutas y pendientes.',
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
            description: 'Elige la mesa y arma la cuenta en segundos.',
            hint: 'Toca un platillo para agregarlo a la cuenta.',
          },
          {
            title: 'Cocina',
            description: 'La comanda llega sola a la pantalla de cocina, con su tiempo de espera.',
            hint: 'Marca una comanda como lista.',
          },
          {
            title: 'Cobro',
            description: 'Cobra en efectivo o con tarjeta, con la propina incluida.',
            hint: 'Elige la forma de pago y la propina, y cobra.',
          },
          {
            title: 'Reporte del día',
            description: 'Ventas, cuentas y lo más vendido, al momento.',
            hint: 'Lo que cobres aparece aquí al instante.',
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
        addOne: (item) => `Agregar ${item}`,
        removeOne: (item) => `Quitar ${item}`,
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
        cash: 'Efectivo',
        card: 'Tarjeta',
        tip: 'Propina',
        tipOption: (percent) => (percent === 0 ? 'Sin propina' : `${percent}%`),
        charge: (amount) => `Cobrar ${amount}`,
        goToOrder: 'Ir al pedido',
        paidTitle: '¡Pago registrado!',
        paidDetail: (amount, method) => `Se cobraron ${amount} con ${method.toLowerCase()}.`,
        viewReport: 'Ver reporte',
        salesToday: 'Ventas de hoy',
        checks: 'Cuentas',
        averageCheck: 'Ticket promedio',
        topSellers: 'Lo más vendido',
        unitsSold: (units) => `${units} vendidos`,
        baseSales: 18450,
        baseChecks: 52,
        topSellersData: [
          { id: 'tacos', units: 96 },
          { id: 'horchata', units: 74 },
          { id: 'enchiladas', units: 41 },
          { id: 'churros', units: 33 },
        ],
        saleIncluded: 'Ya incluye lo que cobraste en la demo.',
        saleMissing: 'Cobra la cuenta y la verás reflejada aquí.',
        goToPayment: 'Ir a cobrar',
      },
      production: {
        tab: 'Seguimiento de producción',
        windowTitle: 'Producción · Planta Demo',
        steps: [
          {
            title: 'Tablero de pedidos',
            description: 'Todos los pedidos y la etapa en la que va cada uno, de un vistazo.',
            hint: 'Toca un pedido para ver su seguimiento.',
          },
          {
            title: 'Seguimiento por etapas',
            description:
              'Cada etapa tiene un área responsable, y solo esa área puede darla por terminada.',
            hint: 'Cambia de área y completa la etapa actual.',
          },
          {
            title: 'Almacén',
            description: 'Existencias de cada material, con alertas cuando algo baja del mínimo.',
            hint: 'Registra un consumo y mira cómo cambia la existencia.',
          },
          {
            title: 'Juntas y pendientes',
            description: 'La minuta de la junta semanal, con pendientes que se pasan entre áreas.',
            hint: 'Cierra un pendiente o pásalo a otra área.',
          },
        ],
        areas: ['Diseño', 'Compras', 'Ingeniería', 'Calidad', 'Comercial'],
        stages: [
          { name: 'Diseño', area: 0 },
          { name: 'Cotización', area: 1 },
          { name: 'Prototipo', area: 2 },
          { name: 'Aprobación del cliente', area: 4 },
          { name: 'Fabricación', area: 2 },
          { name: 'Liberación de calidad', area: 3 },
          { name: 'Entrega', area: 4 },
        ],
        columns: [
          { name: 'Diseño y cotización', stages: [0, 1] },
          { name: 'Prototipo', stages: [2, 3] },
          { name: 'Fabricación', stages: [4] },
          { name: 'Calidad y entrega', stages: [5, 6] },
        ],
        orders: [
          { code: 'PED-1041', client: 'Cliente A', product: 'Pieza a la medida', stage: 1 },
          { code: 'PED-1042', client: 'Cliente B', product: 'Prototipo funcional', stage: 3 },
          { code: 'PED-1043', client: 'Cliente C', product: 'Pieza a la medida', stage: 5 },
          { code: 'PED-1044', client: 'Distribuidor D', product: 'Lote de 3 piezas', stage: 4 },
          { code: 'PED-1045', client: 'Cliente E', product: 'Pieza a la medida', stage: 0 },
        ],
        orderLabel: 'Pedido',
        viewAs: 'Ver como',
        currentStage: 'Etapa actual',
        completeStage: 'Completar etapa',
        stageCompleted: (stage) => `Etapa «${stage}» completada.`,
        notYourTurn: (area) => `Esta etapa le toca a ${area}. Cambia de área para completarla.`,
        delivered: 'Entregado',
        deliveredDetail: 'Pedido entregado: todas sus etapas están completas.',
        stageDone: 'Completada',
        stageCurrent: 'En curso',
        stagePending: 'Pendiente',
        warehouseAlert: (count) =>
          count === 1 ? '1 material está bajo el mínimo' : `${count} materiales están bajo el mínimo`,
        warehouseOk: 'Todo el material está sobre el mínimo',
        materials: [
          { name: 'Placa de polímero', unit: 'cm²', stock: 1800, min: 600, use: 250 },
          { name: 'Resina de impresión', unit: 'ml', stock: 1150, min: 1000, use: 200 },
          { name: 'Filamento para prototipos', unit: 'g', stock: 2400, min: 500, use: 350 },
          { name: 'Bolsas de empaque', unit: 'pzas', stock: 42, min: 50, use: 6 },
        ],
        minimum: (amount) => `Mínimo: ${amount}`,
        belowMin: 'Bajo mínimo',
        enough: 'Suficiente',
        consume: (amount) => `Usar ${amount}`,
        resetStock: 'Restablecer existencias',
        meetingTitle: 'Junta semanal · lunes 9:00',
        agendaTitle: 'Orden del día',
        agenda: ['Avance de pedidos', 'Material por comprar', 'Pendientes de la semana pasada'],
        tasksTitle: 'Pendientes',
        tasks: [
          { text: 'Confirmar la fecha de entrega del PED-1042', area: 4 },
          { text: 'Pedir resina de impresión', area: 1 },
          { text: 'Revisar el prototipo del PED-1043', area: 3 },
          { text: 'Ajustar el diseño del PED-1045', area: 0 },
        ],
        tasksDone: (done, total) => `${done} de ${total} cerrados`,
        passTo: 'Responsable',
        passedTo: (area) => `Pendiente pasado a ${area}.`,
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
