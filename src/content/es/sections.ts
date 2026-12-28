import { site } from '../site.ts'
import type { SiteSections } from '../types/index.ts'

/**
 * Textos en español de las secciones del sitio, en el orden en que aparecen en la página:
 * menú, portada, sobre mí, servicios, proyectos, qué incluye, perfil, preguntas, contacto y pie.
 * `site` trae lo que no se traduce (el nombre y los lenguajes de programación).
 */
export const sections: SiteSections = {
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
    included: 'Qué incluye',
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
    // Los proyectos reales van sin nombre de producto ni de empresa.
    // `demo` abre su demo interactiva (sus textos están en demos.ts y en un archivo por demo).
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
      {
        title: 'Sistema de citas en línea',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: tus clientes reservan y pagan su anticipo desde el celular, el horario se aparta solo y tú ves tu agenda, tu dinero y tus paquetes en un mismo lugar.',
        tech: ['React', 'TypeScript', 'Firebase', 'Pagos en línea'],
        demo: 'booking',
      },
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

  included: {
    eyebrow: 'Qué incluye',
    title: 'Tú sigues con tu negocio. Yo me encargo del cambio.',
    description: 'No tienes que empezar de cero: partimos de lo que ya usas.',
    cards: [
      {
        icon: 'transfer',
        title: 'Puedes traer lo que ya tienes',
        badge: 'Opcional',
        description:
          '¿Llevas todo en libreta, en Excel o en otro sistema? Lo puedo pasar al nuevo y lo revisamos juntos antes de arrancar. El costo depende de cómo lo tengas.',
      },
      {
        icon: 'preview',
        title: 'Lo ves antes de que esté terminado',
        description:
          'A la mitad te muestro una versión de prueba para que la uses y me digas qué ajustar.',
      },
      {
        icon: 'training',
        title: 'Tu equipo aprende a usarlo',
        description: 'Te capacito a ti y a quienes lo vayan a usar.',
      },
      {
        icon: 'support',
        title: 'No te dejo solo',
        description: 'Durante un mes después de la entrega resuelvo dudas y corrijo errores.',
      },
      {
        icon: 'privacy',
        title: 'Tu información es tuya',
        description:
          'No la comparto ni la uso para otra cosa. Si un día te vas, te llevas una copia.',
      },
    ],
    workflow: {
      title: 'Cómo trabajamos',
      stepLabel: 'Paso',
      steps: [
        {
          icon: 'quote',
          title: 'Cotiza',
          description:
            'Arma tu proyecto en la página y ve un rango de precio, o escríbeme directo.',
        },
        {
          icon: 'call',
          title: 'Videollamada',
          description:
            'Afinamos los detalles. Hacemos las que hagan falta hasta que quede claro qué quieres.',
        },
        {
          icon: 'proposal',
          title: 'Propuesta y contrato',
          description:
            'Dejamos por escrito las funciones, el tiempo y el precio final. Empiezo con el 50% de anticipo.',
        },
        {
          icon: 'build',
          title: 'Desarrollo con revisión a la mitad',
          description: 'Construyo tu proyecto y a la mitad lo revisas para ajustar a tiempo.',
        },
        {
          icon: 'delivery',
          title: 'Entrega y capacitación',
          description:
            'Pagas el 50% restante, te entrego todo funcionando y te enseño a usarlo.',
        },
      ],
    },
    doubts: '¿Te quedó alguna duda?',
    faqLink: 'Ver preguntas frecuentes',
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
          // Si ya te titulaste, puedes cambiarlo a 'Titulado'.
          status: 'Egresado',
          description:
            'Diseño mecánico, mecánica de materiales, termodinámica y dinámica, con práctica en análisis estructural, manufactura y desarrollo de prototipos.',
        },
      ],
    },
    experience: {
      title: 'Experiencia',
      // Sin nombres de empresa.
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

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Dudas comunes antes de empezar',
    description: 'Abre una pregunta para ver su respuesta. Si falta la tuya, escríbeme.',
    items: (monthly) => [
      {
        question: '¿Qué pasa si se me ocurre otra función?',
        answer:
          'No hay problema. Si todavía no firmamos, la agregamos a la propuesta. Si ya empezamos, te digo cuánto cuesta y cuánto tiempo suma, y tú decides. No hago ni cobro nada extra sin que lo apruebes.',
      },
      {
        question: '¿Hasta cuándo puedo pedir cambios?',
        answer:
          'Antes del contrato, los que quieras. En la revisión de la mitad ajustamos lo que ya acordamos. Una función que no está en la propuesta se cotiza aparte.',
      },
      {
        question: '¿Qué incluye el mes después de la entrega?',
        answer:
          'Capacitación, dudas y corrección de errores míos: si algo que acordamos no funciona como quedó en la propuesta, lo arreglo sin costo. No incluye funciones nuevas ni cambios a lo que ya aprobaste.',
      },
      {
        question: '¿Y después de ese mes?',
        answer: `Puedes quedarte con la plataforma por tu cuenta o tomar la mensualidad, desde ${monthly} al mes: servidor y respaldos, actualizaciones y correcciones, soporte y cambios pequeños.`,
      },
      {
        question: '¿Cómo se paga?',
        answer:
          '50% para empezar y 50% a la entrega. El rango de la página es un estimado; el precio final queda en la propuesta.',
      },
      {
        question: '¿Cuánto tarda?',
        answer:
          'Depende de lo que elijas; al cotizar ves un estimado. Cuenta desde el anticipo y desde que me entregas tu material. Si algo se retrasa, la fecha se recorre.',
      },
      {
        question: '¿Puedo traer la información que ya tengo?',
        answer:
          'Sí. Un Excel ordenado tiene precio fijo. Una libreta u otro sistema los reviso primero, porque depende de cuánta información sea y de cómo esté. Antes de arrancar la revisamos juntos.',
      },
      {
        question: '¿Hay costos aparte?',
        answer:
          'Puede haber costos de otras empresas, como el dominio, las tiendas de apps o la comisión por cobrar con tarjeta. Te los detallo en la propuesta.',
      },
    ],
  },

  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proyecto en mente?',
    description: 'Cuéntame qué necesitas y te respondo en máximo 2 días hábiles.',
    emailLabel: 'Correo electrónico',
    emailCta: 'Escribir correo',
    copyCta: 'Copiar correo',
    copied: '¡Correo copiado!',
    quote: {
      title: 'Arma tu proyecto y ve tu estimado',
      description:
        'Elige quién lo va a usar, en dónde y para qué. Al final ves un resumen con el rango de precio y los siguientes pasos.',
      cta: 'Cotizar mi proyecto',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. Todos los derechos reservados.`,
    backToTop: 'Volver arriba',
    githubLabel: 'Perfil de GitHub',
    emailLabel: 'Enviar un correo',
  },
}
