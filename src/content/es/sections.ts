import { site } from '../site.ts'
import type { SiteSections } from '../types/index.ts'

/**
 * Textos en español de las secciones del sitio, en el orden en que aparecen en la página:
 * menú, portada, sobre mí, servicios, proyectos, proceso, perfil, contacto y pie.
 * `site` trae lo que no se traduce (tu nombre, los lenguajes de programación).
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
      {
        title: 'Sistema de citas en línea',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: tus clientes reservan y pagan su anticipo desde el celular, el horario se aparta solo y tú ves tu agenda, tu dinero y tus paquetes en un mismo lugar.',
        tech: ['React', 'TypeScript', 'Firebase', 'Pagos en línea'],
        demo: 'booking',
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
}
